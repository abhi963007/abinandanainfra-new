(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  726288,
  (e) => {
    "use strict";
    let t = "user_limits",
      n = "user_limits_updated",
      r = "pending_prompt",
      o = "pending_checkout",
      a = {
        setLimits: (e) => {
          try {
            (localStorage.setItem(t, JSON.stringify(e)),
              window.dispatchEvent(new CustomEvent(n)));
          } catch (e) {}
        },
        getLimits: () => {
          try {
            let e = localStorage.getItem(t);
            if (!e) return null;
            return JSON.parse(e);
          } catch (e) {
            return null;
          }
        },
        clearLimits: () => {
          try {
            (localStorage.removeItem(t),
              window.dispatchEvent(new CustomEvent(n)));
          } catch (e) {}
        },
        updateLimits: (e) => {
          let t = a.getLimits();
          t && a.setLimits({ ...t, ...e });
        },
        setPendingPrompt: (e) => {
          try {
            sessionStorage.setItem(r, e);
          } catch (e) {}
        },
        getPendingPrompt: () => {
          try {
            return sessionStorage.getItem(r);
          } catch (e) {
            return null;
          }
        },
        clearPendingPrompt: () => {
          try {
            sessionStorage.removeItem(r);
          } catch (e) {}
        },
        setPendingCheckout: (e, t, n = !1) => {
          try {
            sessionStorage.setItem(
              o,
              JSON.stringify({ planId: e, tierIndex: t, localPriceShown: n }),
            );
          } catch (e) {}
        },
        takePendingCheckout: () => {
          try {
            let e = sessionStorage.getItem(o);
            if (!e) return null;
            sessionStorage.removeItem(o);
            let t = JSON.parse(e);
            return t.planId
              ? {
                  planId: t.planId,
                  tierIndex: t.tierIndex,
                  localPriceShown: !0 === t.localPriceShown,
                }
              : null;
          } catch (e) {
            return null;
          }
        },
        LIMITS_UPDATE_EVENT: n,
      };
    e.s(["sessionStorageUtils", 0, a]);
  },
  768834,
  (e) => {
    "use strict";
    var t = e.i(271645);
    let n = (e) => {
        let t,
          n = new Set(),
          r = (e, r) => {
            let o = "function" == typeof e ? e(t) : e;
            if (!Object.is(o, t)) {
              let e = t;
              ((t = (null != r ? r : "object" != typeof o || null === o)
                ? o
                : Object.assign({}, t, o)),
                n.forEach((n) => n(t, e)));
            }
          },
          o = () => t,
          a = {
            setState: r,
            getState: o,
            getInitialState: () => i,
            subscribe: (e) => (n.add(e), () => n.delete(e)),
          },
          i = (t = e(r, o, a));
        return a;
      },
      r = (e) => {
        let r = e ? n(e) : n,
          o = (e) =>
            (function (e, n = (e) => e) {
              let r = t.default.useSyncExternalStore(
                e.subscribe,
                t.default.useCallback(() => n(e.getState()), [e, n]),
                t.default.useCallback(() => n(e.getInitialState()), [e, n]),
              );
              return (t.default.useDebugValue(r), r);
            })(r, e);
        return (Object.assign(o, r), o);
      };
    e.s(["create", 0, (e) => (e ? r(e) : r)], 768834);
  },
  579473,
  (e) => {
    "use strict";
    let t = {
        get url() {
          return `file://${e.P("node_modules/zustand/esm/middleware.mjs")}`;
        },
      },
      n = (e) => !!e.dispatchFromDevtools && "function" == typeof e.dispatch,
      r = new Map(),
      o = (e) => {
        let t = r.get(e);
        return t
          ? Object.fromEntries(
              Object.entries(t.stores).map(([e, t]) => [e, t.getState()]),
            )
          : {};
      },
      a = /.+ (.+) .+/,
      i = /^([^@]+)@/,
      s = (e, t) => {
        let n;
        try {
          n = JSON.parse(e);
        } catch (e) {
          console.error(
            "[zustand devtools middleware] Could not parse the received json",
            e,
          );
        }
        void 0 !== n && t(n);
      },
      c = (e) => (t) => {
        try {
          let n = e(t);
          if (n instanceof Promise) return n;
          return {
            then: (e) => c(e)(n),
            catch(e) {
              return this;
            },
          };
        } catch (e) {
          return {
            then(e) {
              return this;
            },
            catch: (t) => c(t)(e),
          };
        }
      };
    e.s([
      "devtools",
      0,
      (e, c = {}) =>
        (l, u, d) => {
          let m,
            { enabled: f, anonymousActionType: p, store: g, ...y } = c;
          try {
            m =
              (null != f
                ? f
                : (t.env ? t.env.MODE : void 0) !== "production") &&
              window.__REDUX_DEVTOOLS_EXTENSION__;
          } catch (e) {}
          if (!m) return e(l, u, d);
          let { connection: h, ...S } = ((e, t, n) => {
              if (void 0 === e)
                return { type: "untracked", connection: t.connect(n) };
              let o = r.get(n.name);
              if (o) return { type: "tracked", store: e, ...o };
              let a = { connection: t.connect(n), stores: {} };
              return (r.set(n.name, a), { type: "tracked", store: e, ...a });
            })(g, m, y),
            P = !0;
          ((d.setState = (e, t, n) => {
            let r = l(e, t);
            if (!P) return r;
            let s =
              void 0 === n
                ? {
                    type:
                      p ||
                      (function (e) {
                        var t, n, r;
                        if (!e) return;
                        let o = e.split("\n"),
                          s = o.findIndex((e) => e.includes("api.setState"));
                        if (s < 0) return;
                        let c =
                          (null == (t = o[s + 1]) ? void 0 : t.trim()) || "";
                        return (
                          (null == (n = a.exec(c)) ? void 0 : n[1]) ||
                          (null == (r = i.exec(c)) ? void 0 : r[1])
                        );
                      })(Error().stack) ||
                      "anonymous",
                  }
                : "string" == typeof n
                  ? { type: n }
                  : n;
            return (
              void 0 === g
                ? null == h || h.send(s, u())
                : null == h ||
                  h.send(
                    { ...s, type: `${g}/${s.type}` },
                    { ...o(y.name), [g]: d.getState() },
                  ),
              r
            );
          }),
            (d.devtools = {
              cleanup: () => {
                (h && "function" == typeof h.unsubscribe && h.unsubscribe(),
                  ((e, t) => {
                    if (void 0 === t) return;
                    let n = r.get(e);
                    n &&
                      (delete n.stores[t],
                      0 === Object.keys(n.stores).length && r.delete(e));
                  })(y.name, g));
              },
            }));
          let v = (...e) => {
              let t = P;
              ((P = !1), l(...e), (P = t));
            },
            T = e(d.setState, u, d);
          if (
            ("untracked" === S.type
              ? null == h || h.init(T)
              : ((S.stores[S.store] = d),
                null == h ||
                  h.init(
                    Object.fromEntries(
                      Object.entries(S.stores).map(([e, t]) => [
                        e,
                        e === S.store ? T : t.getState(),
                      ]),
                    ),
                  )),
            n(d))
          ) {
            let e = !1,
              n = d.dispatch;
            d.dispatch = (...r) => {
              ((t.env ? t.env.MODE : void 0) === "production" ||
                "__setState" !== r[0].type ||
                e ||
                (console.warn(
                  '[zustand devtools middleware] "__setState" action type is reserved to set state from the devtools. Avoid using it.',
                ),
                (e = !0)),
                n(...r));
            };
          }
          return (
            h.subscribe((e) => {
              var t;
              switch (e.type) {
                case "ACTION":
                  if ("string" != typeof e.payload)
                    return void console.error(
                      "[zustand devtools middleware] Unsupported action format",
                    );
                  return s(e.payload, (e) => {
                    if ("__setState" === e.type) {
                      if (void 0 === g) return void v(e.state);
                      1 !== Object.keys(e.state).length &&
                        console.error(`
                    [zustand devtools middleware] Unsupported __setState action format.
                    When using 'store' option in devtools(), the 'state' should have only one key, which is a value of 'store' that was passed in devtools(),
                    and value of this only key should be a state object. Example: { "type": "__setState", "state": { "abc123Store": { "foo": "bar" } } }
                    `);
                      let t = e.state[g];
                      return void (
                        null == t ||
                        (JSON.stringify(d.getState()) !== JSON.stringify(t) &&
                          v(t))
                      );
                    }
                    n(d) && d.dispatch(e);
                  });
                case "DISPATCH":
                  switch (e.payload.type) {
                    case "RESET":
                      if ((v(T), void 0 === g))
                        return null == h ? void 0 : h.init(d.getState());
                      return null == h ? void 0 : h.init(o(y.name));
                    case "COMMIT":
                      if (void 0 === g) {
                        null == h || h.init(d.getState());
                        break;
                      }
                      return null == h ? void 0 : h.init(o(y.name));
                    case "ROLLBACK":
                      return s(e.state, (e) => {
                        if (void 0 === g) {
                          (v(e), null == h || h.init(d.getState()));
                          return;
                        }
                        (v(e[g]), null == h || h.init(o(y.name)));
                      });
                    case "JUMP_TO_STATE":
                    case "JUMP_TO_ACTION":
                      return s(e.state, (e) => {
                        void 0 === g
                          ? v(e)
                          : JSON.stringify(d.getState()) !==
                              JSON.stringify(e[g]) && v(e[g]);
                      });
                    case "IMPORT_STATE": {
                      let { nextLiftedState: n } = e.payload,
                        r =
                          null == (t = n.computedStates.slice(-1)[0])
                            ? void 0
                            : t.state;
                      if (!r) return;
                      (void 0 === g ? v(r) : v(r[g]),
                        null == h || h.send(null, n));
                      break;
                    }
                    case "PAUSE_RECORDING":
                      return (P = !P);
                  }
                  return;
              }
            }),
            T
          );
        },
      "persist",
      0,
      (e, t) => (n, r, o) => {
        let a,
          i = {
            storage: (function (e) {
              let t;
              try {
                t = e();
              } catch (e) {
                return;
              }
              return {
                getItem: (e) => {
                  var n;
                  let r = (e) => (null === e ? null : JSON.parse(e, void 0)),
                    o = null != (n = t.getItem(e)) ? n : null;
                  return o instanceof Promise ? o.then(r) : r(o);
                },
                setItem: (e, n) => t.setItem(e, JSON.stringify(n, void 0)),
                removeItem: (e) => t.removeItem(e),
              };
            })(() => window.localStorage),
            partialize: (e) => e,
            version: 0,
            merge: (e, t) => ({ ...t, ...e }),
            ...t,
          },
          s = !1,
          l = 0,
          u = new Set(),
          d = new Set(),
          m = i.storage;
        if (!m)
          return e(
            (...e) => {
              (console.warn(
                `[zustand persist middleware] Unable to update item '${i.name}', the given storage is currently unavailable.`,
              ),
                n(...e));
            },
            r,
            o,
          );
        let f = () => {
            let e = i.partialize({ ...r() });
            return m.setItem(i.name, { state: e, version: i.version });
          },
          p = o.setState;
        o.setState = (e, t) => (p(e, t), f());
        let g = e((...e) => (n(...e), f()), r, o);
        o.getInitialState = () => g;
        let y = () => {
          var e, t;
          if (!m) return;
          let o = ++l;
          ((s = !1),
            u.forEach((e) => {
              var t;
              return e(null != (t = r()) ? t : g);
            }));
          let p =
            (null == (t = i.onRehydrateStorage)
              ? void 0
              : t.call(i, null != (e = r()) ? e : g)) || void 0;
          return c(m.getItem.bind(m))(i.name)
            .then((e) => {
              if (e)
                if ("number" != typeof e.version || e.version === i.version)
                  return [!1, e.state];
                else {
                  if (i.migrate) {
                    let t = i.migrate(e.state, e.version);
                    return t instanceof Promise
                      ? t.then((e) => [!0, e])
                      : [!0, t];
                  }
                  console.error(
                    "State loaded from storage couldn't be migrated since no migrate function was provided",
                  );
                }
              return [!1, void 0];
            })
            .then((e) => {
              var t;
              if (o !== l) return;
              let [s, c] = e;
              if ((n((a = i.merge(c, null != (t = r()) ? t : g)), !0), s))
                return f();
            })
            .then(() => {
              o === l &&
                (null == p || p(r(), void 0),
                (a = r()),
                (s = !0),
                d.forEach((e) => e(a)));
            })
            .catch((e) => {
              o === l && (null == p || p(void 0, e));
            });
        };
        return (
          (o.persist = {
            setOptions: (e) => {
              ((i = { ...i, ...e }), e.storage && (m = e.storage));
            },
            clearStorage: () => {
              null == m || m.removeItem(i.name);
            },
            getOptions: () => i,
            rehydrate: () => y(),
            hasHydrated: () => s,
            onHydrate: (e) => (
              u.add(e),
              () => {
                u.delete(e);
              }
            ),
            onFinishHydration: (e) => (
              d.add(e),
              () => {
                d.delete(e);
              }
            ),
          }),
          i.skipHydration || y(),
          a || g
        );
      },
      "subscribeWithSelector",
      0,
      (e) => (t, n, r) => {
        let o = r.subscribe;
        return (
          (r.subscribe = (e, t, n) => {
            let a = e;
            if (t) {
              let o = (null == n ? void 0 : n.equalityFn) || Object.is,
                i = e(r.getState());
              ((a = (n) => {
                let r = e(n);
                if (!o(i, r)) {
                  let e = i;
                  t((i = r), e);
                }
              }),
                (null == n ? void 0 : n.fireImmediately) && t(i, i));
            }
            return o(a);
          }),
          e(t, n, r)
        );
      },
    ]);
  },
  304392,
  (e) => {
    "use strict";
    let t = null,
      n = () => (t || (t = e.A(567828).then((e) => e.default)), t);
    e.s([
      "clarityEvent",
      0,
      (e) => {
        n()
          .then((t) => t.event(e))
          .catch(() => {});
      },
      "clarityTag",
      0,
      (e, t) => {
        n()
          .then((n) => n.setTag(e, String(t)))
          .catch(() => {});
      },
    ]);
  },
  711519,
  (e) => {
    "use strict";
    var t = e.i(768834),
      n = e.i(579473);
    let r = (0, t.create)()(
      (0, n.devtools)(
        (e) => ({
          activeModal: null,
          modalData: {},
          openModal: (t, n = {}) => e({ activeModal: t, modalData: n }),
          closeModal: () => e({ activeModal: null, modalData: {} }),
          setModalData: (t) =>
            e((e) => ({ modalData: { ...e.modalData, ...t } })),
        }),
        { name: "modal-store" },
      ),
    );
    e.s(["useModalStore", 0, r]);
  },
  818279,
  (e) => {
    "use strict";
    var t = e.i(711519),
      n = e.i(304392);
    let r = "https://api.webild.io",
      o = "Something went wrong, check your connection and try again.",
      a = "Upgrade your plan to continue.";
    class i extends Error {
      status;
      response;
      constructor(e, t, n) {
        (super(e),
          (this.status = t),
          (this.response = n),
          (this.name = "ApiError"));
      }
    }
    async function s(e, c, l, u = !1) {
      let d = `${r}${e}`,
        m = {
          Accept: "application/json",
          Authorization: `Bearer ${l}`,
          ...c.headers,
        };
      u ||
        c.body instanceof FormData ||
        (m["Content-Type"] = "application/json");
      let f = await fetch(d, { ...c, headers: m }).catch((e) => {
        throw new i(o, 0, e);
      });
      if (!f.ok) {
        let e = await f.json().catch(() => ({})),
          r = e.details?.message || e.message,
          s =
            "string" == typeof r &&
            (r.includes("PAYWALL_REQUIRED") ||
              r.includes("available only for payable plans") ||
              r.includes("don't have active subscription")),
          c = s ? a : f.status < 500 && "string" == typeof r ? r : o;
        if (s)
          try {
            (t.useModalStore
              .getState()
              .openModal("pricing", { source: "paywall" }),
              (0, n.clarityEvent)("paywall_shown"));
          } catch {}
        throw new i(c, f.status, e);
      }
      try {
        return await f.json();
      } catch (t) {
        if ((c.method ?? "GET") !== "GET" || "reload" === c.cache) throw t;
        return s(e, { ...c, cache: "reload" }, l, u);
      }
    }
    async function c(e) {
      return s("/stripe/billing-history", { method: "GET" }, e);
    }
    async function l(e, t) {
      return s(
        "/projects/generate-questions",
        { method: "POST", body: JSON.stringify({ prompt: e }) },
        t,
      );
    }
    async function u(e, t) {
      return s("/projects", { method: "POST", body: JSON.stringify(e) }, t);
    }
    async function d(e, t, n = 10, r) {
      let o = `/projects/${e}/messages?limit=${n}`;
      return (r && (o += `&cursor=${r}`), s(o, { method: "GET" }, t));
    }
    async function m(e, t, n) {
      return s(
        `/projects/${e}/deploy`,
        { method: "POST", body: JSON.stringify({ domainName: n }) },
        t,
      );
    }
    async function f(e, t, n) {
      return s(
        `/projects/${e}/switch-version`,
        { method: "POST", body: JSON.stringify({ project_version_id: t }) },
        n,
      );
    }
    async function p(e, t) {
      return s(`/projects/${e}`, { method: "GET" }, t);
    }
    async function g(e, t) {
      return s(`/projects/${e}/pages`, { method: "GET" }, t);
    }
    async function y(e = 10, t, n) {
      let r = `/projects?limit=${e}`;
      return (
        n && (r += `&cursor=${encodeURIComponent(n)}`),
        s(r, { method: "GET", cache: "no-store" }, t)
      );
    }
    async function h(e, t) {
      return s(`/projects/${e}`, { method: "DELETE" }, t);
    }
    async function S(e, t) {
      return s(
        "/projects/bulk-delete",
        { method: "POST", body: JSON.stringify({ projectIds: e }) },
        t,
      );
    }
    async function P(e, t, n, r, o, a, i, c, l, u, d, m, f) {
      let p = m?.[0],
        g = m && m.length > 1 ? JSON.stringify(m) : void 0,
        y = {
          ...(o?.className && { elementClassName: o.className }),
          ...(o?.elementId && { elementId: o.elementId }),
          ...(o?.role && { elementRole: o.role }),
          ...(o?.ariaLabel && { elementAriaLabel: o.ariaLabel }),
          ...(o?.domPath && { elementDomPath: o.domPath }),
          ...(o?.outerHtml && { elementOuterHtml: o.outerHtml }),
          ...(o?.rect && { elementRect: o.rect }),
          ...(o?.nearestText && { elementNearestText: o.nearestText }),
          ...("number" == typeof o?.childCount && {
            elementChildCount: o.childCount,
          }),
        };
      if (a && a.length > 0) {
        let m = new FormData();
        return (
          m.append("type", "user"),
          m.append("message", n),
          m.append("is_system", "false"),
          Object.entries(y).forEach(([e, t]) =>
            m.append(e, "object" == typeof t ? JSON.stringify(t) : String(t)),
          ),
          o?.selector && m.append("elementSelector", o.selector),
          o?.semanticType && m.append("elementType", o.semanticType),
          o?.innerText && m.append("elementText", o.innerText),
          o?.elementSource && m.append("elementSource", o.elementSource),
          o?.elementComponent &&
            m.append("elementComponent", o.elementComponent),
          o?.elementComponentName &&
            m.append("elementComponentName", o.elementComponentName),
          o?.sectionId && m.append("elementSectionId", o.sectionId),
          o?.tagName && m.append("elementTagName", o.tagName),
          l && m.append("pageRoute", l),
          u && m.append("threeD", "true"),
          d && m.append("modelUrl", d),
          p &&
            (m.append("suggestionSlug", p.slug),
            m.append("suggestionAsk", p.ask),
            p.section && m.append("suggestionSection", p.section),
            g && m.append("suggestionList", g)),
          i && m.append("templateData", JSON.stringify(i)),
          c && c.length > 0 && m.append("attachedBlocks", JSON.stringify(c)),
          a.slice(0, 5).forEach((e) => {
            m.append("images", e);
          }),
          f?.forEach((e) => m.append("imageUrls", e)),
          s(
            `/projects/${e}/versions/${t}/messages`,
            { method: "POST", body: m },
            r,
            !0,
          )
        );
      }
      let h = {
        type: "user",
        message: n,
        is_system: !1,
        ...(o?.selector && { elementSelector: o.selector }),
        ...(o?.semanticType && { elementType: o.semanticType }),
        ...(o?.innerText && { elementText: o.innerText }),
        ...(o?.elementSource && { elementSource: o.elementSource }),
        ...(o?.elementComponent && { elementComponent: o.elementComponent }),
        ...(o?.elementComponentName && {
          elementComponentName: o.elementComponentName,
        }),
        ...(o?.sectionId && { elementSectionId: o.sectionId }),
        ...(o?.tagName && { elementTagName: o.tagName }),
        ...y,
        ...(l && { pageRoute: l }),
        ...(u && { threeD: !0 }),
        ...(d && { modelUrl: d }),
        ...(f?.length && { imageUrls: f }),
        ...(p && {
          suggestionSlug: p.slug,
          suggestionAsk: p.ask,
          ...(p.section && { suggestionSection: p.section }),
          ...(g && { suggestionList: g }),
        }),
      };
      return (
        i && (h.templateData = i),
        c && c.length > 0 && (h.attachedBlocks = c),
        s(
          `/projects/${e}/versions/${t}/messages`,
          { method: "POST", body: JSON.stringify(h) },
          r,
        )
      );
    }
    async function v(e, t, n) {
      let r = new FormData();
      return (
        r.append("model", t),
        s(`/projects/${e}/models`, { method: "POST", body: r }, n, !0)
      );
    }
    async function T(e, t, n, r) {
      return s(
        `/projects/${e}/versions/${t}/visual-edit`,
        { method: "POST", body: JSON.stringify({ replacements: n }) },
        r,
      );
    }
    async function b(e, t, n) {
      return s(
        `/projects/${e}/versions/${t}/fix-generation`,
        { method: "POST" },
        n,
      );
    }
    async function I(e, t, n, r) {
      return s(
        `/projects/${e}/versions/${t}/fix-sandbox-crash`,
        {
          method: "POST",
          body: JSON.stringify({ error: r }),
          headers: { "Content-Type": "application/json" },
        },
        n,
      );
    }
    async function O(e, t, n, r) {
      return s(
        `/projects/${e}/versions/${t}/useTemplate`,
        { method: "POST", body: JSON.stringify(n) },
        r,
      );
    }
    async function E(e, t, n) {
      let r = n?.projectId,
        o = n?.tierIndex,
        a = n?.source,
        i = n?.pricingToken,
        c = n?.lang;
      return s(
        "/stripe/checkout-session",
        {
          method: "POST",
          body: JSON.stringify({
            plan: e,
            ...(r && { projectId: r }),
            ...("number" == typeof o && { tierIndex: o }),
            ...(a && /^[a-z0-9_]{1,40}$/.test(a) && { source: a }),
            ...(i && { pricingToken: i }),
            ...(c && { lang: c }),
          }),
        },
        t,
      );
    }
    async function A(e, t, n) {
      return s(
        `/stripe/checkout-session/${encodeURIComponent(e)}/status`,
        { method: "GET", signal: n },
        t,
      );
    }
    async function w(e, t, n, r) {
      return s(
        "/stripe/change-plan",
        {
          method: "POST",
          body: JSON.stringify({
            plan: e,
            ...("number" == typeof n && { tierIndex: n }),
            ...(r && { payAnotherWay: r }),
          }),
        },
        t,
      );
    }
    async function j(e) {
      return s("/stripe/change-plan/cancel-pending", { method: "POST" }, e);
    }
    async function N(e) {
      return s("/stripe/tier-matrix", { method: "GET" }, e);
    }
    async function C(e) {
      return s("/stripe/subscriptions", { method: "GET" }, e);
    }
    async function R(e) {
      return s("/stripe/additional-credits", { method: "GET" }, e);
    }
    async function $(e) {
      return s("/stripe/subscription/cancel", { method: "POST" }, e);
    }
    async function _(e) {
      return s("/stripe/subscription/resume", { method: "POST" }, e);
    }
    async function D(e) {
      return s("/stripe/cancel-flow", { method: "GET" }, e);
    }
    async function k(e) {
      return s("/stripe/retention-offer", { method: "GET" }, e);
    }
    async function J(e, t) {
      return s(
        "/stripe/cancellation-survey",
        { method: "POST", body: JSON.stringify(t) },
        e,
      );
    }
    async function U(e, t) {
      return s(
        "/images/generate",
        { method: "POST", body: JSON.stringify({ prompt: e }) },
        t,
      );
    }
    async function L(e) {
      return s(
        "/images",
        {
          method: "GET",
          headers: { "Cache-Control": "no-cache, no-store, must-revalidate" },
        },
        e,
      );
    }
    async function G(e, t, n) {
      return s(
        "/images/save",
        { method: "POST", body: JSON.stringify({ key: e, url: t }) },
        n,
      );
    }
    async function x(e, t, n) {
      return s(
        "/images",
        {
          method: "DELETE",
          body: JSON.stringify({
            keys: Array.isArray(e) ? e : [e],
            urls: Array.isArray(t) ? t : [t],
          }),
        },
        n,
      );
    }
    async function M(e) {
      return s("/dnsimple/domains", { method: "GET" }, e);
    }
    async function F(e, t) {
      return s(`/projects/${e}/domainsConfig`, { method: "GET" }, t);
    }
    async function V(e, t) {
      return s(`/projects/${e}/theme/colors`, { method: "GET" }, t);
    }
    async function W(e, t, n) {
      return s(
        `/projects/${e}/theme/colors`,
        { method: "PUT", body: JSON.stringify(t) },
        n,
      );
    }
    async function z(e, t) {
      return s(`/projects/${e}/theme/fonts`, { method: "GET" }, t);
    }
    async function B(e, t, n) {
      return s(
        `/projects/${e}/theme/fonts`,
        { method: "PUT", body: JSON.stringify(t) },
        n,
      );
    }
    async function H(e, t) {
      return s(`/projects/${e}/theme/restyle`, { method: "GET" }, t);
    }
    async function q(e, t, n) {
      return s(
        `/projects/${e}/theme/restyle`,
        { method: "PUT", body: JSON.stringify(t) },
        n,
      );
    }
    async function K(e, t) {
      return s(`/projects/${e}/theme/presets`, { method: "GET" }, t);
    }
    async function Q(e, t, n) {
      return s(
        `/projects/${e}/theme/presets`,
        { method: "PUT", body: JSON.stringify({ presetKey: t }) },
        n,
      );
    }
    async function X(e, t) {
      return s(
        "/dnsimple/vercel/connect",
        { method: "POST", body: JSON.stringify(e) },
        t,
      );
    }
    async function Y(e, t) {
      let n = await fetch(
        `/api/check-availability?domain=${encodeURIComponent(e)}`,
        { method: "GET", headers: { Authorization: `Bearer ${t}` } },
      );
      if (!n.ok) throw Error("Failed to check domain availability");
      let r = await n.json();
      return "invalid" === r.availability
        ? {
            code: 400,
            validationError: r.error,
            data: { domain: r.domain, available: !1, premium: !1 },
          }
        : {
            code: 200,
            data: {
              domain: r.domain,
              available: "available" === r.availability,
              premium: !1,
            },
          };
    }
    async function Z(e, t) {
      return s(
        `/dnsimple/domains/preregister/${encodeURIComponent(e)}`,
        { method: "POST" },
        t,
      );
    }
    async function ee(e) {
      return s("/dnsimple/accounts/me", { method: "GET" }, e);
    }
    async function et(e, t) {
      return s(`/dnsimple/${encodeURIComponent(e)}`, { method: "GET" }, t);
    }
    async function en(e, t) {
      return s(
        `/dnsimple/${encodeURIComponent(e)}/nameservers`,
        { method: "GET" },
        t,
      );
    }
    async function er(e, t, n) {
      return s(
        `/dnsimple/${encodeURIComponent(e)}/nameservers`,
        { method: "PUT", body: JSON.stringify({ nameservers: t }) },
        n,
      );
    }
    async function eo(e, t) {
      return s(
        "/stripe/domain-renew",
        { method: "POST", body: JSON.stringify(e) },
        t,
      );
    }
    async function ea(e, t) {
      return s(
        `/dnsimple/${encodeURIComponent(e)}/records`,
        { method: "GET" },
        t,
      );
    }
    async function ei(e, t, n) {
      return s(
        `/dnsimple/${encodeURIComponent(e)}/records`,
        { method: "POST", body: JSON.stringify(t) },
        n,
      );
    }
    async function es(e, t, n) {
      return s(
        `/dnsimple/${encodeURIComponent(e)}/records/${encodeURIComponent(t)}`,
        { method: "DELETE" },
        n,
      );
    }
    async function ec(e, t, n) {
      return s(
        `/dnsimple/domains/auto-renewal/${encodeURIComponent(e)}`,
        { method: "PUT", body: JSON.stringify({ enable: t }) },
        n,
      );
    }
    async function el(e, t, n, r, o) {
      return s(
        "/stripe/domain-buy",
        {
          method: "POST",
          body: JSON.stringify({
            redirectUrl: e,
            attemptId: t,
            paymentMethodId: n,
            meta: o,
          }),
        },
        r,
      );
    }
    async function eu(e) {
      return s("/stripe/domain-buy/card", { method: "GET" }, e);
    }
    async function ed(e, t) {
      return s(`/stripe/domain-checkout/${e}/status`, { method: "GET" }, t);
    }
    async function em(e, t, n) {
      return s(`/projects/${e}/versions/${t}/settings`, { method: "GET" }, n);
    }
    async function ef(e, t, n, r) {
      return s(
        `/projects/${e}/versions/${t}/settings`,
        { method: "POST", body: JSON.stringify(n) },
        r,
      );
    }
    async function ep(e, t, n) {
      return s(
        `/projects/${e}/watermark`,
        { method: "PUT", body: JSON.stringify({ enabled: t }) },
        n,
      );
    }
    async function eg(e, t) {
      try {
        let n = new FormData();
        (n.append("files", e), n.append("contentType", e.type));
        let r = await s(
          "/images/upload",
          { method: "POST", body: n, headers: {} },
          t,
          !0,
        );
        return { code: 0, data: r[0] };
      } catch (e) {
        if (e instanceof i) throw e;
        throw new i("Failed to upload image file", 500, e);
      }
    }
    async function ey(e, t) {
      try {
        let n = new FormData();
        e.forEach((e) => {
          n.append("files", e);
        });
        let r = await s(
          "/images/upload",
          { method: "POST", body: n, headers: {} },
          t,
          !0,
        );
        return { code: 0, data: r };
      } catch (e) {
        if (e instanceof i) throw e;
        throw new i("Failed to upload image files", 500, e);
      }
    }
    async function eh(e, t, n) {
      return s(
        `/projects/${e}/domains`,
        { method: "POST", body: JSON.stringify({ domain: t }) },
        n,
      );
    }
    async function eS(e, t, n) {
      return s(
        `/projects/${e}/domains/verify`,
        { method: "POST", body: JSON.stringify({ domain: t }) },
        n,
      );
    }
    async function eP(e, t, n) {
      return s(
        "/dnsimple/vercel/disconnect",
        { method: "POST", body: JSON.stringify({ domain: t, projectId: e }) },
        n,
      );
    }
    async function ev(e) {
      return s("/users/limits", { method: "GET" }, e);
    }
    async function eT(e) {
      return s("/users/referral-code", { method: "GET" }, e);
    }
    async function eb(e, t) {
      return s(
        "/users/claim-referral-bonus",
        { method: "POST", body: JSON.stringify({ code: e }) },
        t,
      );
    }
    async function eI(e, t) {
      return s(`/projects/${e}/resume-generation`, { method: "POST" }, t);
    }
    async function eO(e, t) {
      let n = `${r}/projects/${e}/sandbox-snapshot`,
        o = await fetch(n, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${t}`,
            Accept: "image/webp,image/*",
          },
          cache: "no-store",
        });
      if (!o.ok) return null;
      let a = await o.blob();
      return URL.createObjectURL(a);
    }
    async function eE(e, t, n) {
      return s(
        `/projects/${e}/transfer`,
        { method: "POST", body: JSON.stringify({ toUserEmail: t }) },
        n,
      );
    }
    async function eA(e, t) {
      return s(`/projects/${e}/cancel-transfer`, { method: "PATCH" }, t);
    }
    async function ew(e, t, n) {
      return s(
        `/projects/${e}/versions/${t}/regenerate-images`,
        { method: "POST" },
        n,
      );
    }
    async function ej(e, t) {
      return s(`/projects/${e}/regenerate`, { method: "POST" }, t);
    }
    async function eN(e, t) {
      return s("/stripe/abandon-offer", { method: "POST", signal: t }, e);
    }
    async function eC(e, t) {
      return s(
        "/stripe/abandon-offer/claim",
        t
          ? { method: "POST", body: JSON.stringify({ lang: t }) }
          : { method: "POST" },
        e,
      );
    }
    async function eR(e, t, n) {
      return (
        await s(
          `/projects/${e}/suggestions?versionId=${encodeURIComponent(t)}`,
          { method: "GET" },
          n,
        )
      ).data;
    }
    async function e$(e, t, n) {
      return (
        await s(
          `/projects/${e}/suggestions/all?versionId=${encodeURIComponent(t)}`,
          { method: "GET" },
          n,
        )
      ).data;
    }
    e.s([
      "ApiError",
      0,
      i,
      "FRIENDLY_ERROR_MESSAGE",
      0,
      o,
      "UPGRADE_REQUIRED_MESSAGE",
      0,
      a,
      "addDomainToProjectAPI",
      0,
      eh,
      "bulkDeleteProjectsAPI",
      0,
      S,
      "buyDomainAPI",
      0,
      el,
      "cancelPendingPlanChangeAPI",
      0,
      j,
      "cancelSubscriptionAPI",
      0,
      $,
      "cancelTransferProjectAPI",
      0,
      eA,
      "changePlanAPI",
      0,
      w,
      "checkDomainAvailabilityAPI",
      0,
      Y,
      "claimAbandonOfferAPI",
      0,
      eC,
      "claimReferralBonusAPI",
      0,
      eb,
      "connectDomainToProjectAPI",
      0,
      X,
      "createDnsRecordAPI",
      0,
      ei,
      "createMessageAPI",
      0,
      P,
      "createProjectAPI",
      0,
      u,
      "createStripeCheckoutSessionAPI",
      0,
      E,
      "deleteDnsRecordAPI",
      0,
      es,
      "deleteImagesAPI",
      0,
      x,
      "deleteProjectAPI",
      0,
      h,
      "deployProjectAPI",
      0,
      m,
      "fixGenerationAPI",
      0,
      b,
      "fixSandboxCrashAPI",
      0,
      I,
      "generateImageAPI",
      0,
      U,
      "generateQuestionsAPI",
      0,
      l,
      "getAbandonOfferAPI",
      0,
      eN,
      "getAdditionalCreditsAPI",
      0,
      R,
      "getAllComponentSuggestionsAPI",
      0,
      e$,
      "getBillingHistoryAPI",
      0,
      c,
      "getCancelFlowAPI",
      0,
      D,
      "getCheckoutSessionStatusAPI",
      0,
      A,
      "getComponentSuggestionsAPI",
      0,
      eR,
      "getDNSimpleAccountAPI",
      0,
      ee,
      "getDnsRecordsAPI",
      0,
      ea,
      "getDomainBuyCardAPI",
      0,
      eu,
      "getDomainCheckoutSessionStatusAPI",
      0,
      ed,
      "getDomainDetailAPI",
      0,
      et,
      "getImagesAPI",
      0,
      L,
      "getMessagesAPI",
      0,
      d,
      "getNameserversAPI",
      0,
      en,
      "getProjectDomainsConfigAPI",
      0,
      F,
      "getProjectIDAPI",
      0,
      p,
      "getProjectPagesAPI",
      0,
      g,
      "getProjectThemeColorsAPI",
      0,
      V,
      "getProjectThemeFontsAPI",
      0,
      z,
      "getProjectThemePresetsAPI",
      0,
      K,
      "getProjectThemeStyleAPI",
      0,
      H,
      "getProjectsAPI",
      0,
      y,
      "getReferralCodeAPI",
      0,
      eT,
      "getRetentionOfferAPI",
      0,
      k,
      "getSandboxSnapshotAPI",
      0,
      eO,
      "getSiteSettingsAPI",
      0,
      em,
      "getSubscriptionPlansAPI",
      0,
      C,
      "getTierMatrixAPI",
      0,
      N,
      "getUserDomainsAPI",
      0,
      M,
      "getUserLimitsAPI",
      0,
      ev,
      "preregisterDomainAPI",
      0,
      Z,
      "regenerateImagesAPI",
      0,
      ew,
      "regenerateProjectAPI",
      0,
      ej,
      "removeDomainFromProjectAPI",
      0,
      eP,
      "renewDomainAPI",
      0,
      eo,
      "resumeProjectGenerationAPI",
      0,
      eI,
      "resumeSubscriptionAPI",
      0,
      _,
      "saveImageAPI",
      0,
      G,
      "submitCancellationSurveyAPI",
      0,
      J,
      "switchProjectVersionAPI",
      0,
      f,
      "trackDomainSearchAPI",
      0,
      function (e, t) {
        s(
          "/dnsimple/domains/track-search",
          { method: "POST", body: JSON.stringify({ domain: e }) },
          t,
        ).catch(() => {});
      },
      "transferProjectAPI",
      0,
      eE,
      "updateDomainAutoRenewalAPI",
      0,
      ec,
      "updateNameserversAPI",
      0,
      er,
      "updateProjectThemeColorsAPI",
      0,
      W,
      "updateProjectThemeFontsAPI",
      0,
      B,
      "updateProjectThemePresetAPI",
      0,
      Q,
      "updateProjectThemeStyleAPI",
      0,
      q,
      "updateSiteSettingsAPI",
      0,
      ef,
      "updateWatermarkAPI",
      0,
      ep,
      "uploadImageFileAPI",
      0,
      eg,
      "uploadImageFilesAPI",
      0,
      ey,
      "uploadModelAPI",
      0,
      v,
      "useTemplateAPI",
      0,
      O,
      "verifyDomainDnsAPI",
      0,
      eS,
      "visualEditAPI",
      0,
      T,
    ]);
  },
  546475,
  (e) => {
    "use strict";
    let t = async (e) => await e({ template: "webild-prod" });
    e.s(["getAuthToken", 0, t]);
  },
  283599,
  617805,
  275198,
  646192,
  271235,
  9275,
  400332,
  438071,
  727530,
  930816,
  820103,
  (e) => {
    "use strict";
    var t = e.i(271645),
      n = e.i(802239);
    e.s(
      [
        "ERROR_REVALIDATE_EVENT",
        0,
        3,
        "FOCUS_EVENT",
        0,
        0,
        "MUTATE_EVENT",
        0,
        2,
        "RECONNECT_EVENT",
        0,
        1,
      ],
      211671,
    );
    var r = e.i(75389);
    let o = new WeakMap(),
      a = () => {},
      i = a(),
      s = Object,
      c = (e) => e === i,
      l = (e) => "function" == typeof e,
      u = (e, t) => ({ ...e, ...t }),
      d = (e) => l(e.then),
      m = {},
      f = {},
      p = "undefined",
      g = typeof window != p,
      y = typeof document != p,
      h = g && "Deno" in window,
      S = (e, t) => {
        let n = o.get(e);
        return [
          () => (!c(t) && e.get(t)) || m,
          (r) => {
            if (!c(t)) {
              let o = e.get(t);
              (t in f || (f[t] = o), n[5](t, u(o, r), o || m));
            }
          },
          n[6],
          () => (!c(t) && t in f ? f[t] : (!c(t) && e.get(t)) || m),
        ];
      },
      P = !0,
      [v, T] =
        g && window.addEventListener
          ? [
              window.addEventListener.bind(window),
              window.removeEventListener.bind(window),
            ]
          : [a, a],
      b = {
        initFocus: (e) => (
          y && document.addEventListener("visibilitychange", e),
          v("focus", e),
          () => {
            (y && document.removeEventListener("visibilitychange", e),
              T("focus", e));
          }
        ),
        initReconnect: (e) => {
          let t = () => {
              ((P = !0), e());
            },
            n = () => {
              P = !1;
            };
          return (
            v("online", t),
            v("offline", n),
            () => {
              (T("online", t), T("offline", n));
            }
          );
        },
      },
      I = !t.default.useId,
      O = !g || h,
      E = (e) =>
        g && typeof window.requestAnimationFrame != p
          ? window.requestAnimationFrame(e)
          : setTimeout(e, 1),
      A = O ? t.useEffect : t.useLayoutEffect,
      w = "u" > typeof navigator && navigator.connection,
      j =
        !O && w && (["slow-2g", "2g"].includes(w.effectiveType) || w.saveData),
      N = new WeakMap(),
      C = (e, t) => e === `[object ${t}]`,
      R = 0,
      $ = (e) => {
        let t,
          n,
          r = typeof e,
          o = s.prototype.toString.call(e),
          a = C(o, "Date"),
          i = C(o, "RegExp"),
          l = C(o, "Object");
        if (s(e) !== e || a || i)
          t = a
            ? e.toJSON()
            : "symbol" == r
              ? e.toString()
              : "string" == r
                ? JSON.stringify(e)
                : "" + e;
        else {
          if ((t = N.get(e))) return t;
          if (((t = ++R + "~"), N.set(e, t), Array.isArray(e))) {
            for (n = 0, t = "@"; n < e.length; n++) t += $(e[n]) + ",";
            N.set(e, t);
          }
          if (l) {
            t = "#";
            let r = s.keys(e).sort();
            for (; !c((n = r.pop()));)
              c(e[n]) || (t += n + ":" + $(e[n]) + ",");
            N.set(e, t);
          }
        }
        return t;
      },
      _ = (e) => {
        if (l(e))
          try {
            e = e();
          } catch (t) {
            e = "";
          }
        let t = e;
        return [
          (e =
            "string" == typeof e
              ? e
              : (Array.isArray(e) ? e.length : e)
                ? $(e)
                : ""),
          t,
        ];
      },
      D = 0,
      k = () => ++D;
    async function J(...e) {
      let [t, n, r, a] = e,
        s = u(
          { populateCache: !0, throwOnError: !0 },
          "boolean" == typeof a ? { revalidate: a } : a || {},
        ),
        m = s.populateCache,
        f = s.rollbackOnError,
        p = s.optimisticData,
        g = s.throwOnError;
      if (l(n)) {
        let e = [];
        for (let r of t.keys())
          !/^\$(inf|sub)\$/.test(r) && n(t.get(r)._k) && e.push(r);
        return Promise.all(e.map(y));
      }
      return y(n);
      async function y(n) {
        let a,
          [u] = _(n);
        if (!u) return;
        let [y, h] = S(t, u),
          [P, v, T, b] = o.get(t),
          I = () => {
            let e = P[u];
            return (l(s.revalidate)
              ? s.revalidate(y().data, n)
              : !1 !== s.revalidate) && (delete T[u], delete b[u], e && e[0])
              ? e[0](2).then(() => y().data)
              : y().data;
          };
        if (e.length < 3) return I();
        let O = r,
          E = !1,
          A = k();
        v[u] = [A, 0];
        let w = !c(p),
          j = y(),
          N = j.data,
          C = j._c,
          R = c(C) ? N : C;
        if ((w && h({ data: (p = l(p) ? p(R, N) : p), _c: R }), l(O)))
          try {
            O = O(R);
          } catch (e) {
            ((a = e), (E = !0));
          }
        if (O && d(O)) {
          let e;
          if (
            ((O = await O.catch((e) => {
              ((a = e), (E = !0));
            })),
            A !== v[u][0])
          ) {
            if (E) throw a;
            return O;
          }
          E &&
            w &&
            ((e = a), "function" == typeof f ? f(e) : !1 !== f) &&
            ((m = !0), h({ data: R, _c: i }));
        }
        if (
          (m &&
            !E &&
            (l(m)
              ? h({ data: m(O, R), error: i, _c: i })
              : h({ data: O, error: i, _c: i })),
          (v[u][1] = k()),
          Promise.resolve(I()).then(() => {
            h({ _c: i });
          }),
          E)
        ) {
          if (g) throw a;
          return;
        }
        return O;
      }
    }
    let U = (e, t) => {
        for (let n in e) e[n][0] && e[n][0](t);
      },
      L = (e, t) => {
        if (!o.has(e)) {
          let n = u(b, t),
            r = Object.create(null),
            s = J.bind(i, e),
            c = a,
            l = Object.create(null),
            d = (e, t) => {
              let n = l[e] || [];
              return ((l[e] = n), n.push(t), () => n.splice(n.indexOf(t), 1));
            },
            m = (t, n, r) => {
              e.set(t, n);
              let o = l[t];
              if (o) for (let e of o) e(n, r);
            },
            f = () => {
              if (
                !o.has(e) &&
                (o.set(e, [
                  r,
                  Object.create(null),
                  Object.create(null),
                  Object.create(null),
                  s,
                  m,
                  d,
                ]),
                !O)
              ) {
                let t = n.initFocus(setTimeout.bind(i, U.bind(i, r, 0))),
                  a = n.initReconnect(setTimeout.bind(i, U.bind(i, r, 1)));
                c = () => {
                  (t && t(), a && a(), o.delete(e));
                };
              }
            };
          return (f(), [e, s, f, c]);
        }
        return [e, o.get(e)[4]];
      },
      G = r.dequal,
      [x, M] = L(new Map()),
      F = u(
        {
          onLoadingSlow: a,
          onSuccess: a,
          onError: a,
          onErrorRetry: (e, t, n, r, o) => {
            let a = n.errorRetryCount,
              i = o.retryCount,
              s =
                ~~((Math.random() + 0.5) * (1 << (i < 8 ? i : 8))) *
                n.errorRetryInterval;
            (c(a) || !(i > a)) && setTimeout(r, s, o);
          },
          onDiscarded: a,
          revalidateOnFocus: !0,
          revalidateOnReconnect: !0,
          revalidateIfStale: !0,
          shouldRetryOnError: !0,
          errorRetryInterval: j ? 1e4 : 5e3,
          focusThrottleInterval: 5e3,
          dedupingInterval: 2e3,
          loadingTimeout: j ? 5e3 : 3e3,
          compare: G,
          isPaused: () => !1,
          cache: x,
          mutate: M,
          fallback: {},
        },
        {
          isOnline: () => P,
          isVisible: () => {
            let e = y && document.visibilityState;
            return c(e) || "hidden" !== e;
          },
        },
      ),
      V = (e, t) => {
        let n = u(e, t);
        if (t) {
          let { use: r, fallback: o } = e,
            { use: a, fallback: i } = t;
          (r && a && (n.use = r.concat(a)), o && i && (n.fallback = u(o, i)));
        }
        return n;
      },
      W = (0, t.createContext)({}),
      z = (e) => {
        let { value: n } = e,
          r = (0, t.useContext)(W),
          o = l(n),
          a = (0, t.useMemo)(() => (o ? n(r) : n), [o, r, n]),
          s = (0, t.useMemo)(() => (o ? a : V(r, a)), [o, r, a]),
          c = a && a.provider,
          d = (0, t.useRef)(i);
        c && !d.current && (d.current = L(c(s.cache || x), a));
        let m = d.current;
        return (
          m && ((s.cache = m[0]), (s.mutate = m[1])),
          A(() => {
            if (m) return (m[2] && m[2](), m[3]);
          }, []),
          (0, t.createElement)(W.Provider, u(e, { value: s }))
        );
      };
    (e.s(
      [
        "A",
        0,
        a,
        "B",
        0,
        d,
        "I",
        0,
        O,
        "O",
        0,
        s,
        "S",
        0,
        W,
        "U",
        0,
        i,
        "a",
        0,
        l,
        "b",
        0,
        o,
        "c",
        0,
        x,
        "d",
        0,
        F,
        "e",
        0,
        c,
        "f",
        0,
        V,
        "g",
        0,
        z,
        "i",
        0,
        g,
        "j",
        0,
        M,
        "m",
        0,
        u,
        "n",
        0,
        J,
        "o",
        0,
        k,
        "r",
        0,
        I,
        "s",
        0,
        _,
        "t",
        0,
        E,
        "u",
        0,
        A,
        "z",
        0,
        S,
      ],
      617805,
    ),
      e.s(["UNDEFINED", 0, i], 275198));
    var B = e.i(211671);
    let H = "$inf$";
    e.s(["INFINITE_PREFIX", 0, H], 646192);
    let q = g && window.__SWR_DEVTOOLS_USE__,
      K = q ? window.__SWR_DEVTOOLS_USE__ : [],
      Q = (e) =>
        l(e[1])
          ? [e[0], e[1], e[2] || {}]
          : [e[0], null, (null === e[1] ? e[2] : e[1]) || {}],
      X = () => {
        let e = (0, t.useContext)(W);
        return (0, t.useMemo)(() => u(F, e), [e]);
      },
      Y = K.concat((e) => (t, n, r) => {
        let a =
          n &&
          ((...e) => {
            let [r] = _(t),
              [, , , a] = o.get(x);
            if (r.startsWith(H)) return n(...e);
            let i = a[r];
            return c(i) ? n(...e) : (delete a[r], i);
          });
        return e(t, a, r);
      }),
      Z = (e) =>
        function (...t) {
          let n = X(),
            [r, o, a] = Q(t),
            i = V(n, a),
            s = e,
            { use: c } = i,
            l = (c || []).concat(Y);
          for (let e = l.length; e--;) s = l[e](s);
          return s(r, o || i.fetcher || null, i);
        },
      ee = (e, t, n) => {
        let r = t[e] || (t[e] = []);
        return (
          r.push(n),
          () => {
            let e = r.indexOf(n);
            e >= 0 && ((r[e] = r[r.length - 1]), r.pop());
          }
        );
      };
    (q && (window.__SWR_DEVTOOLS_REACT__ = t.default),
      e.s(
        [
          "subscribeCallback",
          0,
          ee,
          "useSWRConfig",
          0,
          X,
          "withArgs",
          0,
          Z,
          "withMiddleware",
          0,
          (e, t) =>
            (...n) => {
              let [r, o, a] = Q(n),
                i = (a.use || []).concat(t);
              return e(r, o, { ...a, use: i });
            },
        ],
        271235,
      ),
      e.s(["SWRGlobalState", 0, o], 9275),
      e.s(["serialize", 0, _], 400332),
      e.s(["createCacheHelper", 0, S], 438071),
      e.s(["isUndefined", 0, c], 727530),
      e.s(["isFunction", 0, l], 930816));
    e.s(["useIsomorphicLayoutEffect", 0, A], 820103);
    let et = () => {},
      en = et(),
      er =
        (new WeakMap(),
        t.default.use ||
          ((e) => {
            switch (e.status) {
              case "pending":
                throw e;
              case "fulfilled":
                return e.value;
              case "rejected":
                throw e.reason;
              default:
                throw (
                  (e.status = "pending"),
                  e.then(
                    (t) => {
                      ((e.status = "fulfilled"), (e.value = t));
                    },
                    (t) => {
                      ((e.status = "rejected"), (e.reason = t));
                    },
                  ),
                  e
                );
            }
          })),
      eo = { dedupe: !0 },
      ea = Promise.resolve(i),
      ei = () => a,
      es = s.defineProperty(z, "defaultValue", { value: F }),
      ec = Z((e, r, a) => {
        let {
            cache: s,
            compare: m,
            suspense: f,
            fallbackData: p,
            revalidateOnMount: g,
            revalidateIfStale: y,
            refreshInterval: h,
            refreshWhenHidden: P,
            refreshWhenOffline: v,
            keepPreviousData: T,
            strictServerPrefetchWarning: b,
          } = a,
          [w, j, N, C] = o.get(s),
          [R, $] = _(e),
          D = (0, t.useRef)(!1),
          U = (0, t.useRef)(!1),
          L = (0, t.useRef)(R),
          G = (0, t.useRef)(r),
          x = (0, t.useRef)(a),
          M = () => x.current.isVisible() && x.current.isOnline(),
          [F, V, W, z] = S(s, R),
          H = (0, t.useRef)({}).current,
          q = c(p) ? (c(a.fallback) ? i : a.fallback[R]) : p,
          K = (e, t) => {
            for (let n in H)
              if ("data" === n) {
                if (!m(e[n], t[n]) && (!c(e[n]) || !m(el, t[n]))) return !1;
              } else if (t[n] !== e[n]) return !1;
            return !0;
          },
          Q = !D.current,
          X = (0, t.useMemo)(() => {
            let e = F(),
              t = z(),
              n = (e) => {
                let t = u(e);
                return (delete t._k,
                (() => {
                  if (!R || !r || x.current.isPaused()) return !1;
                  if (Q && !c(g)) return g;
                  let e = c(q) ? t.data : q;
                  return c(e) || y;
                })())
                  ? { isValidating: !0, isLoading: !0, ...t }
                  : t;
              },
              o = n(e),
              a = e === t ? o : n(t),
              i = o;
            return [
              () => {
                let e = n(F());
                return K(e, i)
                  ? ((i.data = e.data),
                    (i.isLoading = e.isLoading),
                    (i.isValidating = e.isValidating),
                    (i.error = e.error),
                    i)
                  : ((i = e), e);
              },
              () => a,
            ];
          }, [s, R]),
          Y = (0, n.useSyncExternalStore)(
            (0, t.useCallback)(
              (e) =>
                W(R, (t, n) => {
                  K(n, t) || e();
                }),
              [s, R],
            ),
            X[0],
            X[1],
          ),
          Z = w[R] && w[R].length > 0,
          et = Y.data,
          en = c(et) ? (q && d(q) ? er(q) : q) : et,
          es = Y.error,
          ec = (0, t.useRef)(en),
          el = T ? (c(et) ? (c(ec.current) ? en : ec.current) : et) : en,
          eu = R && c(en),
          ed = (0, t.useRef)(null);
        O ||
          (0, n.useSyncExternalStore)(
            ei,
            () => ((ed.current = !1), ed),
            () => ((ed.current = !0), ed),
          );
        let em = ed.current;
        b &&
          em &&
          !f &&
          eu &&
          console.warn(
            `Missing pre-initiated data for serialized key "${R}" during server-side rendering. Data fetching should be initiated on the server and provided to SWR via fallback data. You can set "strictServerPrefetchWarning: false" to disable this warning.`,
          );
        let ef =
            !(!R || !r || x.current.isPaused()) &&
            (!Z || !!c(es)) &&
            (Q && !c(g) ? g : f ? !c(en) && y : c(en) || y),
          ep = Q && ef,
          eg = c(Y.isValidating) ? ep : Y.isValidating,
          ey = c(Y.isLoading) ? ep : Y.isLoading,
          eh = (0, t.useCallback)(
            async (e) => {
              let t,
                n,
                r = G.current;
              if (!R || !r || U.current || x.current.isPaused()) return !1;
              let o = !0,
                s = e || {},
                u = !N[R] || !s.dedupe,
                d = () =>
                  I
                    ? !U.current && R === L.current && D.current
                    : R === L.current,
                f = { isValidating: !1, isLoading: !1 },
                p = () => {
                  V(f);
                },
                g = () => {
                  let e = N[R];
                  e && e[1] === n && delete N[R];
                },
                y = { isValidating: !0 };
              c(F().data) && (y.isLoading = !0);
              try {
                if (
                  (u &&
                    (V(y),
                    a.loadingTimeout &&
                      c(F().data) &&
                      setTimeout(() => {
                        o && d() && x.current.onLoadingSlow(R, a);
                      }, a.loadingTimeout),
                    (N[R] = [r($), k()])),
                  ([t, n] = N[R]),
                  (t = await t),
                  u && setTimeout(g, a.dedupingInterval),
                  !N[R] || N[R][1] !== n)
                )
                  return (u && d() && x.current.onDiscarded(R), !1);
                f.error = i;
                let e = j[R];
                if (!c(e) && (n <= e[0] || n <= e[1] || 0 === e[1]))
                  return (p(), u && d() && x.current.onDiscarded(R), !1);
                let s = F().data;
                ((f.data = m(s, t) ? s : t),
                  u && d() && x.current.onSuccess(t, R, a));
              } catch (n) {
                g();
                let e = x.current,
                  { shouldRetryOnError: t } = e;
                !e.isPaused() &&
                  ((f.error = n),
                  u &&
                    d() &&
                    (e.onError(n, R, e),
                    (!0 === t || (l(t) && t(n))) &&
                      (!x.current.revalidateOnFocus ||
                        !x.current.revalidateOnReconnect ||
                        M()) &&
                      e.onErrorRetry(
                        n,
                        R,
                        e,
                        (e) => {
                          let t = w[R];
                          t && t[0] && t[0](B.ERROR_REVALIDATE_EVENT, e);
                        },
                        { retryCount: (s.retryCount || 0) + 1, dedupe: !0 },
                      )));
              }
              return ((o = !1), p(), !0);
            },
            [R, s],
          ),
          eS = (0, t.useCallback)((...e) => J(s, L.current, ...e), []);
        if (
          (A(() => {
            ((G.current = r), (x.current = a), c(et) || (ec.current = et));
          }),
          A(() => {
            if (!R) return;
            let e = eh.bind(i, eo),
              t = 0;
            x.current.revalidateOnFocus &&
              (t = Date.now() + x.current.focusThrottleInterval);
            let n = ee(R, w, (n, r = {}) => {
              if (n == B.FOCUS_EVENT) {
                let n = Date.now();
                x.current.revalidateOnFocus &&
                  n > t &&
                  M() &&
                  ((t = n + x.current.focusThrottleInterval), e());
              } else if (n == B.RECONNECT_EVENT)
                x.current.revalidateOnReconnect && M() && e();
              else if (n == B.MUTATE_EVENT) return eh();
              else if (n == B.ERROR_REVALIDATE_EVENT) return eh(r);
            });
            return (
              (U.current = !1),
              (L.current = R),
              (D.current = !0),
              V({ _k: $ }),
              ef && !N[R] && (c(en) || O ? e() : E(e)),
              () => {
                ((U.current = !0), n());
              }
            );
          }, [R]),
          A(() => {
            let e;
            function t() {
              let t = l(h) ? h(F().data) : h;
              t && -1 !== e && (e = setTimeout(n, t));
            }
            function n() {
              !F().error &&
              (P || x.current.isVisible()) &&
              (v || x.current.isOnline())
                ? eh(eo).then(t)
                : t();
            }
            return (
              t(),
              () => {
                e && (clearTimeout(e), (e = -1));
              }
            );
          }, [h, P, v, R]),
          (0, t.useDebugValue)(el),
          f)
        ) {
          if (!I && O && eu)
            throw Error(
              "Fallback data is required when using Suspense in SSR.",
            );
          eu && ((G.current = r), (x.current = a), (U.current = !1));
          let e = C[R];
          if ((er(!c(e) && eu ? eS(e) : ea), !c(es) && eu)) throw es;
          let t = eu ? eh(eo) : ea;
          (!c(el) && eu && ((t.status = "fulfilled"), (t.value = !0)), er(t));
        }
        return {
          mutate: eS,
          get data() {
            return ((H.data = !0), el);
          },
          get error() {
            return ((H.error = !0), es);
          },
          get isValidating() {
            return ((H.isValidating = !0), eg);
          },
          get isLoading() {
            return ((H.isLoading = !0), ey);
          },
        };
      });
    e.s(["SWRConfig", 0, es, "default", 0, ec], 283599);
  },
]);
