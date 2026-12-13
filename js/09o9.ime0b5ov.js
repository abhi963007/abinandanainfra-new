(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  233525,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "warnOnce", {
        enumerable: !0,
        get: function () {
          return n;
        },
      }));
    let n = (e) => {};
  },
  718967,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      DecodeError: function () {
        return y;
      },
      MiddlewareNotFoundError: function () {
        return v;
      },
      MissingStaticPage: function () {
        return b;
      },
      NormalizeError: function () {
        return E;
      },
      PageNotFoundError: function () {
        return _;
      },
      SP: function () {
        return g;
      },
      ST: function () {
        return h;
      },
      WEB_VITALS: function () {
        return s;
      },
      execOnce: function () {
        return i;
      },
      getDisplayName: function () {
        return d;
      },
      getLocationOrigin: function () {
        return c;
      },
      getURL: function () {
        return u;
      },
      isAbsoluteUrl: function () {
        return l;
      },
      isResSent: function () {
        return p;
      },
      loadGetInitialProps: function () {
        return f;
      },
      normalizeRepeatedSlashes: function () {
        return m;
      },
      stringifyError: function () {
        return S;
      },
    };
    for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
    let s = ["CLS", "FCP", "FID", "INP", "LCP", "TTFB"];
    function i(e) {
      let t,
        r = !1;
      return (...n) => (r || ((r = !0), (t = e(...n))), t);
    }
    let o = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/,
      l = (e) => o.test(e);
    function c() {
      let { protocol: e, hostname: t, port: r } = window.location;
      return `${e}//${t}${r ? ":" + r : ""}`;
    }
    function u() {
      let { href: e } = window.location,
        t = c();
      return e.substring(t.length);
    }
    function d(e) {
      return "string" == typeof e ? e : e.displayName || e.name || "Unknown";
    }
    function p(e) {
      return e.finished || e.headersSent;
    }
    function m(e) {
      let t = e.split("?");
      return (
        t[0].replace(/\\/g, "/").replace(/\/\/+/g, "/") +
        (t[1] ? `?${t.slice(1).join("?")}` : "")
      );
    }
    async function f(e, t) {
      let r = t.res || (t.ctx && t.ctx.res);
      if (!e.getInitialProps)
        return t.ctx && t.Component
          ? { pageProps: await f(t.Component, t.ctx) }
          : {};
      let n = await e.getInitialProps(t);
      if (r && p(r)) return n;
      if (!n)
        throw Object.defineProperty(
          Error(
            `"${d(e)}.getInitialProps()" should resolve to an object. But found "${n}" instead.`,
          ),
          "__NEXT_ERROR_CODE",
          { value: "E1025", enumerable: !1, configurable: !0 },
        );
      return n;
    }
    let g = "u" > typeof performance,
      h =
        g &&
        ["mark", "measure", "getEntriesByName"].every(
          (e) => "function" == typeof performance[e],
        );
    class y extends Error {}
    class E extends Error {}
    class _ extends Error {
      constructor(e) {
        (super(),
          (this.code = "ENOENT"),
          (this.name = "PageNotFoundError"),
          (this.message = `Cannot find module for page: ${e}`));
      }
    }
    class b extends Error {
      constructor(e, t) {
        (super(),
          (this.message = `Failed to load static file for page: ${e} ${t}`));
      }
    }
    class v extends Error {
      constructor() {
        (super(),
          (this.code = "ENOENT"),
          (this.message = "Cannot find the middleware module"));
      }
    }
    function S(e) {
      return JSON.stringify({ message: e.message, stack: e.stack });
    }
  },
  998183,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      assign: function () {
        return l;
      },
      searchParamsToUrlQuery: function () {
        return s;
      },
      urlQueryToSearchParams: function () {
        return o;
      },
    };
    for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
    function s(e) {
      let t = {};
      for (let [r, n] of e.entries()) {
        let e = t[r];
        void 0 === e
          ? (t[r] = n)
          : Array.isArray(e)
            ? e.push(n)
            : (t[r] = [e, n]);
      }
      return t;
    }
    function i(e) {
      return "string" == typeof e
        ? e
        : ("number" != typeof e || isNaN(e)) && "boolean" != typeof e
          ? ""
          : String(e);
    }
    function o(e) {
      let t = new URLSearchParams();
      for (let [r, n] of Object.entries(e))
        if (Array.isArray(n)) for (let e of n) t.append(r, i(e));
        else t.set(r, i(n));
      return t;
    }
    function l(e, ...t) {
      for (let r of t) {
        for (let t of r.keys()) e.delete(t);
        for (let [t, n] of r.entries()) e.append(t, n);
      }
      return e;
    }
  },
  491915,
  (e, t, r) => {
    "use strict";
    function n(e, t = {}) {
      if (t.onlyHashChange) return void e();
      let r = document.documentElement;
      if ("smooth" !== r.dataset.scrollBehavior) return void e();
      let a = r.style.scrollBehavior;
      ((r.style.scrollBehavior = "auto"),
        t.dontForceLayout || r.getClientRects(),
        e(),
        (r.style.scrollBehavior = a));
    }
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "disableSmoothScrollDuringRouteTransition", {
        enumerable: !0,
        get: function () {
          return n;
        },
      }),
      e.r(233525));
  },
  401643,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      getParamProperties: function () {
        return l;
      },
      getSegmentParam: function () {
        return i;
      },
      isCatchAll: function () {
        return o;
      },
    };
    for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
    let s = e.r(591463);
    function i(e) {
      let t = s.INTERCEPTION_ROUTE_MARKERS.find((t) => e.startsWith(t));
      return (t && (e = e.slice(t.length)),
      e.startsWith("[[...") && e.endsWith("]]"))
        ? { paramType: "optional-catchall", paramName: e.slice(5, -2) }
        : e.startsWith("[...") && e.endsWith("]")
          ? {
              paramType: t ? `catchall-intercepted-${t}` : "catchall",
              paramName: e.slice(4, -1),
            }
          : e.startsWith("[") && e.endsWith("]")
            ? {
                paramType: t ? `dynamic-intercepted-${t}` : "dynamic",
                paramName: e.slice(1, -1),
              }
            : null;
    }
    function o(e) {
      return (
        "catchall" === e ||
        "catchall-intercepted-(..)(..)" === e ||
        "catchall-intercepted-(.)" === e ||
        "catchall-intercepted-(..)" === e ||
        "catchall-intercepted-(...)" === e ||
        "optional-catchall" === e
      );
    }
    function l(e) {
      let t = !1,
        r = !1;
      switch (e) {
        case "catchall":
        case "catchall-intercepted-(..)(..)":
        case "catchall-intercepted-(.)":
        case "catchall-intercepted-(..)":
        case "catchall-intercepted-(...)":
          t = !0;
          break;
        case "optional-catchall":
          ((t = !0), (r = !0));
      }
      return { repeat: t, optional: r };
    }
  },
  722783,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "parseRelativeUrl", {
        enumerable: !0,
        get: function () {
          return s;
        },
      }));
    let n = e.r(718967),
      a = e.r(998183);
    function s(e, t, r = !0) {
      let i = new URL(
          "u" < typeof window ? "http://n" : (0, n.getLocationOrigin)(),
        ),
        o = t
          ? new URL(t, i)
          : e.startsWith(".")
            ? new URL("u" < typeof window ? "http://n" : window.location.href)
            : i,
        {
          pathname: l,
          searchParams: c,
          search: u,
          hash: d,
          href: p,
          origin: m,
        } = e.startsWith("/")
          ? new URL(`${o.protocol}//${o.host}${e}`)
          : new URL(e, o);
      if (m !== i.origin)
        throw Object.defineProperty(
          Error(`invariant: invalid relative URL, router received ${e}`),
          "__NEXT_ERROR_CODE",
          { value: "E159", enumerable: !1, configurable: !0 },
        );
      return {
        auth: null,
        host: null,
        hostname: null,
        pathname: l,
        port: null,
        protocol: null,
        query: r ? (0, a.searchParamsToUrlQuery)(c) : void 0,
        search: u,
        hash: d,
        href: p.slice(m.length),
        slashes: null,
      };
    }
  },
  104046,
  (e) => {
    "use strict";
    var t = e.i(546475);
    let r = "webild-telemetry-session",
      n = async () => {
        try {
          return (await window.Clerk?.session?.getToken()) ?? null;
        } catch {
          return null;
        }
      };
    async function a(e, n, a) {
      try {
        let s = await (0, t.getAuthToken)(n).catch(() => null);
        await fetch("https://api.webild.io/telemetry/events", {
          method: "POST",
          keepalive: !0,
          headers: {
            "Content-Type": "application/json",
            ...(s && { Authorization: `Bearer ${s}` }),
          },
          body: JSON.stringify({
            sessionId: (() => {
              try {
                let e = sessionStorage.getItem(r);
                if (e) return e;
                let t = crypto.randomUUID();
                return (sessionStorage.setItem(r, t), t);
              } catch {
                return crypto.randomUUID();
              }
            })(),
            events: [{ name: e, ts: Date.now(), ...a }],
          }),
        });
      } catch {
        return;
      }
    }
    e.s([
      "trackAnonymousWebEvent",
      0,
      (e, t) =>
        fetch("https://api.webild.io/telemetry/events", {
          method: "POST",
          keepalive: !0,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sessionId: crypto.randomUUID(),
            events: [{ name: e, ts: Date.now(), props: t }],
          }),
        }).catch(() => void 0),
      "trackTelemetry",
      0,
      a,
      "trackWebEvent",
      0,
      (e, t, r) => a(e, n, { props: t, projectId: r }),
    ]);
  },
  37727,
  (e) => {
    "use strict";
    let t = (0, e.i(475254).default)("x", [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
    ]);
    e.s(["X", 0, t], 37727);
  },
  373375,
  412012,
  (e) => {
    "use strict";
    let t = (0, e.i(475254).default)("chevron-left", [
      ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }],
    ]);
    (e.s(["default", 0, t], 412012), e.s(["ChevronLeft", 0, t], 373375));
  },
  600196,
  (e) => {
    "use strict";
    let t = (0, e.i(768834).create)((e) => ({
      isModalVisible: !1,
      showModal: () => e({ isModalVisible: !0 }),
      hideModal: () => e({ isModalVisible: !1 }),
    }));
    e.s(["useMaintenanceStore", 0, t]);
  },
  905652,
  (e) => {
    "use strict";
    e.s(["isMaintenanceMode", 0, () => !1]);
  },
  463059,
  (e) => {
    "use strict";
    let t = (0, e.i(475254).default)("chevron-right", [
      ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }],
    ]);
    e.s(["ChevronRight", 0, t], 463059);
  },
  84958,
  (e) => {
    "use strict";
    let t = [
        { until: "2026-11-30", name: "Black Friday deal" },
        { until: "2026-12-01", name: "Cyber Monday deal" },
        { until: "2026-12-02", name: "Cyber Tuesday deal" },
        { until: "2026-12-03", name: "Cyber Wednesday deal" },
        { until: "2026-12-04", name: "Cyber Thursday deal" },
        { until: "2026-12-05", name: "Cyber Friday deal" },
        { until: "2026-12-07", name: "Cyber Week deal" },
        { until: "2026-12-22", name: "End of Year Sale" },
        { until: "2026-12-27", name: "Christmas deal" },
        { until: "2027-01-01", name: "Year-End deal" },
        { until: "2027-02-01", name: "New Year deal" },
      ],
      r = (e) => new Date(`${e}T00:00:00`);
    e.s([
      "BILLING_CONTENT",
      0,
      {
        BREADCRUMB_BASE: "Settings",
        BREADCRUMB_CURRENT: "Plans and Billings",
        SUBSCRIPTION_HEADING: "Subscription",
        SUBSCRIPTION_ENDING: {
          TITLE: "Your subscription ends on",
          DESCRIPTION:
            "After this date you move to the Free plan. Your published sites stay live, but you need a plan to publish changes or connect a domain. Unpublished projects with no activity for 90 days may be permanently deleted.",
        },
        REACTIVATE_BUTTON: "Reactivate Plan",
      },
      "BILLING_HISTORY_SECTION",
      0,
      {
        DOWNLOAD_INVOICE: "Download Invoice",
        TOTAL_NEXT_PAYMENT: "Total for next payment",
      },
      "BILLING_LABELS",
      0,
      {
        CREDITS: "Credits",
        PLAN: "Plan",
        BILLING_HISTORY: "Billing History",
        PAYMENT_DETAILS: "Payment details",
        SUBSCRIPTION_INFO: "Subscription info",
      },
      "CANCEL_FLOW",
      0,
      {
        RETENTION: {
          TITLE: "You might have missed these features",
          TRY_IT_NOW: "Try it now",
          RETURN_TO_DASHBOARD: "Return to dashboard",
          CONTINUE: "Continue",
        },
        FEEDBACK: {
          I_WANT_TO_STAY: "I want to stay",
          CONTINUE: "Continue",
          HIDDEN_OPTION: "Hidden option",
        },
        CANCEL_SUBSCRIPTION: {
          TITLE: "Cancel your subscription",
          CONFIRMATION_TEXT:
            "I understand that my plan and its credits end on my renewal date, and that unpublished projects with no activity for 90 days may be permanently deleted.",
          KEEP_SUBSCRIPTION: "Keep my subscription",
          CANCEL_BUTTON: "Cancel subscription",
          CANCELLING: "Cancelling",
        },
        ALT_TEXTS: {
          RETENTION: "Features illustration",
          FEEDBACK: "Feedback illustration",
          CANCEL: "Cancel subscription illustration",
        },
      },
      "CANCEL_PLAN_CONTENT",
      0,
      {
        BREADCRUMB_BASE: "Plans and Billings",
        BREADCRUMB_CURRENT: "Cancel Plan",
      },
      "CHECKOUT_STATUS",
      0,
      {
        PROCESSING: "Payment processing, your plan unlocks in a moment",
        FAILED:
          "Your payment didn't go through. Please try again or use another payment method.",
        TRY_AGAIN: "Try again",
      },
      "CREDITS_SECTION",
      0,
      {
        LEFT: "left",
        SPEND: "Spend",
        LIMIT: "Limit",
        RESET_INFO: "Credits reset every month",
      },
      "CREDIT_CARD",
      0,
      {
        CREDITS_UNIT: "/credits",
        LOADING: "Loading",
        PURCHASE_BUTTON: "Purchase Credits",
      },
      "MONTHLY_PREVIEW_MS",
      0,
      500,
      "OFFER_TIMER",
      0,
      {
        PREFIX: "Yearly discount ends in",
        DEAL_PREFIX: (e) => `${e} ends in`,
        HRS: "h",
        MIN: "min",
        SECS: "s",
      },
      "OFFER_TIMER_CYCLE_MS",
      0,
      36e6,
      "PLAN_CHANGE",
      0,
      {
        NOT_IN_YOUR_CURRENCY:
          "This plan is not available in your currency yet. Please contact support to switch.",
        UPGRADE_TITLE: (e) => `Upgrade to ${e}?`,
        UPGRADE_DESCRIPTION:
          "You'll be charged the difference now. Your new credits apply right away.",
        UPGRADE_CONFIRM: "Upgrade",
        DOWNGRADE_TITLE: (e) => `Switch to ${e}?`,
        DOWNGRADE_DESCRIPTION: (e) =>
          e
            ? `Your plan changes on ${e}. You keep your current plan until then.`
            : "Your plan changes at your next renewal. You keep your current plan until then.",
        DOWNGRADE_CONFIRM: "Switch plan",
        LOADING: "Updating...",
        UPGRADED: (e) => `You're now on ${e}. Your new credits are ready.`,
        DOWNGRADE_SCHEDULED: (e, t) =>
          t
            ? `Your plan changes to ${e} on ${t}.`
            : `Your plan changes to ${e} at your next renewal.`,
        PENDING_CANCELLED:
          "Scheduled change cancelled. You keep your current plan.",
        RESUMED: "Your plan is active again.",
        UNCHANGED: "You're already on this plan.",
        CARD_DECLINED: "Your card was declined. Nothing was changed.",
        PAST_DUE: "Your last payment failed. Update your payment method first.",
        UPDATE_PAYMENT: "Update payment",
        FAILED: "Couldn't change your plan. Please try again.",
      },
      "PLAN_CREDITS_BONUS_TEXT",
      0,
      (e) => `+ ${e} bonus credits for the first month`,
      "PLAN_CREDITS_NOTE",
      0,
      {
        Starter: {
          suffix: "per month",
          outcome: "For your first website",
          bonus: 100,
          subPink: !0,
        },
        Pro: {
          suffix: "per month",
          outcome: "For polished, growing sites",
          bonus: 300,
          subPink: !0,
        },
        Business: {
          suffix: "per month",
          outcome: "For ambitious businesses",
          bonus: 500,
          subPink: !0,
        },
      },
      "PLAN_SECTION",
      0,
      {
        FREE_PLAN: "Free Plan",
        UPGRADE_PROMPT: "Upgrade plan to unlock all features",
        UPGRADE_BUTTON: "Upgrade plan",
        NEXT_PAYMENT: "Next payment:",
        ENDS_ON: "Ends on:",
        PAUSED: "Paused",
        RESTARTS_ON: "Starts again on:",
        RESET_USAGE_DEV: "Reset Usage (Dev)",
        CHANGES_TO: (e, t) => `Changes to ${e} on ${t}`,
        KEEP_CURRENT: "Keep current plan",
        NEW_PLAN: "your new plan",
        KEEP_CURRENT_SUCCESS: "You're staying on your current plan.",
        KEEP_CURRENT_ERROR:
          "Couldn't keep your current plan. Please try again.",
      },
      "PRICING_CARD",
      0,
      {
        CURRENT: "CURRENT",
        BEST_VALUE: "BEST VALUE",
        PER_MONTH: "/month",
        BILLED_YEARLY: "billed yearly",
        LOADING: "Loading",
        CURRENT_PLAN: "Current Plan",
        REACTIVATE: "Reactivate",
        SCHEDULED: (e) => `Starts ${e}`,
        UPGRADE: "Upgrade",
        DOWNGRADE: "Downgrade",
        SWITCH_PLAN: "Switch plan",
        GET_PLAN: (e) => `Get ${e}`,
        EVERYTHING_IN: (e) => `Everything in ${e}, plus:`,
        EXPLORE_WHATS_POSSIBLE: "The essentials:",
        CREDITS: (e) => `${e.toLocaleString("en-US")} credits`,
      },
      "PRICING_HEADER",
      0,
      {
        HEADING_BEFORE: "Find the right",
        HEADING_AFTER: "plan for you.",
        HEADING_BEFORE_MOBILE: "Find the",
        HEADING_AFTER_MOBILE: "right plan for you.",
        PAID_HEADING_BEFORE: "Ready for",
        PAID_HEADING_AFTER: "more?",
        PAID_DESCRIPTION:
          "Upgrade for more credits and features, or switch plans anytime.",
        PAYWALL_HEADING_BEFORE: "Unlock your",
        PAYWALL_HEADING_AFTER: "website.",
        PAYWALL_HEADING_BEFORE_MOBILE: "Unlock",
        PAYWALL_HEADING_AFTER_MOBILE: "your website.",
        OUT_OF_CREDITS_BEFORE: "You're out of",
        OUT_OF_CREDITS_AFTER: "credits.",
        OUT_OF_FREE_CREDITS_AFTER: "free credits.",
        OUT_OF_CREDITS_DESCRIPTION: "Upgrade now to keep building your site.",
        FREE_USED_BEFORE: "You've used your",
        FREE_RESET_AT: (e) =>
          `They reset at ${e}. Upgrade to keep editing now.`,
        FREE_RESET_ON: (e) =>
          `They reset on ${e}. Upgrade to keep editing now.`,
      },
      "PRICING_MODAL",
      0,
      {
        ariaLabel: "Close pricing modal",
        description:
          "Trusted by 250k+ users. Cancel anytime, 14-day money-back guarantee*",
        refundLabel: "*Money-back guarantee terms",
        refundHref: "/refund",
        loadingAriaLabel: "Loading pricing plans",
        emptyTitle: "No plans available",
        emptyDescription: "Please try again later",
        carouselAriaLabel: "Pricing plans carousel",
        termsLabel: "Terms of Service",
        termsHref: "/terms",
        privacyLabel: "Privacy Policy",
        privacyHref: "/privacy",
      },
      "PRICING_PROMO",
      0,
      {
        TAGLINE: "Build more. Spend less. On annual plans.",
        OFFER_LABEL: "Last chance offer",
        UNITS: ["Hours", "Minutes", "Seconds"],
        TITLE: "All plans",
        SUBTITLE: "Trusted by 250k+ users. Cancel anytime.",
        GUARANTEE_TITLE: "14-day money-back guarantee",
        GUARANTEE_BODY: "Not for you? Get a full refund",
      },
      "PRICING_SELECTOR",
      0,
      {
        MONTHLY: "Monthly",
        ANNUALLY: "Yearly",
        SAVE_MONTHLY: "Save 10%",
        SAVE_YEARLY: "80% OFF",
        SAVE_PERCENT: (e) => `${e}% OFF`,
      },
      "SUBSCRIPTION_INFO_MODAL",
      0,
      {
        SUBSCRIBED_SINCE: "Subscribed since",
        MY_PLAN: "My Plan",
        NEXT_BILLING_DATE: "Next billing date:",
        ACCESS_UNTIL: "Access until:",
        CANCEL_RENEWAL: "Cancel renewal",
        SUBSCRIPTION_CANCELLED: "Subscription cancelled",
        CLOSE_ARIA_LABEL: "Close subscription info modal",
      },
      "UPGRADE_BANNER",
      0,
      {
        TITLE: "Unlock the full brand engine with",
        PLAN_NAME: "Webild Business",
        BUTTON_LABEL: "Upgrade to Business",
      },
      "getDealEndDate",
      0,
      (e = new Date()) => {
        let n = t.find((t) => e < r(t.until));
        if (!n) return null;
        let a = new Date(e);
        a.setHours(24, 0, 0, 0);
        let s = r(n.until);
        return s < a ? s : a;
      },
      "getDealName",
      0,
      (e = new Date()) => t.find((t) => e < r(t.until))?.name ?? null,
      "getUtcDealName",
      0,
      () =>
        t.find((e) => Date.now() < Date.parse(`${e.until}T00:00:00Z`))?.name ??
        null,
      "offerTimerAnchor",
      0,
      (e) => (e ? e.getTime() - 1273e3 : void 0),
    ]);
  },
  932120,
  (e) => {
    "use strict";
    var t = e.i(843476),
      r = e.i(500932),
      n = e.i(271645),
      a = e.i(174080);
    e.s([
      "default",
      0,
      (e) => {
        let s,
          i,
          o,
          l,
          c = (0, r.c)(9),
          { children: u, container: d, id: p, className: m } = e,
          [f, g] = (0, n.useState)(!1),
          h = d ?? ("u" > typeof document ? document.body : null);
        if (
          (c[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = () => (g(!0), () => g(!1))),
              (i = []),
              (c[0] = s),
              (c[1] = i))
            : ((s = c[0]), (i = c[1])),
          (0, n.useEffect)(s, i),
          !f || !h)
        )
          return null;
        c[2] !== u || c[3] !== m || c[4] !== p
          ? ((o =
              m || p
                ? (0, t.jsx)("div", { id: p, className: m, children: u })
                : u),
            (c[2] = u),
            (c[3] = m),
            (c[4] = p),
            (c[5] = o))
          : (o = c[5]);
        let y = o;
        return (
          c[6] !== y || c[7] !== h
            ? ((l = (0, a.createPortal)(y, h)),
              (c[6] = y),
              (c[7] = h),
              (c[8] = l))
            : (l = c[8]),
          l
        );
      },
    ]);
  },
  167082,
  315446,
  (e) => {
    "use strict";
    var t = e.i(843476),
      r = e.i(271645),
      n = e.i(932120),
      a = e.i(130776),
      s = e.i(500932);
    let i = (e) => {
      let t,
        n,
        a = (0, s.c)(3);
      (a[0] !== e
        ? ((t = () => (
            e
              ? (document.body.style.overflow = "hidden")
              : (document.body.style.overflow = ""),
            o
          )),
          (n = [e]),
          (a[0] = e),
          (a[1] = t),
          (a[2] = n))
        : ((t = a[1]), (n = a[2])),
        (0, r.useEffect)(t, n));
    };
    function o() {
      document.body.style.overflow = "";
    }
    e.s(["useBodyScrollLock", 0, i], 315446);
    var l = e.i(975157);
    let c = [];
    e.s(
      [
        "default",
        0,
        ({
          isVisible: e,
          onClose: s,
          children: o,
          zIndexClass: u = "z-200",
          backdropClassName: d,
          closeOnEscape: p = !0,
          lockScroll: m = !0,
          container: f,
          contentClassName: g,
          overlayOnClickClose: h = !0,
          ariaLabel: y,
        }) => {
          i(m && e);
          let E = (0, r.useRef)(null),
            _ = (0, r.useRef)(null),
            b = (0, r.useRef)(s);
          (0, r.useEffect)(() => {
            b.current = s;
          }, [s]);
          let v = (0, r.useRef)(null);
          return (
            (0, r.useLayoutEffect)(() => {
              if (!e) return;
              let t = document.activeElement;
              v.current = _.current?.contains(t) ? null : t;
            }, [e]),
            (0, r.useEffect)(() => {
              var t;
              if (!e) return;
              E.current ??= Symbol("modal");
              let r = E.current;
              ((t = r), c.push(t));
              let n = v.current;
              _.current?.contains(document.activeElement) || _.current?.focus();
              let a = (e) => {
                let t;
                if (((t = r), c[c.length - 1] !== t)) return;
                if ("Escape" === e.key) {
                  p && b.current();
                  return;
                }
                if (
                  "Tab" !== e.key ||
                  !_.current ||
                  document.activeElement?.tagName === "IFRAME"
                )
                  return;
                let n = [
                  ..._.current.querySelectorAll(
                    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
                  ),
                ].filter(
                  (e) => e.getClientRects().length > 0 && !e.closest("[inert]"),
                );
                if (!n.length) {
                  (e.preventDefault(), _.current.focus());
                  return;
                }
                let a = n[0],
                  s = n[n.length - 1],
                  i = document.activeElement;
                if (!_.current.contains(i)) {
                  (e.preventDefault(), (e.shiftKey ? s : a).focus());
                  return;
                }
                e.shiftKey && (i === a || i === _.current)
                  ? (e.preventDefault(), s.focus())
                  : e.shiftKey || i !== s || (e.preventDefault(), a.focus());
              };
              return (
                document.addEventListener("keydown", a),
                () => {
                  var e;
                  let t;
                  ((e = r),
                    (t = c.indexOf(e)) >= 0 && c.splice(t, 1),
                    document.removeEventListener("keydown", a),
                    n?.focus?.());
                }
              );
            }, [e, p]),
            (0, t.jsx)(n.default, {
              container: f,
              children: (0, t.jsxs)(a.default, {
                isVisible: e,
                className: (0, l.cls)(
                  "fixed flex items-center justify-center top-0 left-0 w-full h-full bg-black/70",
                  u,
                  d,
                ),
                children: [
                  (0, t.jsx)("div", {
                    onClick: h ? s : void 0,
                    className: "absolute inset-0",
                    "aria-hidden": !0,
                  }),
                  (0, t.jsx)("div", {
                    ref: _,
                    onClick: (e) => e.stopPropagation(),
                    role: "dialog",
                    "aria-modal": "true",
                    "aria-label": y,
                    tabIndex: -1,
                    inert: !e,
                    className: (0, l.cls)("relative outline-none", g),
                    children: o,
                  }),
                ],
              }),
            })
          );
        },
      ],
      167082,
    );
  },
  701741,
  (e) => {
    "use strict";
    let t;
    var r = e.i(271645),
      n = e.i(726288);
    window.addEventListener(n.sessionStorageUtils.LIMITS_UPDATE_EVENT, () => {
      t = n.sessionStorageUtils.getLimits();
    });
    let a = (e) => (
        window.addEventListener(n.sessionStorageUtils.LIMITS_UPDATE_EVENT, e),
        () =>
          window.removeEventListener(
            n.sessionStorageUtils.LIMITS_UPDATE_EVENT,
            e,
          )
      ),
      s = () => (void 0 === t && (t = n.sessionStorageUtils.getLimits()), t),
      i = () => null;
    e.s(["useLimits", 0, () => (0, r.useSyncExternalStore)(a, s, i)]);
  },
  633360,
  (e) => {
    "use strict";
    var t = e.i(500932),
      r = e.i(271645);
    e.s([
      "useBfcacheRestore",
      0,
      (e) => {
        let n,
          a,
          s = (0, t.c)(3);
        (s[0] !== e
          ? ((n = () => {
              let t = (t) => {
                t.persisted && e();
              };
              return (
                window.addEventListener("pageshow", t),
                () => window.removeEventListener("pageshow", t)
              );
            }),
            (a = [e]),
            (s[0] = e),
            (s[1] = n),
            (s[2] = a))
          : ((n = s[1]), (a = s[2])),
          (0, r.useEffect)(n, a));
      },
    ]);
  },
  95187,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      callServer: function () {
        return s.callServer;
      },
      createServerReference: function () {
        return o.createServerReference;
      },
      findSourceMapURL: function () {
        return i.findSourceMapURL;
      },
    };
    for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
    let s = e.r(132120),
      i = e.r(92245),
      o = e.r(235326);
  },
  534354,
  (e) => {
    "use strict";
    let t = {
        projectGeneration: 6,
        projectEditing: 3,
        suggestionAcceptance: 3,
        imageGeneration: 1,
      },
      r = {
        projectGeneration: "Project Generation",
        projectEditing: "Project Editing",
        suggestionAcceptance: "Suggestion Acceptance",
        imageGeneration: "Image Generation",
      };
    function n(e, r) {
      return "projectEditing" === r && "number" == typeof e?.edit_action_cost
        ? e.edit_action_cost
        : "projectGeneration" === r &&
            "number" == typeof e?.generation_action_cost
          ? e.generation_action_cost
          : t[r];
    }
    function a(e) {
      return r[e];
    }
    function s(e) {
      if (!e)
        return {
          projectGeneration: !1,
          projectEditing: !1,
          suggestionAcceptance: !1,
          imageGeneration: !1,
        };
      let t = e.messages_token_left || 0,
        r = "free" !== e.plan;
      return {
        projectGeneration: t >= n(e, "projectGeneration"),
        projectEditing: t >= n(e, "projectEditing"),
        suggestionAcceptance: t >= 3,
        imageGeneration: r && t >= 1,
      };
    }
    e.s(
      [
        "checkCreditsForAction",
        0,
        function (e, t) {
          let r = e?.messages_token_left || 0,
            a = n(e, t);
          if (e?.unlimited)
            return {
              hasEnoughCredits: !0,
              creditsNeeded: a,
              creditsAvailable: r,
              shortfall: 0,
            };
          let s = Math.max(0, a - r);
          return {
            hasEnoughCredits: r >= a,
            creditsNeeded: a,
            creditsAvailable: r,
            shortfall: s,
          };
        },
        "getActionName",
        0,
        a,
        "getCreditErrorMessage",
        0,
        function (e, t, r) {
          let n = Math.max(0, t - r),
            s = a(e);
          return 0 === r
            ? `You're out of credits. ${s} requires ${t} credits.`
            : `Insufficient credits for ${s}. You need ${t} credits but only have ${r}. You need ${n} more credits.`;
        },
        "getDisabledFeatures",
        0,
        function (e) {
          let t = s(e),
            r = [];
          return (
            t.projectGeneration || r.push("Project Generation"),
            t.projectEditing || r.push("Editing"),
            t.suggestionAcceptance || r.push("Suggestion Acceptance"),
            t.imageGeneration || r.push("Image Generation"),
            r
          );
        },
        "getFeatureAvailability",
        0,
        s,
        "isLowOnCredits",
        0,
        function (e) {
          if (!e) return !1;
          let t = e.messages_token_left || 0;
          return t > 0 && t <= 5;
        },
        "isOutOfCredits",
        0,
        function (e, t = "projectGeneration") {
          return !!e && (e.messages_token_left || 0) < n(e, t);
        },
      ],
      534354,
    );
  },
  667585,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "BailoutToCSR", {
        enumerable: !0,
        get: function () {
          return a;
        },
      }));
    let n = e.r(132061);
    function a({ reason: e, children: t }) {
      if ("u" < typeof window)
        throw Object.defineProperty(
          new n.BailoutToCSRError(e),
          "__NEXT_ERROR_CODE",
          { value: "E394", enumerable: !1, configurable: !0 },
        );
      return t;
    }
  },
  309885,
  (e, t, r) => {
    "use strict";
    function n(e) {
      return e
        .split("/")
        .map((e) => encodeURIComponent(e))
        .join("/");
    }
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "encodeURIPath", {
        enumerable: !0,
        get: function () {
          return n;
        },
      }));
  },
  652157,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "PreloadChunks", {
        enumerable: !0,
        get: function () {
          return l;
        },
      }));
    let n = e.r(843476),
      a = e.r(174080),
      s = e.r(563599),
      i = e.r(309885),
      o = e.r(543369);
    function l({ moduleIds: e }) {
      if ("u" > typeof window) return null;
      let t = s.workAsyncStorage.getStore();
      if (void 0 === t) return null;
      let r = [];
      if (t.reactLoadableManifest && e) {
        let n = t.reactLoadableManifest;
        for (let t of e) {
          if (!n[t]) continue;
          let e = n[t].files;
          r.push(...e);
        }
      }
      if (0 === r.length) return null;
      let c = (0, o.getAssetTokenQuery)();
      return (0, n.jsx)(n.Fragment, {
        children: r.map((e) => {
          let r = `${t.assetPrefix}/_next/${(0, i.encodeURIPath)(e)}${c}`;
          return e.endsWith(".css")
            ? (0, n.jsx)(
                "link",
                {
                  precedence: "dynamic",
                  href: r,
                  rel: "stylesheet",
                  as: "style",
                  nonce: t.nonce,
                },
                e,
              )
            : ((0, a.preload)(r, {
                as: "script",
                fetchPriority: "low",
                nonce: t.nonce,
              }),
              null);
        }),
      });
    }
  },
  869093,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function () {
          return c;
        },
      }));
    let n = e.r(843476),
      a = e.r(271645),
      s = e.r(667585),
      i = e.r(652157);
    function o(e) {
      return { default: e && "default" in e ? e.default : e };
    }
    let l = {
        loader: () => Promise.resolve(o(() => null)),
        loading: null,
        ssr: !0,
      },
      c = function (e) {
        let t = { ...l, ...e },
          r = (0, a.lazy)(() => t.loader().then(o)),
          c = t.loading;
        function u(e) {
          let o = c
              ? (0, n.jsx)(c, { isLoading: !0, pastDelay: !0, error: null })
              : null,
            l = !t.ssr || !!t.loading,
            u = l ? a.Suspense : a.Fragment,
            d = t.ssr
              ? (0, n.jsxs)(n.Fragment, {
                  children: [
                    "u" < typeof window
                      ? (0, n.jsx)(i.PreloadChunks, { moduleIds: t.modules })
                      : null,
                    (0, n.jsx)(r, { ...e }),
                  ],
                })
              : (0, n.jsx)(s.BailoutToCSR, {
                  reason: "next/dynamic",
                  children: (0, n.jsx)(r, { ...e }),
                });
          return (0, n.jsx)(u, { ...(l ? { fallback: o } : {}), children: d });
        }
        return ((u.displayName = "LoadableComponent"), u);
      };
  },
  770703,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function () {
          return a;
        },
      }));
    let n = e.r(555682)._(e.r(869093));
    function a(e, t) {
      let r = {};
      "function" == typeof e && (r.loader = e);
      let a = { ...r, ...t };
      return (0, n.default)({ ...a, modules: a.loadableGenerated?.modules });
    }
    ("function" == typeof r.default ||
      ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  640846,
  (e) => {
    "use strict";
    var t = e.i(768834),
      r = e.i(579473);
    let n = (0, t.create)()(
      (0, r.subscribeWithSelector)((e, t) => ({
        userDomains: [],
        projectDomains: [],
        allProjectDomains: [],
        currentProjectInfo: null,
        isLoading: !0,
        error: null,
        lastFetch: 0,
        pendingRequests: new Set(),
        pendingDomainView: null,
        pendingDomainSearchQuery: null,
        skipToPurchase: !1,
        isProcessingStripePurchase: !1,
        isDeployingFromPublishDropdown: !1,
        cameFromWebsiteTab: !1,
        cameFromAnalyticsTab: !1,
        setUserDomains: (t) => e({ userDomains: t, lastFetch: Date.now() }),
        setProjectDomains: (t, r) =>
          e({
            projectDomains: t,
            currentProjectInfo: r || null,
            lastFetch: Date.now(),
          }),
        setAllProjectDomains: (t) =>
          e({ allProjectDomains: t, lastFetch: Date.now() }),
        setLoading: (t) => e({ isLoading: t }),
        setError: (t) => e({ error: t }),
        setPendingDomainView: (t) => e({ pendingDomainView: t }),
        setPendingDomainSearchQuery: (t) => e({ pendingDomainSearchQuery: t }),
        setSkipToPurchase: (t) => e({ skipToPurchase: t }),
        setIsProcessingStripePurchase: (t) =>
          e({ isProcessingStripePurchase: t }),
        setIsDeployingFromPublishDropdown: (t) =>
          e({ isDeployingFromPublishDropdown: t }),
        setCameFromWebsiteTab: (t) => e({ cameFromWebsiteTab: t }),
        setCameFromAnalyticsTab: (t) => e({ cameFromAnalyticsTab: t }),
        addPendingRequest: (t) =>
          e((e) => ({ pendingRequests: new Set([...e.pendingRequests, t]) })),
        removePendingRequest: (t) =>
          e((e) => {
            let r = new Set(e.pendingRequests);
            return (r.delete(t), { pendingRequests: r });
          }),
        isPendingRequest: (e) => t().pendingRequests.has(e),
        addProjectDomain: (t) =>
          e((e) => ({
            projectDomains: [
              ...e.projectDomains.filter(
                (e) => e.domain.name !== t.domain.name,
              ),
              t,
            ],
          })),
        removeProjectDomain: (t) =>
          e((e) => ({
            projectDomains: e.projectDomains.filter((e) => e.domain.name !== t),
          })),
        updateDomainAutoRenewal: (t, r) =>
          e((e) => ({
            userDomains: e.userDomains.map((e) =>
              e.name === t ? { ...e, auto_renew: r } : e,
            ),
          })),
        getDomainStatus: (e) => {
          let r = t().projectDomains.find((t) => t.domain.name === e);
          return r
            ? r.domain.verified
              ? "connected"
              : r.config.misconfigured && !r.domain.verified
                ? "error"
                : "pending"
            : "not_connected";
        },
        getPrimaryDomain: () => {
          let e = t(),
            r = e.projectDomains.filter(
              (e) => !e.domain.name.includes("vercel.app"),
            ),
            n = r.filter((e) => e.domain.verified);
          if (n.length > 0) return n[0].domain.name;
          if (r.length > 0) return r[0].domain.name;
          let a = e.projectDomains.find((e) =>
            e.domain.name.includes("vercel.app"),
          );
          return a ? a.domain.name : null;
        },
        findDomainProject: (e) => {
          let r = t();
          if (
            r.projectDomains.find((t) => t.domain.name === e) &&
            r.currentProjectInfo
          )
            return r.currentProjectInfo;
          for (let t of r.allProjectDomains)
            if (t.domains.find((t) => t.domain.name === e))
              return { projectId: t.projectId, projectName: t.projectName };
          return null;
        },
        getUserDomainsWithUsage: (e) => {
          let r = t();
          return r.userDomains.map((t) => {
            let n = r.findDomainProject(t.name),
              a = n?.projectId === e;
            return {
              ...t,
              isConnectedToCurrentProject: a,
              connectedProjectId: n?.projectId,
              connectedProjectName: n?.projectName,
            };
          });
        },
        getDisplayDomains: (e) => {
          let r = t(),
            n = [],
            a = r.projectDomains.filter(
              (e) => !e.domain.name.includes("vercel.app"),
            ),
            s = a.filter((e) => e.domain.verified),
            i = s.length > 0 ? s[0] : a.length > 0 ? a[0] : null;
          return (
            r.projectDomains.forEach((t) => {
              if (!t.domain.name.includes("vercel.app")) {
                let a = r.getDomainStatus(t.domain.name),
                  s = i ? t.domain.name === i.domain.name : t.domain.name === e;
                n.push({
                  name: t.domain.name,
                  status: a,
                  statusColor:
                    "connected" === a
                      ? "text-green-400"
                      : "pending" === a
                        ? "text-yellow-400"
                        : "text-red-400",
                  isVerified: t.domain.verified,
                  isCurrentDomain: s,
                  canConnect: "connected" !== a,
                });
              }
            }),
            n
          );
        },
        invalidateCache: () => e({ lastFetch: 0 }),
        shouldRefetch: () => {
          let e = t();
          return Date.now() - e.lastFetch > 3e5;
        },
      })),
    );
    e.s([
      "selectPrimaryDomain",
      0,
      (e) => e.getPrimaryDomain,
      "useDomainStore",
      0,
      n,
    ]);
  },
  972520,
  (e) => {
    "use strict";
    let t = (0, e.i(475254).default)("arrow-right", [
      ["path", { d: "M5 12h14", key: "1ays0h" }],
      ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }],
    ]);
    e.s(["ArrowRight", 0, t], 972520);
  },
  392037,
  (e) => {
    "use strict";
    var t = e.i(768834),
      r = e.i(579473);
    let n = (0, t.create)()(
      (0, r.devtools)(
        (e, t) => ({
          user: null,
          isLoading: !1,
          error: null,
          setUser: (t) => e({ user: t, error: null }),
          setLoading: (t) => e({ isLoading: t }),
          setError: (t) => e({ error: t }),
          clearUser: () => e({ user: null, error: null }),
          fetchUser: async (e) => {
            let { setLoading: r, setUser: n, setError: a } = t();
            (r(!0), a(null));
            try {
              let t = await e();
              if (!t) throw Error("Token not found");
              let r = await fetch("https://api.webild.io/users/me", {
                method: "GET",
                headers: {
                  Accept: "application/json",
                  Authorization: `Bearer ${t}`,
                },
              });
              if (!r.ok) throw Error(`Error status: ${r.status}`);
              let a = await r.json();
              n(a);
            } catch (e) {
              a(e instanceof Error ? e.message : "Unknown error");
            } finally {
              r(!1);
            }
          },
        }),
        { name: "user-store" },
      ),
    );
    e.s(["useUserStore", 0, n]);
  },
  255454,
  (e) => {
    "use strict";
    var t = e.i(500932),
      r = e.i(545642),
      n = e.i(357197),
      a = e.i(757957);
    e.s([
      "useDealSaving",
      0,
      () => {
        let e,
          s,
          i = (0, t.c)(6),
          { localCurrency: o, isResolving: l } = (0, r.useLocalPricing)(),
          { copy: c } = (0, n.usePricingLang)();
        i[0] !== c.selector || i[1] !== o
          ? ((e = o
              ? c.selector.savePercent((0, a.getMaxYearlySaving)(o))
              : c.selector.saveYearly),
            (i[0] = c.selector),
            (i[1] = o),
            (i[2] = e))
          : (e = i[2]);
        let u = e;
        return (
          i[3] !== u || i[4] !== l
            ? ((s = { dealSaving: u, isResolving: l }),
              (i[3] = u),
              (i[4] = l),
              (i[5] = s))
            : (s = i[5]),
          s
        );
      },
    ]);
  },
  280580,
  (e) => {
    "use strict";
    var t = e.i(843476),
      r = e.i(500932),
      n = e.i(271645),
      a = e.i(283599),
      s = e.i(271235),
      i = e.i(9275),
      o = e.i(617805),
      o = o,
      l = e.i(646192),
      c = e.i(438071),
      u = e.i(727530),
      d = e.i(820103),
      p = e.i(275198),
      m = e.i(400332),
      f = e.i(930816),
      g = e.i(802239);
    let h = () => {},
      y = h(),
      E = Object,
      _ = (e) => e === y,
      b = new WeakMap(),
      v = (e, t) => e === `[object ${t}]`,
      S = 0,
      P = (e) => {
        let t,
          r,
          n = typeof e,
          a = E.prototype.toString.call(e),
          s = v(a, "Date"),
          i = v(a, "RegExp"),
          o = v(a, "Object");
        if (E(e) !== e || s || i)
          t = s
            ? e.toJSON()
            : "symbol" == n
              ? e.toString()
              : "string" == n
                ? JSON.stringify(e)
                : "" + e;
        else {
          if ((t = b.get(e))) return t;
          if (((t = ++S + "~"), b.set(e, t), Array.isArray(e))) {
            for (r = 0, t = "@"; r < e.length; r++) t += P(e[r]) + ",";
            b.set(e, t);
          }
          if (o) {
            t = "#";
            let n = E.keys(e).sort();
            for (; !_((r = n.pop()));)
              _(e[r]) || (t += r + ":" + P(e[r]) + ",");
            b.set(e, t);
          }
        }
        return t;
      },
      w = Promise.resolve(),
      I = (0, s.withMiddleware)(a.default, (e) => (t, r, a) => {
        let s,
          h = (0, n.useRef)(!1),
          {
            cache: y,
            initialSize: E = 1,
            revalidateAll: _ = !1,
            persistSize: b = !1,
            revalidateFirstPage: v = !0,
            revalidateOnMount: S = !1,
            parallel: I = !1,
          } = a,
          [, , , j] = i.SWRGlobalState.get(o.c);
        try {
          (s = ((e) => {
            if ("function" == typeof e)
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
                    ? P(e)
                    : ""),
              t,
            ];
          })(t ? t(0, null) : null)[0]) && (s = l.INFINITE_PREFIX + s);
        } catch (e) {}
        let [C, T, R] = (0, c.createCacheHelper)(y, s),
          A = (0, n.useCallback)(
            () => ((0, u.isUndefined)(C()._l) ? E : C()._l),
            [y, s, E],
          );
        (0, g.useSyncExternalStore)(
          (0, n.useCallback)(
            (e) =>
              s
                ? R(s, () => {
                    e();
                  })
                : () => {},
            [y, s],
          ),
          A,
          A,
        );
        let L = (0, n.useCallback)(() => {
            let e = C()._l;
            return (0, u.isUndefined)(e) ? E : e;
          }, [s, E]),
          N = (0, n.useRef)(L());
        (0, d.useIsomorphicLayoutEffect)(() => {
          if (!h.current) {
            h.current = !0;
            return;
          }
          s && T({ _l: b ? N.current : L() });
        }, [s, y]);
        let k = S && !h.current,
          U = e(
            s,
            async (e) => {
              let n = C()._i,
                s = C()._r;
              T({ _r: p.UNDEFINED });
              let i = [],
                o = L(),
                [l] = (0, c.createCacheHelper)(y, e),
                d = l().data,
                f = [],
                g = null;
              for (let e = 0; e < o; ++e) {
                let [o, l] = (0, m.serialize)(t(e, I ? null : g));
                if (!o) break;
                let [p, h] = (0, c.createCacheHelper)(y, o),
                  E = p().data,
                  b =
                    _ ||
                    n ||
                    (0, u.isUndefined)(E) ||
                    (v && !e && !(0, u.isUndefined)(d)) ||
                    k ||
                    (d && !(0, u.isUndefined)(d[e]) && !a.compare(d[e], E));
                if (r && ("function" == typeof s ? s(E, l) : b)) {
                  let t = async () => {
                    if (o in j) {
                      let e = j[o];
                      (delete j[o], (E = await e));
                    } else E = await r(l);
                    (h({ data: E, _k: l }), (i[e] = E));
                  };
                  I ? f.push(t) : await t();
                } else i[e] = E;
                I || (g = E);
              }
              return (
                I && (await Promise.all(f.map((e) => e()))),
                T({ _i: p.UNDEFINED }),
                i
              );
            },
            a,
          ),
          D = (0, n.useCallback)(
            function (e, t) {
              let r = "boolean" == typeof t ? { revalidate: t } : t || {},
                n = !1 !== r.revalidate;
              return s
                ? (n &&
                    ((0, u.isUndefined)(e)
                      ? T({ _i: !0, _r: r.revalidate })
                      : T({ _i: !1, _r: r.revalidate })),
                  arguments.length
                    ? U.mutate(e, { ...r, revalidate: n })
                    : U.mutate())
                : w;
            },
            [s, y],
          ),
          O = (0, n.useCallback)(
            (e) => {
              let r;
              if (!s) return w;
              let [, n] = (0, c.createCacheHelper)(y, s);
              if (
                ((0, f.isFunction)(e)
                  ? (r = e(L()))
                  : "number" == typeof e && (r = e),
                "number" != typeof r)
              )
                return w;
              (n({ _l: r }), (N.current = r));
              let a = [],
                [i] = (0, c.createCacheHelper)(y, s),
                o = null;
              for (let e = 0; e < r; ++e) {
                let [r] = (0, m.serialize)(t(e, o)),
                  [n] = (0, c.createCacheHelper)(y, r),
                  s = r ? n().data : p.UNDEFINED;
                if ((0, u.isUndefined)(s)) return D(i().data);
                (a.push(s), (o = s));
              }
              return D(a);
            },
            [s, y, D, L],
          );
        return {
          size: L(),
          setSize: O,
          mutate: D,
          get data() {
            return U.data;
          },
          get error() {
            return U.error;
          },
          get isValidating() {
            return U.isValidating;
          },
          get isLoading() {
            return U.isLoading;
          },
        };
      });
    var j = e.i(338703),
      C = e.i(818279),
      T = e.i(546475);
    function R(e) {
      return e + 1;
    }
    function A(e, t) {
      return new Date(t.createdAt).getTime() - new Date(e.createdAt).getTime();
    }
    function L(e) {
      return e.data;
    }
    let N = (0, n.createContext)(null);
    e.s(
      [
        "ProjectsProvider",
        0,
        function (e) {
          let a,
            s,
            i,
            o = (0, r.c)(10),
            { children: l } = e,
            c = (function () {
              let e,
                t,
                n,
                a,
                s,
                i,
                o,
                l = (0, r.c)(27),
                {
                  getToken: c,
                  isSignedIn: u,
                  isLoaded: d,
                  userId: p,
                } = (0, j.useAuth)();
              l[0] !== d || l[1] !== u || 20 !== l[2] || l[3] !== p
                ? ((e = (e, t) => {
                    if (!d || !u || !p || (t && !t.meta?.hasNextPage))
                      return null;
                    let r = t?.meta?.nextCursor;
                    return (
                      !r &&
                        t?.data.length &&
                        (r = t.data[t.data.length - 1].createdAt),
                      r
                        ? `/projects?limit=20&user=${p}&cursor=${r}`
                        : `/projects?limit=20&user=${p}`
                    );
                  }),
                  (l[0] = d),
                  (l[1] = u),
                  (l[2] = 20),
                  (l[3] = p),
                  (l[4] = e))
                : (e = l[4]);
              let m = e;
              l[5] !== c || 20 !== l[6]
                ? ((t = async (e) => {
                    let t =
                        new URL(e, "http://localhost").searchParams.get(
                          "cursor",
                        ) || void 0,
                      r = await (0, T.getAuthToken)(c);
                    if (!r) throw Error("No authentication token");
                    let n = await (0, C.getProjectsAPI)(20, r, t);
                    return {
                      data: Array.isArray(n.data) ? n.data : [],
                      meta: n.meta ?? null,
                    };
                  }),
                  (l[5] = c),
                  (l[6] = 20),
                  (l[7] = t))
                : (t = l[7]);
              let f = t;
              l[8] === Symbol.for("react.memo_cache_sentinel")
                ? ((n = {
                    revalidateOnFocus: !0,
                    revalidateFirstPage: !1,
                    revalidateAll: !1,
                    keepPreviousData: !1,
                    errorRetryCount: 0,
                  }),
                  (l[8] = n))
                : (n = l[8]);
              let {
                data: g,
                error: h,
                size: y,
                setSize: E,
                isLoading: _,
                isValidating: b,
                mutate: v,
              } = I(m, f, n);
              e: {
                let e;
                if (!g) {
                  let e;
                  (l[9] === Symbol.for("react.memo_cache_sentinel")
                    ? ((e = []), (l[9] = e))
                    : (e = l[9]),
                    (a = e));
                  break e;
                }
                if (l[10] !== g) {
                  let t = g.flatMap(L),
                    r = new Set(),
                    n = [];
                  for (let e of t) r.has(e.id) || (r.add(e.id), n.push(e));
                  ((e = n.sort(A)), (l[10] = g), (l[11] = e));
                } else e = l[11];
                a = e;
              }
              let S = a,
                P = g?.[g.length - 1],
                w = P?.meta?.hasNextPage ?? !1,
                N = y > 0 && g && void 0 === g[y - 1];
              l[12] !== w || l[13] !== b || l[14] !== E
                ? ((s = () => {
                    w && !b && E(R);
                  }),
                  (l[12] = w),
                  (l[13] = b),
                  (l[14] = E),
                  (l[15] = s))
                : (s = l[15]);
              let k = s;
              l[16] !== v
                ? ((i = () => v()), (l[16] = v), (l[17] = i))
                : (i = l[17]);
              let U = i,
                D = _ && !g,
                O = N || !1,
                x = P?.meta ?? null;
              return (
                l[18] !== h ||
                l[19] !== w ||
                l[20] !== k ||
                l[21] !== S ||
                l[22] !== U ||
                l[23] !== D ||
                l[24] !== O ||
                l[25] !== x
                  ? ((o = {
                      projects: S,
                      isLoading: D,
                      isLoadingMore: O,
                      error: h,
                      meta: x,
                      hasNextPage: w,
                      loadMore: k,
                      refetch: U,
                    }),
                    (l[18] = h),
                    (l[19] = w),
                    (l[20] = k),
                    (l[21] = S),
                    (l[22] = U),
                    (l[23] = D),
                    (l[24] = O),
                    (l[25] = x),
                    (l[26] = o))
                  : (o = l[26]),
                o
              );
            })(),
            [u, d] = (0, n.useState)("");
          e: {
            let e;
            if (!u.trim()) {
              a = c.projects;
              break e;
            }
            if (o[0] !== c.projects || o[1] !== u) {
              let t = u.toLowerCase();
              ((e = c.projects.filter((e) => e.name.toLowerCase().includes(t))),
                (o[0] = c.projects),
                (o[1] = u),
                (o[2] = e));
            } else e = o[2];
            a = e;
          }
          let p = a;
          o[3] !== p || o[4] !== c || o[5] !== u
            ? ((s = {
                ...c,
                searchQuery: u,
                setSearchQuery: d,
                filteredProjects: p,
              }),
              (o[3] = p),
              (o[4] = c),
              (o[5] = u),
              (o[6] = s))
            : (s = o[6]);
          let m = s;
          return (
            o[7] !== l || o[8] !== m
              ? ((i = (0, t.jsx)(N.Provider, { value: m, children: l })),
                (o[7] = l),
                (o[8] = m),
                (o[9] = i))
              : (i = o[9]),
            i
          );
        },
        "useProjectsContext",
        0,
        function () {
          let e = (0, n.useContext)(N);
          if (!e)
            throw Error(
              "useProjectsContext must be used within a ProjectsProvider",
            );
          return e;
        },
      ],
      280580,
    );
  },
  200664,
  (e) => {
    "use strict";
    var t = e.i(768834),
      r = e.i(579473);
    let n = "webild-cookie-consent",
      a = (0, t.create)()(
        (0, r.devtools)(
          (e) => ({
            consentStatus: "pending",
            hasLoaded: !1,
            loadConsent: () => {
              let t = localStorage.getItem(n);
              "accepted" === t || "declined" === t
                ? e({ consentStatus: t, hasLoaded: !0 })
                : e({ hasLoaded: !0 });
            },
            acceptCookies: () => {
              (localStorage.setItem(n, "accepted"),
                e({ consentStatus: "accepted" }));
            },
            declineCookies: () => {
              (localStorage.setItem(n, "declined"),
                e({ consentStatus: "declined" }));
            },
          }),
          { name: "cookie-consent-store" },
        ),
      );
    e.s(["useCookieConsentStore", 0, a]);
  },
  477220,
  (e) => {
    "use strict";
    var t = e.i(768834),
      r = e.i(579473);
    let n = (e) => {
      sessionStorage.removeItem(`project-${e}`);
    };
    var a = e.i(818279),
      s = e.i(846696);
    let i = (0, t.create)()(
      (0, r.devtools)(
        (e, t) => ({
          currentProject: null,
          projects: [],
          isLoading: !1,
          error: null,
          pendingMessage: null,
          isSubmittingMessage: !1,
          setCurrentProject: (t) => e({ currentProject: t }),
          updateProject: (t, r) =>
            e((e) => ({
              projects: e.projects.map((e) =>
                e.id === t ? { ...e, ...r } : e,
              ),
              currentProject:
                e.currentProject?.id === t
                  ? { ...e.currentProject, ...r }
                  : e.currentProject,
            })),
          loadProject: async (t) => {
            e({ isLoading: !0, error: null });
            try {
              let r = ((e) => {
                try {
                  let t = sessionStorage.getItem(`project-${e}`);
                  return t ? JSON.parse(t) : null;
                } catch {
                  return null;
                }
              })(t);
              r
                ? e({ currentProject: r, isLoading: !1 })
                : e({ error: "Project not found", isLoading: !1 });
            } catch {
              e({ error: "Failed to load project", isLoading: !1 });
            }
          },
          createProject: async (t, r) => {
            e({ isLoading: !0, error: null });
            try {
              let n = await r();
              if (!n) throw Error("Authentication token not found");
              let s = (await (0, a.createProjectAPI)(t, n)).data;
              return (e({ isLoading: !1 }), s);
            } catch (t) {
              if (
                (e({ isLoading: !1 }),
                t && "object" == typeof t && "status" in t)
              ) {
                if (403 === t.status) {
                  if (
                    t instanceof Error &&
                    t.message === a.UPGRADE_REQUIRED_MESSAGE
                  )
                    return null;
                  let e = t.response?.details?.message;
                  return (
                    s.toast.error(
                      e ||
                        "You have reached the maximum number of projects allowed on your current plan.",
                    ),
                    null
                  );
                }
                if (401 === t.status || 500 === t.status) return null;
              }
              throw (
                e({
                  error:
                    t instanceof Error ? t.message : "Failed to create project",
                }),
                t
              );
            }
          },
          removeProject: (t) => {
            (n(t),
              e((e) => ({
                projects: e.projects.filter((e) => e.id !== t),
                currentProject:
                  e.currentProject?.id === t ? null : e.currentProject,
              })));
          },
          deleteProject: async (r, s, i, o) => {
            let l = t().projects.find((e) => e.id === r);
            if (!l) return void o?.("Project not found");
            e((e) => ({
              projects: e.projects.filter((e) => e.id !== r),
              currentProject:
                e.currentProject?.id === r ? null : e.currentProject,
            }));
            try {
              let e = await s();
              if (!e) throw Error("Authentication token not found");
              (await (0, a.deleteProjectAPI)(r, e), n(r), i?.());
            } catch (r) {
              e((e) => ({
                projects: [...e.projects, l].sort((e, t) => {
                  let r = new Date(e.createdAt).getTime();
                  return new Date(t.createdAt).getTime() - r;
                }),
                currentProject: e.currentProject,
              }));
              let t =
                r instanceof Error ? r.message : "Failed to delete project";
              o?.(t);
            }
          },
          clearError: () => e({ error: null }),
          setPendingMessage: (t) => e({ pendingMessage: t }),
          clearPendingMessage: () => e({ pendingMessage: null }),
          setSubmittingMessage: (t) => e({ isSubmittingMessage: t }),
        }),
        { name: "project-store" },
      ),
    );
    e.s(["useProjectStore", 0, i], 477220);
  },
  442431,
  (e) => {
    "use strict";
    var t = e.i(768834),
      r = e.i(579473);
    let n = (0, t.create)()(
      (0, r.devtools)(
        (e, t) => ({
          selectedImageForUse: null,
          setSelectedImageForUse: (t) => e({ selectedImageForUse: t }),
          clearSelectedImage: () => e({ selectedImageForUse: null }),
          generatedImages: [],
          addGeneratedImage: (t) =>
            e((e) => {
              let r = [t, ...e.generatedImages].slice(0, 50),
                n = new Set(e.savedImageKeys);
              return (
                n.add(t.key || t.src || ""),
                { generatedImages: r, savedImageKeys: n }
              );
            }),
          setGeneratedImages: (t) =>
            e({
              generatedImages: t,
              savedImageKeys: new Set(t.map((e) => e.key || e.src || "")),
            }),
          clearGeneratedImages: () =>
            e({ generatedImages: [], savedImageKeys: new Set() }),
          savedImageKeys: new Set(),
          isImageSaved: (e) => t().savedImageKeys.has(e),
          markImageAsSaved: (t) =>
            e((e) => {
              let r = new Set(e.savedImageKeys);
              return (r.add(t), { savedImageKeys: r });
            }),
        }),
        { name: "image-generation-store" },
      ),
    );
    e.s(["useImageGenerationStore", 0, n]);
  },
  89936,
  (e) => {
    "use strict";
    var t = e.i(768834),
      r = e.i(579473);
    let n = (0, t.create)()(
      (0, r.devtools)(
        (e, t) => ({
          emailsByProject: {},
          connectionsByProject: {},
          loadingByProject: {},
          refreshingByProject: {},
          errorsByProject: {},
          setEmailsForProject: (t, r) =>
            e((e) => ({ emailsByProject: { ...e.emailsByProject, [t]: r } })),
          setConnectionForProject: (t, r) =>
            e((e) => ({
              connectionsByProject: { ...e.connectionsByProject, [t]: r },
            })),
          setLoadingForProject: (t, r) =>
            e((e) => ({ loadingByProject: { ...e.loadingByProject, [t]: r } })),
          setRefreshingForProject: (t, r) =>
            e((e) => ({
              refreshingByProject: { ...e.refreshingByProject, [t]: r },
            })),
          setErrorForProject: (t, r) =>
            e((e) => ({ errorsByProject: { ...e.errorsByProject, [t]: r } })),
          updateMessageForProject: (t, r, n) =>
            e((e) => {
              let a = e.emailsByProject[t] || [];
              return {
                emailsByProject: {
                  ...e.emailsByProject,
                  [t]: a.map((e) => (e.id === r ? { ...e, ...n } : e)),
                },
              };
            }),
          deleteMessageForProject: (t, r) =>
            e((e) => {
              let n = e.emailsByProject[t] || [];
              return {
                emailsByProject: {
                  ...e.emailsByProject,
                  [t]: n.filter((e) => e.id !== r),
                },
              };
            }),
          getEmailsForProject: (e) => t().emailsByProject[e] || [],
          getConnectionForProject: (e) => t().connectionsByProject[e] || null,
          clearProjectData: (t) =>
            e((e) => {
              let r = { ...e.emailsByProject },
                n = { ...e.connectionsByProject },
                a = { ...e.loadingByProject },
                s = { ...e.refreshingByProject },
                i = { ...e.errorsByProject };
              return (
                delete r[t],
                delete n[t],
                delete a[t],
                delete s[t],
                delete i[t],
                {
                  emailsByProject: r,
                  connectionsByProject: n,
                  loadingByProject: a,
                  refreshingByProject: s,
                  errorsByProject: i,
                }
              );
            }),
        }),
        { name: "email-store" },
      ),
    );
    e.s(["useEmailStore", 0, n]);
  },
  931556,
  (e) => {
    "use strict";
    var t = e.i(768834),
      r = e.i(579473),
      n = e.i(846696),
      a = e.i(818279),
      s = e.i(726288),
      i = e.i(711519),
      o = e.i(534354),
      l = e.i(355269);
    let c = (0, t.create)()(
      (0, r.devtools)(
        (e, t) => ({
          imageGenerationMessages: [],
          isImageGenerationLoading: !1,
          imageGenerationResponseTimeout: null,
          addImageGenerationMessage: (t) =>
            e((e) => {
              let r = [...e.imageGenerationMessages, t];
              return {
                imageGenerationMessages:
                  r.length > 100 ? r.slice(r.length - 100) : r,
              };
            }),
          updateImageGenerationMessage: (t, r) =>
            e((e) => ({
              imageGenerationMessages: e.imageGenerationMessages.map((e) =>
                e.id === t ? { ...e, ...r } : e,
              ),
            })),
          clearImageGenerationMessages: () =>
            e({ imageGenerationMessages: [] }),
          sendImageGenerationMessage: async (r, c, u) => {
            let {
              addImageGenerationMessage: d,
              updateImageGenerationMessage: p,
              isImageGenerationLoading: m,
              handleStopImageGeneration: f,
            } = t();
            if (m && !r.trim()) return void f();
            if (!r.trim()) return;
            if ((0, l.isPaywallBlocked)(u))
              return void i.useModalStore.getState().openModal("pricing");
            let g = s.sessionStorageUtils.getLimits(),
              h = !g?.plan || "free" === g.plan,
              y = (0, o.checkCreditsForAction)(g, "imageGeneration");
            if (!y.hasEnoughCredits && !h) {
              let e = (0, o.getCreditErrorMessage)(
                "imageGeneration",
                y.creditsNeeded,
                y.creditsAvailable,
              );
              (n.toast.error(e),
                i.useModalStore
                  .getState()
                  .openModal("insufficient-credits", {
                    action: "imageGeneration",
                    actionName: (0, o.getActionName)("imageGeneration"),
                    creditsNeeded: y.creditsNeeded,
                    creditsAvailable: y.creditsAvailable,
                    shortfall: y.shortfall,
                  }));
              return;
            }
            e({ isImageGenerationLoading: !0 });
            let E = {
                id: `user-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`,
                role: "user",
                content: r,
                type: "text",
                timestamp: new Date(),
              },
              _ = `ai-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`,
              b = {
                id: _,
                role: "assistant",
                content: {
                  prompt: r,
                  imageUrl: void 0,
                  isGenerating: !0,
                  generationTime: 1e3,
                },
                type: "image",
                timestamp: new Date(),
                imageCompleted: !1,
              };
            if ((d(E), d(b), c && !h))
              try {
                let t = await c();
                if (t) {
                  let n = await (0, a.generateImageAPI)(r, t);
                  (p(_, {
                    imageCompleted: !0,
                    content: {
                      prompt: r,
                      imageUrl: n.data.url,
                      key: n.data.key,
                      isGenerating: !1,
                      generationTime: 3e3,
                    },
                  }),
                    e({ isImageGenerationLoading: !1 }));
                  return;
                }
              } catch (s) {
                let t = s?.status || s?.response?.statusCode,
                  a = s?.response?.message || s?.response?.error || s?.message;
                (403 === t && a?.includes("available only for")
                  ? (n.toast.error(
                      "Image generation is available on Starter, Pro and Business plans. Upgrade to keep creating stunning visuals!",
                    ),
                    i.useModalStore.getState().openModal("pricing"),
                    p(_, {
                      imageCompleted: !0,
                      content: {
                        prompt: r,
                        imageUrl: void 0,
                        isGenerating: !1,
                        generationTime: 3e3,
                        errorReason: "out-of-credits",
                      },
                    }))
                  : (n.toast.error(
                      a || "Failed to generate image. Please try again.",
                    ),
                    p(_, {
                      imageCompleted: !0,
                      content: {
                        prompt: r,
                        imageUrl: void 0,
                        isGenerating: !1,
                        generationTime: 3e3,
                        errorReason: "generation-failed",
                      },
                    })),
                  e({ isImageGenerationLoading: !1 }));
                return;
              }
            let v = t().imageGenerationMessages.filter(
                (e) => "image" === e.type,
              ).length,
              S = `/preview/demobg${(v % 4) + 1}.webp?id=${_}`,
              P = setTimeout(() => {
                (p(_, {
                  imageCompleted: !0,
                  content: {
                    prompt: r,
                    imageUrl: S,
                    isGenerating: !1,
                    generationTime: 1e3,
                  },
                }),
                  e({ isImageGenerationLoading: !1 }));
              }, 1e3);
            e({ imageGenerationResponseTimeout: P });
          },
          handleImageGenerationAnimationComplete: (r) => {
            let { updateImageGenerationMessage: n } = t();
            (n(r, { animationComplete: !0 }),
              e({ isImageGenerationLoading: !1 }));
          },
          handleStopImageGeneration: () => {
            let {
              imageGenerationResponseTimeout: r,
              imageGenerationMessages: n,
              updateImageGenerationMessage: a,
            } = t();
            r && clearTimeout(r);
            let s = n[n.length - 1];
            (s?.role === "assistant" &&
              "image" === s.type &&
              a(s.id, {
                imageCompleted: !0,
                content: { ...s.content, isGenerating: !1, imageUrl: void 0 },
              }),
              e({
                isImageGenerationLoading: !1,
                imageGenerationResponseTimeout: null,
              }));
          },
        }),
        { name: "chat-store" },
      ),
    );
    e.s(["useChatStore", 0, c]);
  },
  100154,
  (e) => {
    "use strict";
    let t = (0, e.i(768834).create)((e) => ({
      plans: {},
      setPlan: (t) => e((e) => ({ plans: { ...e.plans, [t.project_id]: t } })),
    }));
    e.s([
      "isGenerationPlan",
      0,
      (e) =>
        !!e &&
        "string" == typeof e.project_id &&
        "string" == typeof e.stage &&
        Array.isArray(e.sections),
      "useGenerationPlanStore",
      0,
      t,
    ]);
  },
  425938,
  (e) => {
    "use strict";
    var t = e.i(768834),
      r = e.i(579473);
    let n = (0, t.create)()(
      (0, r.persist)(
        (e) => ({
          active: !1,
          projectId: "",
          prompt: "",
          questions: [],
          presetColors: null,
          threeDProjectId: "",
          threeD: !1,
          onComplete: null,
          start: ({
            projectId: t,
            prompt: r,
            questions: n,
            presetColors: a,
            onComplete: s,
          }) =>
            e({
              active: !0,
              projectId: t,
              prompt: r,
              questions: n,
              presetColors: a ?? null,
              onComplete: s,
            }),
          setOnComplete: (t) => e({ onComplete: t }),
          setThreeD: (t, r) => e({ threeDProjectId: t, threeD: r }),
          clear: () =>
            e({
              active: !1,
              projectId: "",
              prompt: "",
              questions: [],
              presetColors: null,
              onComplete: null,
            }),
        }),
        {
          name: "webild-followup-session",
          partialize: (e) => ({
            active: e.active,
            projectId: e.projectId,
            prompt: e.prompt,
            questions: e.questions,
            presetColors: e.presetColors,
            threeDProjectId: e.threeDProjectId,
            threeD: e.threeD,
          }),
        },
      ),
    );
    e.s(["useFollowupStore", 0, n]);
  },
  962944,
  (e, t, r) => {
    t.exports = {
      name: "next",
      version: "16.2.5",
      description: "The React Framework",
      main: "./dist/server/next.js",
      license: "MIT",
      repository: "vercel/next.js",
      bugs: "https://github.com/vercel/next.js/issues",
      homepage: "https://nextjs.org",
      types: "index.d.ts",
      files: [
        "dist",
        "app.js",
        "app.d.ts",
        "babel.js",
        "babel.d.ts",
        "client.js",
        "client.d.ts",
        "compat",
        "cache.js",
        "cache.d.ts",
        "constants.js",
        "constants.d.ts",
        "document.js",
        "document.d.ts",
        "dynamic.js",
        "dynamic.d.ts",
        "error.js",
        "error.d.ts",
        "future",
        "legacy",
        "script.js",
        "script.d.ts",
        "server.js",
        "server.d.ts",
        "head.js",
        "head.d.ts",
        "image.js",
        "image.d.ts",
        "link.js",
        "link.d.ts",
        "form.js",
        "form.d.ts",
        "router.js",
        "router.d.ts",
        "jest.js",
        "jest.d.ts",
        "og.js",
        "og.d.ts",
        "root-params.js",
        "root-params.d.ts",
        "types.d.ts",
        "types.js",
        "index.d.ts",
        "types/global.d.ts",
        "types/compiled.d.ts",
        "image-types/global.d.ts",
        "navigation-types/navigation.d.ts",
        "navigation-types/compat/navigation.d.ts",
        "font",
        "navigation.js",
        "navigation.d.ts",
        "headers.js",
        "headers.d.ts",
        "navigation-types",
        "web-vitals.js",
        "web-vitals.d.ts",
        "experimental/testing/server.js",
        "experimental/testing/server.d.ts",
        "experimental/testmode/playwright.js",
        "experimental/testmode/playwright.d.ts",
        "experimental/testmode/playwright/msw.js",
        "experimental/testmode/playwright/msw.d.ts",
        "experimental/testmode/proxy.js",
        "experimental/testmode/proxy.d.ts",
      ],
      bin: { next: "./dist/bin/next" },
      scripts: {
        dev: "cross-env NEXT_SERVER_NO_MANGLE=1 taskr",
        build: "taskr release",
        prepublishOnly: "cd ../../ && turbo run build",
        types:
          "tsc --project tsconfig.build.json --declaration --emitDeclarationOnly --stripInternal --declarationDir dist",
        typescript: "tsec --noEmit",
        "ncc-compiled": "taskr ncc",
        storybook: "BROWSER=none storybook dev -p 6006",
        "build-storybook": "storybook build",
        "test-storybook": "test-storybook",
      },
      taskr: {
        requires: [
          "./taskfile-webpack.js",
          "./taskfile-ncc.js",
          "./taskfile-swc.js",
          "./taskfile-watch.js",
        ],
      },
      dependencies: {
        "@next/env": "16.2.5",
        "@swc/helpers": "0.5.15",
        "baseline-browser-mapping": "^2.9.19",
        "caniuse-lite": "^1.0.30001579",
        postcss: "8.4.31",
        "styled-jsx": "5.1.6",
      },
      peerDependencies: {
        "@opentelemetry/api": "^1.1.0",
        "@playwright/test": "^1.51.1",
        "babel-plugin-react-compiler": "*",
        react: "^18.2.0 || 19.0.0-rc-de68d2f4-20241204 || ^19.0.0",
        "react-dom": "^18.2.0 || 19.0.0-rc-de68d2f4-20241204 || ^19.0.0",
        sass: "^1.3.0",
      },
      peerDependenciesMeta: {
        "babel-plugin-react-compiler": { optional: !0 },
        sass: { optional: !0 },
        "@opentelemetry/api": { optional: !0 },
        "@playwright/test": { optional: !0 },
      },
      optionalDependencies: {
        sharp: "^0.34.5",
        "@next/swc-darwin-arm64": "16.2.5",
        "@next/swc-darwin-x64": "16.2.5",
        "@next/swc-linux-arm64-gnu": "16.2.5",
        "@next/swc-linux-arm64-musl": "16.2.5",
        "@next/swc-linux-x64-gnu": "16.2.5",
        "@next/swc-linux-x64-musl": "16.2.5",
        "@next/swc-win32-arm64-msvc": "16.2.5",
        "@next/swc-win32-x64-msvc": "16.2.5",
      },
      devDependencies: {
        "@babel/core": "7.26.10",
        "@babel/eslint-parser": "7.24.6",
        "@babel/generator": "7.27.0",
        "@babel/plugin-syntax-bigint": "7.8.3",
        "@babel/plugin-syntax-dynamic-import": "7.8.3",
        "@babel/plugin-syntax-import-attributes": "7.26.0",
        "@babel/plugin-syntax-jsx": "7.25.9",
        "@babel/plugin-syntax-typescript": "7.25.4",
        "@babel/plugin-transform-class-properties": "7.25.9",
        "@babel/plugin-transform-export-namespace-from": "7.25.9",
        "@babel/plugin-transform-modules-commonjs": "7.26.3",
        "@babel/plugin-transform-numeric-separator": "7.25.9",
        "@babel/plugin-transform-object-rest-spread": "7.25.9",
        "@babel/plugin-transform-runtime": "7.26.10",
        "@babel/preset-env": "7.26.9",
        "@babel/preset-react": "7.26.3",
        "@babel/preset-typescript": "7.27.0",
        "@babel/runtime": "7.27.0",
        "@babel/traverse": "7.27.0",
        "@babel/types": "7.27.0",
        "@base-ui-components/react": "1.0.0-beta.2",
        "@capsizecss/metrics": "3.4.0",
        "@edge-runtime/cookies": "6.0.0",
        "@edge-runtime/ponyfill": "4.0.0",
        "@edge-runtime/primitives": "6.0.0",
        "@hapi/accept": "5.0.2",
        "@jest/transform": "29.5.0",
        "@jest/types": "29.5.0",
        "@modelcontextprotocol/sdk": "1.18.1",
        "@mswjs/interceptors": "0.23.0",
        "@napi-rs/triples": "1.2.0",
        "@next/font": "16.2.5",
        "@next/polyfill-module": "16.2.5",
        "@next/polyfill-nomodule": "16.2.5",
        "@next/react-refresh-utils": "16.2.5",
        "@next/swc": "16.2.5",
        "@opentelemetry/api": "1.6.0",
        "@playwright/test": "1.58.2",
        "@rspack/core": "1.6.7",
        "@storybook/addon-a11y": "8.6.0",
        "@storybook/addon-essentials": "8.6.0",
        "@storybook/addon-interactions": "8.6.0",
        "@storybook/addon-webpack5-compiler-swc": "3.0.0",
        "@storybook/blocks": "8.6.0",
        "@storybook/react": "8.6.0",
        "@storybook/react-webpack5": "8.6.0",
        "@storybook/test": "8.6.0",
        "@storybook/test-runner": "0.21.0",
        "@swc/core": "1.11.24",
        "@swc/types": "0.1.7",
        "@taskr/clear": "1.1.0",
        "@taskr/esnext": "1.1.0",
        "@types/babel__code-frame": "7.0.6",
        "@types/babel__core": "7.20.5",
        "@types/babel__generator": "7.27.0",
        "@types/babel__template": "7.4.4",
        "@types/babel__traverse": "7.20.7",
        "@types/bytes": "3.1.1",
        "@types/ci-info": "2.0.0",
        "@types/compression": "0.0.36",
        "@types/content-disposition": "0.5.4",
        "@types/content-type": "1.1.3",
        "@types/cookie": "0.3.3",
        "@types/cross-spawn": "6.0.0",
        "@types/debug": "4.1.5",
        "@types/express-serve-static-core": "4.17.33",
        "@types/fresh": "0.5.0",
        "@types/glob": "7.1.1",
        "@types/jsonwebtoken": "9.0.0",
        "@types/lodash": "4.14.198",
        "@types/lodash.curry": "4.1.6",
        "@types/path-to-regexp": "1.7.0",
        "@types/picomatch": "2.3.3",
        "@types/platform": "1.3.4",
        "@types/react": "19.0.8",
        "@types/react-dom": "19.0.3",
        "@types/react-is": "18.2.4",
        "@types/semver": "7.3.1",
        "@types/send": "0.14.4",
        "@types/serve-handler": "6.1.4",
        "@types/shell-quote": "1.7.1",
        "@types/text-table": "0.2.1",
        "@types/ua-parser-js": "0.7.36",
        "@types/webpack-sources1": "npm:@types/webpack-sources@0.1.5",
        "@types/ws": "8.2.0",
        "@vercel/ncc": "0.34.0",
        "@vercel/nft": "0.27.1",
        "@vercel/routing-utils": "5.2.0",
        "@vercel/turbopack-ecmascript-runtime": "*",
        acorn: "8.14.0",
        anser: "1.4.9",
        arg: "4.1.0",
        assert: "2.0.0",
        "async-retry": "1.2.3",
        "async-sema": "3.0.0",
        "axe-playwright": "2.0.3",
        "babel-loader": "10.0.0",
        "babel-plugin-react-compiler": "0.0.0-experimental-1371fcb-20260227",
        "babel-plugin-transform-define": "2.0.0",
        "babel-plugin-transform-react-remove-prop-types": "0.4.24",
        "browserify-zlib": "0.2.0",
        browserslist: "4.28.1",
        buffer: "5.6.0",
        busboy: "1.6.0",
        bytes: "3.1.1",
        "ci-info": "watson/ci-info#f43f6a1cefff47fb361c88cf4b943fdbcaafe540",
        "cli-select": "1.1.2",
        "client-only": "0.0.1",
        commander: "12.1.0",
        "comment-json": "3.0.3",
        compression: "1.7.4",
        conf: "5.0.0",
        "constants-browserify": "1.0.0",
        "content-disposition": "0.5.3",
        "content-type": "1.0.4",
        cookie: "0.4.1",
        "cross-env": "6.0.3",
        "cross-spawn": "7.0.3",
        "crypto-browserify": "3.12.0",
        "css-loader": "7.1.2",
        "css.escape": "1.5.1",
        "cssnano-preset-default": "7.0.6",
        "data-uri-to-buffer": "3.0.1",
        debug: "4.1.1",
        devalue: "2.0.1",
        "domain-browser": "4.19.0",
        "edge-runtime": "4.0.1",
        events: "3.3.0",
        "find-up": "4.1.0",
        fresh: "0.5.2",
        glob: "7.1.7",
        "gzip-size": "5.1.1",
        "http-proxy": "1.18.1",
        "http-proxy-agent": "5.0.0",
        "https-browserify": "1.0.0",
        "https-proxy-agent": "5.0.1",
        "icss-utils": "5.1.0",
        "ignore-loader": "0.1.2",
        "image-size": "1.2.1",
        "ipaddr.js": "2.2.0",
        "is-docker": "2.0.0",
        "is-wsl": "2.2.0",
        "jest-worker": "27.5.1",
        json5: "2.2.3",
        jsonwebtoken: "9.0.0",
        "loader-runner": "4.3.0",
        "loader-utils2": "npm:loader-utils@2.0.4",
        "loader-utils3": "npm:loader-utils@3.1.3",
        "lodash.curry": "4.1.1",
        "mini-css-extract-plugin": "2.4.4",
        msw: "2.3.0",
        nanoid: "3.1.32",
        "native-url": "0.3.4",
        "neo-async": "2.6.1",
        "node-html-parser": "5.3.3",
        ora: "4.0.4",
        "os-browserify": "0.3.0",
        "p-limit": "3.1.0",
        "p-queue": "6.6.2",
        "path-browserify": "1.0.1",
        "path-to-regexp": "6.3.0",
        picomatch: "4.0.1",
        "postcss-flexbugs-fixes": "5.0.2",
        "postcss-modules-extract-imports": "3.0.0",
        "postcss-modules-local-by-default": "4.2.0",
        "postcss-modules-scope": "3.0.0",
        "postcss-modules-values": "4.0.0",
        "postcss-preset-env": "7.4.3",
        "postcss-safe-parser": "6.0.0",
        "postcss-scss": "4.0.3",
        "postcss-value-parser": "4.2.0",
        process: "0.11.10",
        punycode: "2.1.1",
        "querystring-es3": "0.2.1",
        "raw-body": "2.4.1",
        "react-refresh": "0.12.0",
        recast: "0.23.11",
        "regenerator-runtime": "0.13.4",
        "safe-stable-stringify": "2.5.0",
        "sass-loader": "16.0.5",
        "schema-utils2": "npm:schema-utils@2.7.1",
        "schema-utils3": "npm:schema-utils@3.0.0",
        semver: "7.3.2",
        send: "0.18.0",
        "serve-handler": "6.1.6",
        "server-only": "0.0.1",
        setimmediate: "1.0.5",
        "shell-quote": "1.7.3",
        "source-map": "0.6.1",
        "source-map-loader": "5.0.0",
        "source-map08": "npm:source-map@0.8.0-beta.0",
        "stacktrace-parser": "0.1.10",
        storybook: "8.6.0",
        "stream-browserify": "3.0.0",
        "stream-http": "3.1.1",
        "strict-event-emitter": "0.5.0",
        "string-hash": "1.1.3",
        string_decoder: "1.3.0",
        "strip-ansi": "6.0.0",
        "style-loader": "4.0.0",
        superstruct: "1.0.3",
        tar: "7.5.11",
        taskr: "1.1.0",
        terser: "5.27.0",
        "terser-webpack-plugin": "5.3.9",
        "text-table": "0.2.0",
        "timers-browserify": "2.0.12",
        "tty-browserify": "0.0.1",
        typescript: "5.9.2",
        "ua-parser-js": "1.0.35",
        unistore: "3.4.1",
        util: "0.12.4",
        "vm-browserify": "1.1.2",
        watchpack: "2.4.0",
        "web-vitals": "4.2.1",
        webpack: "5.98.0",
        "webpack-sources1": "npm:webpack-sources@1.4.3",
        "webpack-sources3": "npm:webpack-sources@3.2.3",
        ws: "8.2.3",
        zod: "3.25.76",
        "zod-validation-error": "3.4.0",
      },
      keywords: [
        "react",
        "framework",
        "nextjs",
        "web",
        "server",
        "node",
        "front-end",
        "backend",
        "cli",
        "vercel",
      ],
      engines: { node: ">=20.9.0" },
    };
  },
  78424,
  922375,
  482524,
  289397,
  (e) => {
    "use strict";
    let t;
    var r,
      n,
      a,
      s,
      i,
      o,
      l,
      c = e.i(441383),
      u = e.i(247167),
      d = e.i(893375),
      p = e.i(28069),
      m = e.i(215331);
    (e.s([], 922375),
      u.default.env.NEXT_PUBLIC_CLERK_JS_VERSION,
      u.default.env.NEXT_PUBLIC_CLERK_JS_URL,
      u.default.env.CLERK_API_VERSION,
      u.default.env.CLERK_SECRET_KEY,
      u.default.env.CLERK_MACHINE_SECRET_KEY,
      u.default.env.CLERK_ENCRYPTION_KEY,
      u.default.env.CLERK_API_URL ||
        ((t = (0, p.parsePublishableKey)(
          "pk_live_Y2xlcmsud2ViaWxkLmlvJA",
        )?.frontendApi),
        t?.startsWith("clerk.") &&
        d.LEGACY_DEV_INSTANCE_SUFFIXES.some((e) => t?.endsWith(e))
          ? d.PROD_API_URL
          : d.LOCAL_ENV_SUFFIXES.some((e) => t?.endsWith(e))
            ? d.LOCAL_API_URL
            : d.STAGING_ENV_SUFFIXES.some((e) => t?.endsWith(e))
              ? d.STAGING_API_URL
              : d.PROD_API_URL),
      u.default.env.NEXT_PUBLIC_CLERK_DOMAIN,
      u.default.env.NEXT_PUBLIC_CLERK_PROXY_URL,
      (0, m.isTruthy)(u.default.env.NEXT_PUBLIC_CLERK_IS_SATELLITE),
      (0, m.isTruthy)(u.default.env.NEXT_PUBLIC_CLERK_TELEMETRY_DISABLED),
      (0, m.isTruthy)(u.default.env.NEXT_PUBLIC_CLERK_TELEMETRY_DEBUG));
    let f =
      (0, m.isTruthy)(u.default.env.NEXT_PUBLIC_CLERK_KEYLESS_DISABLED) || !1;
    e.s(
      [
        "KEYLESS_DISABLED",
        0,
        f,
        "SDK_METADATA",
        0,
        { name: "@clerk/nextjs", version: "6.39.3", environment: "production" },
      ],
      482524,
    );
    var g = e.i(962944);
    let h =
      (null !=
        (s =
          null == (a = null == (n = g.default) ? void 0 : n.version)
            ? void 0
            : a.startsWith("13.")) &&
        s) ||
      (null !=
        (l =
          null == (o = null == (i = g.default) ? void 0 : i.version)
            ? void 0
            : o.startsWith("14.0")) &&
        l);
    ((null == (r = g.default) ? void 0 : r.version) &&
      isNaN(parseInt(g.default.version.split(".")[0], 10)),
      e.s(["isNextWithUnstableServerActions", 0, h], 289397));
    let y = !h && (0, c.isDevelopmentEnvironment)() && !f;
    e.s(["canUseKeyless", 0, y], 78424);
  },
  451861,
  (e) => {
    "use strict";
    var t = e.i(95187);
    let r = (0, t.createServerReference)(
      "00d3ab623ba3bf9e1fc2ef05f3fb1a0255d999de7a",
      t.callServer,
      void 0,
      t.findSourceMapURL,
      "detectKeylessEnvDriftAction",
    );
    e.s(["detectKeylessEnvDriftAction", 0, r]);
  },
  622528,
  (e) => {
    "use strict";
    var t = e.i(474041);
    e.s(["usePagesRouter", 0, () => ({ pagesRouter: (0, t.useRouter)() })]);
  },
  189807,
  (e) => {
    "use strict";
    e.i(192448);
    var t = e.i(733917),
      r = e.i(271645),
      n = e.i(797651),
      a = e.i(441383),
      s = e.i(827085),
      i = e.i(622528);
    function o(t, l, c = !0) {
      let u = (() => {
          let t = r.default.useRef(),
            { pagesRouter: n } = (0, i.usePagesRouter)();
          if (n)
            if (t.current) return t.current;
            else
              return (
                (t.current = n.pathname.replace(/\/\[\[\.\.\..*/, "")),
                t.current
              );
          let a = e.r(618566).usePathname,
            s = e.r(618566).useParams,
            o = (a() || "").split("/").filter(Boolean),
            l = Object.values(s() || {})
              .filter((e) => Array.isArray(e))
              .flat(1 / 0);
          return (
            t.current ||
              (t.current = `/${o.slice(0, o.length - l.length).join("/")}`),
            t.current
          );
        })(),
        d = (0, n.useRoutingProps)(t, l, { path: u });
      return (
        ((e, t, n, o = !0) => {
          let l = r.default.useRef(0),
            { pagesRouter: c } = (0, i.usePagesRouter)(),
            { session: u, isLoaded: d } = (0, s.useSession)();
          (0, a.isProductionEnvironment)() ||
            r.default.useEffect(() => {
              if (!d || (n && "path" !== n) || (o && !u)) return;
              let r = new AbortController(),
                a = () => {
                  let r = c
                    ? `${t}/[[...index]].tsx`
                    : `${t}/[[...rest]]/page.tsx`;
                  throw Error(`
Clerk: The <${e}/> component is not configured correctly. The most likely reasons for this error are:

1. The "${t}" route is not a catch-all route.
It is recommended to convert this route to a catch-all route, eg: "${r}". Alternatively, you can update the <${e}/> component to use hash-based routing by setting the "routing" prop to "hash".

2. The <${e}/> component is mounted in a catch-all route, but all routes under "${t}" are protected by the middleware.
To resolve this, ensure that the middleware does not protect the catch-all route or any of its children. If you are using the "createRouteMatcher" helper, consider adding "(.*)" to the end of the route pattern, eg: "${t}(.*)". For more information, see: https://clerk.com/docs/reference/nextjs/clerk-middleware#create-route-matcher
`);
                };
              return (
                c
                  ? c.pathname.match(/\[\[\.\.\..+]]/) || a()
                  : (async () => {
                      let t;
                      if ((l.current++, !(l.current > 1))) {
                        try {
                          let n = `${window.location.origin}${window.location.pathname}/${e}_clerk_catchall_check_${Date.now()}`;
                          t = await fetch(n, { signal: r.signal });
                        } catch {}
                        (null == t ? void 0 : t.status) === 404 && a();
                      }
                    })(),
                () => {
                  l.current > 1 && r.abort();
                }
              );
            }, [d]);
        })(t, u, d.routing, c),
        d
      );
    }
    let l = Object.assign(
        (e) =>
          r.default.createElement(t.UserProfile, { ...o("UserProfile", e) }),
        { ...t.UserProfile },
      ),
      c = Object.assign(
        (e) =>
          r.default.createElement(t.OrganizationProfile, {
            ...o("OrganizationProfile", e),
          }),
        { ...t.OrganizationProfile },
      );
    e.s(
      [
        "OrganizationProfile",
        0,
        c,
        "SignIn",
        0,
        (e) => r.default.createElement(t.SignIn, { ...o("SignIn", e, !1) }),
        "SignUp",
        0,
        (e) => r.default.createElement(t.SignUp, { ...o("SignUp", e, !1) }),
        "UserProfile",
        0,
        l,
      ],
      189807,
    );
  },
  808341,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      cancelIdleCallback: function () {
        return i;
      },
      requestIdleCallback: function () {
        return s;
      },
    };
    for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
    let s =
        ("u" > typeof self &&
          self.requestIdleCallback &&
          self.requestIdleCallback.bind(window)) ||
        function (e) {
          let t = Date.now();
          return self.setTimeout(function () {
            e({
              didTimeout: !1,
              timeRemaining: function () {
                return Math.max(0, 50 - (Date.now() - t));
              },
            });
          }, 1);
        },
      i =
        ("u" > typeof self &&
          self.cancelIdleCallback &&
          self.cancelIdleCallback.bind(window)) ||
        function (e) {
          return clearTimeout(e);
        };
    ("function" == typeof r.default ||
      ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  519083,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      ESCAPE_REGEX: function () {
        return i;
      },
      htmlEscapeAttributeString: function () {
        return u;
      },
      htmlEscapeJsonString: function () {
        return c;
      },
    };
    for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
    let s = {
        "&": "\\u0026",
        ">": "\\u003e",
        "<": "\\u003c",
        "\u2028": "\\u2028",
        "\u2029": "\\u2029",
      },
      i = /[&><\u2028\u2029]/g,
      o = {
        "&": "&amp;",
        '"': "&quot;",
        "'": "&#39;",
        "<": "&lt;",
        ">": "&gt;",
      },
      l = /[&"'<>]/g;
    function c(e) {
      return e.replace(i, (e) => s[e]);
    }
    function u(e) {
      return e.replace(l, (e) => o[e]);
    }
  },
  479520,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      default: function () {
        return b;
      },
      handleClientScriptLoad: function () {
        return y;
      },
      initScriptLoader: function () {
        return E;
      },
    };
    for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
    let s = e.r(555682),
      i = e.r(190809),
      o = e.r(843476),
      l = s._(e.r(174080)),
      c = i._(e.r(271645)),
      u = e.r(742732),
      d = e.r(922737),
      p = e.r(808341),
      m = e.r(519083),
      f = new Map(),
      g = new Set(),
      h = (e) => {
        let {
            src: t,
            id: r,
            onLoad: n = () => {},
            onReady: a = null,
            dangerouslySetInnerHTML: s,
            children: i = "",
            strategy: o = "afterInteractive",
            onError: c,
            stylesheets: u,
          } = e,
          p = r || t;
        if (p && g.has(p)) return;
        if (f.has(t)) {
          (g.add(p), f.get(t).then(n, c));
          return;
        }
        let m = () => {
            (a && a(), g.add(p));
          },
          h = document.createElement("script"),
          y = new Promise((e, t) => {
            (h.addEventListener("load", function (t) {
              (e(), n && n.call(this, t), m());
            }),
              h.addEventListener("error", function (e) {
                t(e);
              }));
          }).catch(function (e) {
            c && c(e);
          });
        (s
          ? ((h.innerHTML = s.__html || ""), m())
          : i
            ? ((h.textContent =
                "string" == typeof i ? i : Array.isArray(i) ? i.join("") : ""),
              m())
            : t && ((h.src = t), f.set(t, y)),
          (0, d.setAttributesFromProps)(h, e),
          "worker" === o && h.setAttribute("type", "text/partytown"),
          h.setAttribute("data-nscript", o),
          u &&
            ((e) => {
              if (l.default.preinit)
                return e.forEach((e) => {
                  l.default.preinit(e, { as: "style" });
                });
              if ("u" > typeof window) {
                let t = document.head;
                e.forEach((e) => {
                  let r = document.createElement("link");
                  ((r.type = "text/css"),
                    (r.rel = "stylesheet"),
                    (r.href = e),
                    t.appendChild(r));
                });
              }
            })(u),
          document.body.appendChild(h));
      };
    function y(e) {
      let { strategy: t = "afterInteractive" } = e;
      "lazyOnload" === t
        ? window.addEventListener("load", () => {
            (0, p.requestIdleCallback)(() => h(e));
          })
        : h(e);
    }
    function E(e) {
      (e.forEach(y),
        [
          ...document.querySelectorAll('[data-nscript="beforeInteractive"]'),
          ...document.querySelectorAll('[data-nscript="beforePageRender"]'),
        ].forEach((e) => {
          let t = e.id || e.getAttribute("src");
          g.add(t);
        }));
    }
    function _(e) {
      let {
          id: t,
          src: r = "",
          onLoad: n = () => {},
          onReady: a = null,
          strategy: s = "afterInteractive",
          onError: i,
          stylesheets: d,
          ...f
        } = e,
        {
          updateScripts: y,
          scripts: E,
          getIsSsr: _,
          appDir: b,
          nonce: v,
        } = (0, c.useContext)(u.HeadManagerContext);
      v = f.nonce || v;
      let S = (0, c.useRef)(!1);
      (0, c.useEffect)(() => {
        let e = t || r;
        S.current || (a && e && g.has(e) && a(), (S.current = !0));
      }, [a, t, r]);
      let P = (0, c.useRef)(!1);
      if (
        ((0, c.useEffect)(() => {
          if (!P.current) {
            if ("afterInteractive" === s) h(e);
            else
              "lazyOnload" === s &&
                ("complete" === document.readyState
                  ? (0, p.requestIdleCallback)(() => h(e))
                  : window.addEventListener("load", () => {
                      (0, p.requestIdleCallback)(() => h(e));
                    }));
            P.current = !0;
          }
        }, [e, s]),
        ("beforeInteractive" === s || "worker" === s) &&
          (y
            ? ((E[s] = (E[s] || []).concat([
                {
                  id: t,
                  src: r,
                  onLoad: n,
                  onReady: a,
                  onError: i,
                  ...f,
                  nonce: v,
                },
              ])),
              y(E))
            : _ && _()
              ? g.add(t || r)
              : _ && !_() && h({ ...e, nonce: v })),
        b)
      ) {
        if (
          (d &&
            d.forEach((e) => {
              l.default.preinit(e, { as: "style" });
            }),
          "beforeInteractive" === s)
        )
          if (!r)
            return (
              f.dangerouslySetInnerHTML &&
                ((f.children = f.dangerouslySetInnerHTML.__html),
                delete f.dangerouslySetInnerHTML),
              (0, o.jsx)("script", {
                nonce: v,
                dangerouslySetInnerHTML: {
                  __html: `(self.__next_s=self.__next_s||[]).push(${(0, m.htmlEscapeJsonString)(JSON.stringify([0, { ...f, id: t }]))})`,
                },
              })
            );
          else
            return (
              l.default.preload(
                r,
                f.integrity
                  ? {
                      as: "script",
                      integrity: f.integrity,
                      nonce: v,
                      crossOrigin: f.crossOrigin,
                    }
                  : { as: "script", nonce: v, crossOrigin: f.crossOrigin },
              ),
              (0, o.jsx)("script", {
                nonce: v,
                dangerouslySetInnerHTML: {
                  __html: `(self.__next_s=self.__next_s||[]).push(${(0, m.htmlEscapeJsonString)(JSON.stringify([r, { ...f, id: t }]))})`,
                },
              })
            );
        "afterInteractive" === s &&
          r &&
          l.default.preload(
            r,
            f.integrity
              ? {
                  as: "script",
                  integrity: f.integrity,
                  nonce: v,
                  crossOrigin: f.crossOrigin,
                }
              : { as: "script", nonce: v, crossOrigin: f.crossOrigin },
          );
      }
      return null;
    }
    Object.defineProperty(_, "__nextScript", { value: !0 });
    let b = _;
    ("function" == typeof r.default ||
      ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  3303,
  (e, t, r) => {
    t.exports = e.r(479520);
  },
  441895,
  900869,
  917e3,
  650731,
  287106,
  612288,
  264936,
  (e) => {
    "use strict";
    var t = e.i(192448),
      r = e.i(375369);
    let n = new Set();
    var a = e.i(770703),
      s = e.i(618566),
      i = e.i(962944),
      o = e.i(271645);
    let l =
      "u" > typeof window ? o.default.useLayoutEffect : o.default.useEffect;
    e.s(["useSafeLayoutEffect", 0, l], 900869);
    let c = o.default.createContext(void 0);
    c.displayName = "ClerkNextOptionsCtx";
    let u = () => {
        let e = o.default.useContext(c);
        return null == e ? void 0 : e.value;
      },
      d = (e) => {
        let { children: t, options: r } = e;
        return o.default.createElement(c.Provider, { value: { value: r } }, t);
      };
    e.s(["ClerkNextOptionsProvider", 0, d, "useClerkNextOptions", 0, u], 917e3);
    var p = e.i(827085);
    e.i(797651);
    var m = e.i(5045),
      f = e.i(3303);
    function g(e) {
      let {
          publishableKey: t,
          clerkJSUrl: r,
          clerkJSVersion: n,
          clerkJSVariant: a,
          nonce: s,
        } = u(),
        { domain: i, proxyUrl: l } = (0, p.useClerk)();
      if (!t) return null;
      let c = {
          domain: i,
          proxyUrl: l,
          publishableKey: t,
          clerkJSUrl: r,
          clerkJSVersion: n,
          clerkJSVariant: a,
          nonce: s,
        },
        d = (0, m.clerkJsScriptUrl)(c),
        g = "app" === e.router ? "script" : f.default;
      return o.default.createElement(g, {
        src: d,
        "data-clerk-js-script": !0,
        async: !0,
        defer: "pages" !== e.router && void 0,
        crossOrigin: "anonymous",
        strategy: "pages" === e.router ? "beforeInteractive" : void 0,
        ...(0, m.buildClerkJsScriptAttributes)(c),
      });
    }
    e.s(["ClerkJSScript", 0, g], 650731);
    var h = e.i(78424),
      y = e.i(247167);
    e.i(922375);
    var E = e.i(215331),
      _ = e.i(482524);
    let b = (e) => {
      var t;
      return {
        ...e,
        publishableKey: e.publishableKey || "pk_live_Y2xlcmsud2ViaWxkLmlvJA",
        clerkJSUrl: e.clerkJSUrl || y.default.env.NEXT_PUBLIC_CLERK_JS_URL,
        clerkJSVersion:
          e.clerkJSVersion || y.default.env.NEXT_PUBLIC_CLERK_JS_VERSION,
        proxyUrl: e.proxyUrl || y.default.env.NEXT_PUBLIC_CLERK_PROXY_URL || "",
        domain: e.domain || y.default.env.NEXT_PUBLIC_CLERK_DOMAIN || "",
        isSatellite:
          e.isSatellite ||
          (0, E.isTruthy)(y.default.env.NEXT_PUBLIC_CLERK_IS_SATELLITE),
        signInUrl: e.signInUrl || "/sign-in",
        signUpUrl: e.signUpUrl || "/sign-up",
        signInForceRedirectUrl:
          e.signInForceRedirectUrl ||
          y.default.env.NEXT_PUBLIC_CLERK_SIGN_IN_FORCE_REDIRECT_URL ||
          "",
        signUpForceRedirectUrl:
          e.signUpForceRedirectUrl ||
          y.default.env.NEXT_PUBLIC_CLERK_SIGN_UP_FORCE_REDIRECT_URL ||
          "",
        signInFallbackRedirectUrl:
          e.signInFallbackRedirectUrl ||
          y.default.env.NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL ||
          "",
        signUpFallbackRedirectUrl:
          e.signUpFallbackRedirectUrl ||
          y.default.env.NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL ||
          "",
        afterSignInUrl:
          e.afterSignInUrl ||
          y.default.env.NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL ||
          "",
        afterSignUpUrl:
          e.afterSignUpUrl ||
          y.default.env.NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL ||
          "",
        newSubscriptionRedirectUrl:
          e.newSubscriptionRedirectUrl ||
          y.default.env.NEXT_PUBLIC_CLERK_CHECKOUT_CONTINUE_URL ||
          "",
        telemetry:
          null != (t = e.telemetry)
            ? t
            : {
                disabled: (0, E.isTruthy)(
                  y.default.env.NEXT_PUBLIC_CLERK_TELEMETRY_DISABLED,
                ),
                debug: (0, E.isTruthy)(
                  y.default.env.NEXT_PUBLIC_CLERK_TELEMETRY_DEBUG,
                ),
              },
        sdkMetadata: _.SDK_METADATA,
      };
    };
    (e.s(["mergeNextClerkPropsWithEnv", 0, b], 287106), e.i(875372));
    var v = e.i(624440),
      S = e.i(622528);
    let P = () => {
      var e, t;
      let r = (0, p.useClerk)(),
        { pagesRouter: n } = (0, S.usePagesRouter)();
      return (
        null == (t = r.telemetry) ||
          t.record(
            (0, v.eventFrameworkMetadata)({
              router: n ? "pages" : "app",
              ...((
                null == (e = null == globalThis ? void 0 : globalThis.next)
                  ? void 0
                  : e.version
              )
                ? { nextjsVersion: globalThis.next.version }
                : {}),
            }),
          ),
        null
      );
    };
    e.s(["RouterTelemetry", 0, P], 612288);
    var w = e.i(289397),
      I = e.i(451861),
      j = e.i(95187);
    let C = (0, j.createServerReference)(
      "00a9bfb1c4fcdddc5a3937f3adbfc94a575c204387",
      j.callServer,
      void 0,
      j.findSourceMapURL,
      "invalidateCacheAction",
    );
    function T(e) {
      return e;
    }
    e.s(["removeBasePath", 0, T], 264936);
    let R = (e) => {
        var t;
        return (
          null != window.__clerk_internal_navigations ||
            (window.__clerk_internal_navigations = {}),
          null != (t = window.__clerk_internal_navigations)[e] || (t[e] = {}),
          window.__clerk_internal_navigations[e]
        );
      },
      A = (e) => {
        let { windowNav: t, routerNav: r, name: n } = e,
          a = (0, s.usePathname)(),
          [i, l] = (0, o.useTransition)();
        t &&
          (R(n).fun = (e, a) =>
            new Promise((s) => {
              var i, o;
              (null != (i = R(n)).promisesBuffer || (i.promisesBuffer = []),
                null == (o = R(n).promisesBuffer) || o.push(s),
                l(() => {
                  var n, s, i;
                  (null == (n = null == a ? void 0 : a.__internal_metadata)
                    ? void 0
                    : n.navigationType) === "internal"
                    ? t(
                        (null !=
                        (i = null == (s = window.next) ? void 0 : s.version)
                          ? i
                          : "") < "14.1.0"
                          ? history.state
                          : null,
                        "",
                        e,
                      )
                    : r(T(e));
                }));
            }));
        let c = () => {
          var e;
          (null == (e = R(n).promisesBuffer) || e.forEach((e) => e()),
            (R(n).promisesBuffer = []));
        };
        return (
          (0, o.useEffect)(() => (c(), c), []),
          (0, o.useEffect)(() => {
            i || c();
          }, [a, i]),
          (0, o.useCallback)((e, t) => R(n).fun(e, t), [])
        );
      },
      L = (0, a.default)(() =>
        e.A(98943).then((e) => e.KeylessCreatorOrReader),
      ),
      N = (e) => {
        let a, c;
        if (w.isNextWithUnstableServerActions) {
          var p, m;
          let e = `Clerk:
Your current Next.js version (${i.default.version}) will be deprecated in the next major release of "@clerk/nextjs". Please upgrade to next@14.1.0 or later.`;
          (0, r.inBrowser)()
            ? ((p = e), n.has(p) || (n.add(p), console.warn(p)))
            : ((m = `
\x1b[43m----------
${e}
----------\x1b[0m
`),
              n.has(m) || (console.log(m), n.add(m)));
        }
        let {
            __unstable_invokeMiddlewareOnAuthStateChange: f = !0,
            children: y,
          } = e,
          E = (0, s.useRouter)(),
          _ =
            ((a = (0, s.useRouter)()),
            A({
              windowNav:
                "u" > typeof window
                  ? window.history.pushState.bind(window.history)
                  : void 0,
              routerNav: a.push.bind(a),
              name: "push",
            })),
          v =
            ((c = (0, s.useRouter)()),
            A({
              windowNav:
                "u" > typeof window
                  ? window.history.replaceState.bind(window.history)
                  : void 0,
              routerNav: c.replace.bind(c),
              name: "replace",
            })),
          [S, j] = (0, o.useTransition)();
        if (
          (l(() => {
            h.canUseKeyless && (0, I.detectKeylessEnvDriftAction)();
          }, []),
          u())
        )
          return e.children;
        ((0, o.useEffect)(() => {
          var e;
          S ||
            null == (e = window.__clerk_internal_invalidateCachePromise) ||
            e.call(window);
        }, [S]),
          l(() => {
            ((window.__unstable__onBeforeSetActive = (e) =>
              new Promise((t) => {
                var r;
                window.__clerk_internal_invalidateCachePromise = t;
                let n =
                  (null == (r = null == window ? void 0 : window.next)
                    ? void 0
                    : r.version) || "";
                n.startsWith("13")
                  ? j(() => {
                      E.refresh();
                    })
                  : (n.startsWith("15") || n.startsWith("16")) &&
                      "sign-out" === e
                    ? t()
                    : C().then(() => t());
              })),
              (window.__unstable__onAfterSetActive = () => {
                if (f) return E.refresh();
              }));
          }, []));
        let T = b({ ...e, routerPush: _, routerReplace: v });
        return o.default.createElement(
          d,
          { options: T },
          o.default.createElement(
            t.ClerkProvider,
            { ...T },
            o.default.createElement(P, null),
            o.default.createElement(g, { router: "app" }),
            y,
          ),
        );
      };
    e.s(
      [
        "ClientClerkProvider",
        0,
        (e) => {
          let { children: t, disableKeyless: r = !1, ...n } = e;
          return b(n).publishableKey || !h.canUseKeyless || r
            ? o.default.createElement(N, { ...n }, t)
            : o.default.createElement(
                L,
                null,
                o.default.createElement(N, { ...n }, t),
              );
        },
      ],
      441895,
    );
  },
  96211,
  (e) => {
    "use strict";
    var t = e.i(618566),
      r = e.i(271645),
      n = e.i(78424);
    e.s([
      "KeylessCookieSync",
      0,
      function (a) {
        var s;
        let i =
          (null == (s = (0, t.useSelectedLayoutSegments)()[0])
            ? void 0
            : s.startsWith("/_not-found")) || !1;
        return (
          (0, r.useEffect)(() => {
            n.canUseKeyless &&
              !i &&
              e
                .A(194773)
                .then((e) =>
                  e.syncKeylessConfigAction({
                    ...a,
                    returnUrl: window.location.href,
                  }),
                );
          }, [i]),
          a.children
        );
      },
    ]);
  },
  927534,
  (e) => {
    "use strict";
    e.i(192448);
    var t = e.i(265829);
    (e.i(797651),
      e.s([], 473483),
      e.i(473483),
      e.s(
        [
          "AuthenticateWithRedirectCallback",
          () => t.AuthenticateWithRedirectCallback,
          "ClerkDegraded",
          () => t.ClerkDegraded,
          "ClerkFailed",
          () => t.ClerkFailed,
          "ClerkLoaded",
          () => t.ClerkLoaded,
          "ClerkLoading",
          () => t.ClerkLoading,
          "MultisessionAppSupport",
          () => t.MultisessionAppSupport,
          "Protect",
          () => t.Protect,
          "RedirectToCreateOrganization",
          () => t.RedirectToCreateOrganization,
          "RedirectToOrganizationProfile",
          () => t.RedirectToOrganizationProfile,
          "RedirectToSignIn",
          () => t.RedirectToSignIn,
          "RedirectToSignUp",
          () => t.RedirectToSignUp,
          "RedirectToTasks",
          () => t.RedirectToTasks,
          "RedirectToUserProfile",
          () => t.RedirectToUserProfile,
          "SignedIn",
          () => t.SignedIn,
          "SignedOut",
          () => t.SignedOut,
        ],
        927534,
      ));
  },
  558072,
  (e) => {
    "use strict";
    var t = e.i(189807),
      r = e.i(733917),
      n = e.i(192448);
    e.s([
      "APIKeys",
      () => r.APIKeys,
      "CreateOrganization",
      () => r.CreateOrganization,
      "GoogleOneTap",
      () => r.GoogleOneTap,
      "OrganizationList",
      () => r.OrganizationList,
      "OrganizationProfile",
      () => t.OrganizationProfile,
      "OrganizationSwitcher",
      () => r.OrganizationSwitcher,
      "PricingTable",
      () => r.PricingTable,
      "SignIn",
      () => t.SignIn,
      "SignInButton",
      () => n.SignInButton,
      "SignInWithMetamaskButton",
      () => n.SignInWithMetamaskButton,
      "SignOutButton",
      () => n.SignOutButton,
      "SignUp",
      () => t.SignUp,
      "SignUpButton",
      () => n.SignUpButton,
      "TaskChooseOrganization",
      () => r.TaskChooseOrganization,
      "TaskResetPassword",
      () => r.TaskResetPassword,
      "TaskSetupMFA",
      () => r.TaskSetupMFA,
      "UserAvatar",
      () => r.UserAvatar,
      "UserButton",
      () => r.UserButton,
      "UserProfile",
      () => t.UserProfile,
      "Waitlist",
      () => r.Waitlist,
    ]);
  },
  496136,
  (e) => {
    "use strict";
    e.i(192448);
    var t = e.i(827085),
      r = e.i(965389);
    e.i(780240);
    var n = e.i(713039),
      a = e.i(840578);
    (e.s([], 393819),
      e.i(393819),
      e.s(
        [
          "EmailLinkErrorCode",
          () => n.EmailLinkErrorCode,
          "EmailLinkErrorCodeStatus",
          () => n.EmailLinkErrorCodeStatus,
          "isClerkAPIResponseError",
          () => n.isClerkAPIResponseError,
          "isClerkRuntimeError",
          () => n.isClerkRuntimeError,
          "isEmailLinkError",
          () => n.isEmailLinkError,
          "isKnownError",
          () => n.isKnownError,
          "isMetamaskError",
          () => n.isMetamaskError,
          "isReverificationCancelledError",
          () => n.isReverificationCancelledError,
          "useAuth",
          () => a.usePromisifiedAuth,
          "useClerk",
          () => t.useClerk,
          "useEmailLink",
          () => r.useEmailLink,
          "useOrganization",
          () => t.useOrganization,
          "useOrganizationCreationDefaults",
          () => t.useOrganizationCreationDefaults,
          "useOrganizationList",
          () => t.useOrganizationList,
          "useReverification",
          () => t.useReverification,
          "useSession",
          () => t.useSession,
          "useSessionList",
          () => t.useSessionList,
          "useSignIn",
          () => r.useSignIn,
          "useSignUp",
          () => r.useSignUp,
          "useUser",
          () => t.useUser,
        ],
        496136,
      ));
  },
  461316,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      (r.default = function ({
        html: e,
        height: t = null,
        width: r = null,
        children: s,
        dataNtpc: i = "",
      }) {
        return (
          (0, a.useEffect)(() => {
            i &&
              performance.mark("mark_feature_usage", {
                detail: { feature: `next-third-parties-${i}` },
              });
          }, [i]),
          (0, n.jsxs)(n.Fragment, {
            children: [
              s,
              e
                ? (0, n.jsx)("div", {
                    style: {
                      height: null != t ? `${t}px` : "auto",
                      width: null != r ? `${r}px` : "auto",
                    },
                    "data-ntpc": i,
                    dangerouslySetInnerHTML: { __html: e },
                  })
                : null,
            ],
          })
        );
      }));
    let n = e.r(843476),
      a = e.r(271645);
  },
  19598,
  (e, t, r) => {
    "use strict";
    var n =
      (e.e && e.e.__importDefault) ||
      function (e) {
        return e && e.__esModule ? e : { default: e };
      };
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      (r.sendGTMEvent = void 0),
      (r.GoogleTagManager = function (e) {
        let {
          gtmId: t,
          gtmScriptUrl: r,
          dataLayerName: n = "dataLayer",
          auth: l,
          preview: c,
          dataLayer: u,
          nonce: d,
        } = e;
        o = n;
        let p = new URL(r || "https://www.googletagmanager.com/gtm.js");
        return (
          t && p.searchParams.set("id", t),
          "dataLayer" !== n && p.searchParams.set("l", n),
          l && p.searchParams.set("gtm_auth", l),
          c &&
            (p.searchParams.set("gtm_preview", c),
            p.searchParams.set("gtm_cookies_win", "x")),
          (0, s.useEffect)(() => {
            performance.mark("mark_feature_usage", {
              detail: { feature: "next-third-parties-gtm" },
            });
          }, []),
          (0, a.jsxs)(a.Fragment, {
            children: [
              (0, a.jsx)(i.default, {
                id: "_next-gtm-init",
                dangerouslySetInnerHTML: {
                  __html: `
      (function(w,l){
        w[l]=w[l]||[];
        w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
        ${u ? `w[l].push(${JSON.stringify(u)})` : ""}
      })(window,'${n}');`,
                },
                nonce: d,
              }),
              (0, a.jsx)(i.default, {
                id: "_next-gtm",
                "data-ntpc": "GTM",
                src: p.href,
                nonce: d,
              }),
            ],
          })
        );
      }));
    let a = e.r(843476),
      s = e.r(271645),
      i = n(e.r(3303)),
      o = "dataLayer";
    r.sendGTMEvent = (e, t) => {
      let r = t || o;
      ((window[r] = window[r] || []), window[r].push(e));
    };
  },
  654576,
  (e, t, r) => {
    "use strict";
    let n;
    var a =
      (e.e && e.e.__importDefault) ||
      function (e) {
        return e && e.__esModule ? e : { default: e };
      };
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      (r.GoogleAnalytics = function (e) {
        let {
          gaId: t,
          debugMode: r,
          dataLayerName: a = "dataLayer",
          nonce: l,
        } = e;
        return (
          void 0 === n && (n = a),
          (0, i.useEffect)(() => {
            performance.mark("mark_feature_usage", {
              detail: { feature: "next-third-parties-ga" },
            });
          }, []),
          (0, s.jsxs)(s.Fragment, {
            children: [
              (0, s.jsx)(o.default, {
                id: "_next-ga-init",
                dangerouslySetInnerHTML: {
                  __html: `
          window['${a}'] = window['${a}'] || [];
          function gtag(){window['${a}'].push(arguments);}
          gtag('js', new Date());

          gtag('config', '${t}' ${r ? ",{ 'debug_mode': true }" : ""});`,
                },
                nonce: l,
              }),
              (0, s.jsx)(o.default, {
                id: "_next-ga",
                src: `https://www.googletagmanager.com/gtag/js?id=${t}`,
                nonce: l,
              }),
            ],
          })
        );
      }),
      (r.sendGAEvent = function () {
        void 0 === n
          ? console.warn("@next/third-parties: GA has not been initialized")
          : window[n]
            ? window[n].push(arguments)
            : console.warn(
                `@next/third-parties: GA dataLayer ${n} does not exist`,
              );
      }));
    let s = e.r(843476),
      i = e.r(271645),
      o = a(e.r(3303));
  },
  965661,
  (e) => {
    "use strict";
    var t = e.i(843476),
      r = e.i(500932),
      n = e.i(770703),
      a = e.i(486098);
    let s = (0, n.default)(() => e.A(559203), {
        loadableGenerated: { modules: [102372] },
        ssr: !1,
      }),
      i = (0, n.default)(() => e.A(210991), {
        loadableGenerated: { modules: [290419] },
        ssr: !1,
      }),
      o = (0, n.default)(() => e.A(726038), {
        loadableGenerated: { modules: [804947] },
        ssr: !1,
      }),
      l = (0, n.default)(() => e.A(879063), {
        loadableGenerated: { modules: [382175] },
        ssr: !1,
      }),
      c = (0, n.default)(() => e.A(273905), {
        loadableGenerated: { modules: [276175] },
        ssr: !1,
      }),
      u = (0, n.default)(() => e.A(67504), {
        loadableGenerated: { modules: [424989] },
        ssr: !1,
      }),
      d = (0, n.default)(() => e.A(982334), {
        loadableGenerated: { modules: [646484] },
        ssr: !1,
      }),
      p = (0, n.default)(() => e.A(953553), {
        loadableGenerated: { modules: [51868] },
        ssr: !1,
      }),
      m = (0, n.default)(() => e.A(220666), {
        loadableGenerated: { modules: [736922] },
        ssr: !1,
      }),
      f = (0, n.default)(() => e.A(678691), {
        loadableGenerated: { modules: [692100] },
        ssr: !1,
      }),
      g = (0, n.default)(() => e.A(561629), {
        loadableGenerated: { modules: [774876] },
        ssr: !1,
      });
    function h(e) {
      return e.isSettingsModalOpen;
    }
    function y(e) {
      return e.setSettingsModalOpen;
    }
    function E(e) {
      return e.settingsModalTab;
    }
    e.s([
      "default",
      0,
      () => {
        let e,
          n,
          _,
          b,
          v,
          S,
          P,
          w,
          I,
          j,
          C,
          T,
          R = (0, r.c)(16),
          A = (0, a.useUIStore)(h),
          L = (0, a.useUIStore)(y),
          N = (0, a.useUIStore)(E);
        (R[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsx)(s, {})),
            (n = (0, t.jsx)(i, {})),
            (_ = (0, t.jsx)(o, {})),
            (b = (0, t.jsx)(l, {})),
            (v = (0, t.jsx)(c, {})),
            (S = (0, t.jsx)(u, {})),
            (P = (0, t.jsx)(d, {})),
            (w = (0, t.jsx)(p, {})),
            (I = (0, t.jsx)(m, {})),
            (j = (0, t.jsx)(f, {})),
            (R[0] = e),
            (R[1] = n),
            (R[2] = _),
            (R[3] = b),
            (R[4] = v),
            (R[5] = S),
            (R[6] = P),
            (R[7] = w),
            (R[8] = I),
            (R[9] = j))
          : ((e = R[0]),
            (n = R[1]),
            (_ = R[2]),
            (b = R[3]),
            (v = R[4]),
            (S = R[5]),
            (P = R[6]),
            (w = R[7]),
            (I = R[8]),
            (j = R[9])),
          R[10] !== L
            ? ((C = () => L(!1)), (R[10] = L), (R[11] = C))
            : (C = R[11]));
        let k = N || void 0;
        return (
          R[12] !== A || R[13] !== C || R[14] !== k
            ? ((T = (0, t.jsxs)(t.Fragment, {
                children: [
                  e,
                  n,
                  _,
                  b,
                  v,
                  S,
                  P,
                  w,
                  I,
                  j,
                  (0, t.jsx)(g, { isVisible: A, onClose: C, initialTab: k }),
                ],
              })),
              (R[12] = A),
              (R[13] = C),
              (R[14] = k),
              (R[15] = T))
            : (T = R[15]),
          T
        );
      },
    ]);
  },
  278148,
  (e) => {
    "use strict";
    var t = e.i(843476),
      r = e.i(500932),
      n = e.i(338703),
      a = e.i(618566),
      s = e.i(271645);
    function i() {
      window.location.hash ||
        (document.getElementById("signed-out-content")?.scrollTo({ top: 0 }),
        document.getElementById("main-content")?.scrollTo({ top: 0 }));
    }
    e.s([
      "default",
      0,
      (e) => {
        let o,
          l,
          c = (0, r.c)(6),
          { children: u } = e,
          { isSignedIn: d } = (0, n.useAuth)(),
          p = (0, a.usePathname)(),
          m = p?.startsWith("/projects/") && p.split("/").length > 2,
          f =
            p?.startsWith("/preview/") ||
            (p?.startsWith("/templates/") && "/templates" !== p),
          g = "/creating-project" === p;
        if (
          (c[0] !== p ? ((o = [p]), (c[0] = p), (c[1] = o)) : (o = c[1]),
          (0, s.useEffect)(i, o),
          !d || m || f || g)
        ) {
          let e;
          return (
            c[2] !== u
              ? ((e = (0, t.jsx)("div", {
                  id: "signed-out-content",
                  className: "flex-1 min-h-0 overflow-y-auto",
                  children: u,
                })),
                (c[2] = u),
                (c[3] = e))
              : (e = c[3]),
            e
          );
        }
        return (
          c[4] !== u
            ? ((l = (0, t.jsx)("div", {
                className: "flex-1 min-h-0 md:pt-5 md:pr-5",
                children: (0, t.jsx)("div", {
                  id: "main-content",
                  className:
                    "h-full overflow-y-auto md:bg-[rgb(251,251,251)] md:border md:border-[rgb(243,243,243)] md:rounded-t-sm",
                  children: u,
                }),
              })),
              (c[4] = u),
              (c[5] = l))
            : (l = c[5]),
          l
        );
      },
    ]);
  },
  697281,
  (e) => {
    "use strict";
    var t = e.i(843476),
      r = e.i(500932);
    let n = (0, e.i(770703).default)(() => e.A(9735), {
      loadableGenerated: { modules: [600303] },
      ssr: !1,
    });
    e.s([
      "default",
      0,
      () => {
        let e,
          a = (0, r.c)(1);
        return (
          a[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, t.jsx)(n, {})), (a[0] = e))
            : (e = a[0]),
          e
        );
      },
    ]);
  },
  388361,
  (e) => {
    "use strict";
    var t = e.i(843476),
      r = e.i(500932),
      n = e.i(283599),
      a = e.i(338703),
      s = e.i(972520),
      i = e.i(701741),
      o = e.i(510467),
      l = e.i(48962),
      c = e.i(975157),
      u = e.i(486098),
      d = e.i(271645),
      p = e.i(618566),
      m = e.i(37727),
      f = e.i(711519),
      g = e.i(268592),
      h = e.i(119140),
      y = e.i(357197),
      E = e.i(255454);
    let _ = "webild-deal-banner-dismissed",
      b = (e) => {
        let n,
          a,
          i,
          o,
          l,
          c,
          u,
          d,
          p,
          g,
          _,
          b = (0, r.c)(29),
          { dealName: S, onDismiss: P } = e,
          w = (0, f.useModalStore)(v),
          { shortLeft: I } = (0, h.useDealCountdown)(),
          { dealSaving: j, isResolving: C } = (0, E.useDealSaving)(),
          { lang: T, copy: R } = (0, y.usePricingLang)();
        return (
          b[0] !== w
            ? ((n = () => w("pricing", { source: "deal_banner" })),
              (b[0] = w),
              (b[1] = n))
            : (n = b[1]),
          b[2] !== R.deal || b[3] !== S
            ? ((a = R.deal.bannerName(S)),
              (b[2] = R.deal),
              (b[3] = S),
              (b[4] = a))
            : (a = b[4]),
          b[5] !== a
            ? ((i = (0, t.jsx)("strong", {
                className: "font-bold",
                children: a,
              })),
              (b[5] = a),
              (b[6] = i))
            : (i = b[6]),
          b[7] !== j || b[8] !== C
            ? ((o =
                !C &&
                (0, t.jsx)("strong", { className: "font-bold", children: j })),
              (b[7] = j),
              (b[8] = C),
              (b[9] = o))
            : (o = b[9]),
          b[10] !== R.deal || b[11] !== I
            ? ((l =
                I &&
                (0, t.jsxs)("time", {
                  "aria-hidden": !0,
                  className: "tabular-nums",
                  children: [" ", R.deal.endsIn(I)],
                })),
              (b[10] = R.deal),
              (b[11] = I),
              (b[12] = l))
            : (l = b[12]),
          b[13] !== i || b[14] !== o || b[15] !== l
            ? ((c = (0, t.jsxs)("p", {
                className: "truncate",
                children: [i, " ", o, l],
              })),
              (b[13] = i),
              (b[14] = o),
              (b[15] = l),
              (b[16] = c))
            : (c = b[16]),
          b[17] === Symbol.for("react.memo_cache_sentinel")
            ? ((u = (0, t.jsx)(s.ArrowRight, {
                className:
                  "h-[1em] w-[1em] shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-0.5",
                strokeWidth: 2.5,
              })),
              (b[17] = u))
            : (u = b[17]),
          b[18] !== n || b[19] !== c
            ? ((d = (0, t.jsxs)("button", {
                type: "button",
                onClick: n,
                className:
                  "group flex items-center justify-center gap-1.5 min-w-0 h-full cursor-pointer",
                children: [c, u],
              })),
              (b[18] = n),
              (b[19] = c),
              (b[20] = d))
            : (d = b[20]),
          b[21] === Symbol.for("react.memo_cache_sentinel")
            ? ((p = (0, t.jsx)(m.X, {
                className: "h-[1em] w-[1em]",
                strokeWidth: 2.5,
              })),
              (b[21] = p))
            : (p = b[21]),
          b[22] !== R.deal.dismissAria || b[23] !== P
            ? ((g = (0, t.jsx)("button", {
                type: "button",
                onClick: P,
                "aria-label": R.deal.dismissAria,
                className:
                  "absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center h-6 aspect-square rounded-full cursor-pointer hover:bg-white/20",
                children: p,
              })),
              (b[22] = R.deal.dismissAria),
              (b[23] = P),
              (b[24] = g))
            : (g = b[24]),
          b[25] !== T || b[26] !== g || b[27] !== d
            ? ((_ = (0, t.jsxs)("div", {
                lang: T,
                translate: "no",
                className:
                  "relative shrink-0 flex items-center justify-center w-full h-(--announcement-bar-height) px-10 text-sm font-medium text-white bg-linear-to-b from-[#ff4d8d] to-[#f9266f]",
                children: [d, g],
              })),
              (b[25] = T),
              (b[26] = g),
              (b[27] = d),
              (b[28] = _))
            : (_ = b[28]),
          _
        );
      };
    function v(e) {
      return e.openModal;
    }
    let S = (e, t) =>
      e
        ? new Date(1e3 * e).toLocaleDateString("en-US", {
            month: t,
            day: "numeric",
          })
        : null;
    e.s(
      [
        "default",
        0,
        (e) => {
          let m,
            f,
            h,
            y,
            E,
            v = (0, r.c)(14),
            { children: P } = e,
            w = (() => {
              let e,
                t,
                s = (0, r.c)(3),
                l = (0, i.useLimits)(),
                { getToken: c, isSignedIn: u } = (0, a.useAuth)(),
                d = !!(u && l?.pastDue);
              (s[0] !== c
                ? ((e = (0, o.createBillingHistoryFetcher)(c)),
                  (s[0] = c),
                  (s[1] = e))
                : (e = s[1]),
                s[2] === Symbol.for("react.memo_cache_sentinel")
                  ? ((t = { revalidateOnFocus: !1, revalidateOnReconnect: !1 }),
                    (s[2] = t))
                  : (t = s[2]));
              let { data: p } = (0, n.default)(
                d ? "/stripe/billing-history" : null,
                e,
                t,
              );
              return d ? (p?.data?.paymentIssue ?? null) : null;
            })(),
            I = (() => {
              let e,
                t,
                n,
                s,
                o,
                l = (0, r.c)(10),
                { isSignedIn: c } = (0, a.useAuth)(),
                u = (0, i.useLimits)(),
                m = (0, p.usePathname)() ?? "",
                f = (0, g.useDealName)();
              l[0] !== m
                ? ((e =
                    m.startsWith("/preview/") ||
                    (m.startsWith("/templates/") && "/templates" !== m) ||
                    "/creating-project" === m ||
                    m.startsWith("/sign-in") ||
                    m.startsWith("/sign-up") ||
                    m.startsWith("/forgot-password") ||
                    m.startsWith("/signing-in")),
                  (l[0] = m),
                  (l[1] = e))
                : (e = l[1]);
              let h = e,
                [y, E] = (0, d.useState)(f);
              (l[2] === Symbol.for("react.memo_cache_sentinel")
                ? ((t = () => {
                    try {
                      E(localStorage.getItem(_));
                    } catch {
                      E(null);
                    }
                  }),
                  (n = []),
                  (l[2] = t),
                  (l[3] = n))
                : ((t = l[2]), (n = l[3])),
                (0, d.useEffect)(t, n));
              let b = !!c && !h && u?.plan === "free" && !!f && y !== f;
              l[4] !== f
                ? ((s = () => {
                    if (f) {
                      E(f);
                      try {
                        localStorage.setItem(_, f);
                      } catch {
                        return;
                      }
                    }
                  }),
                  (l[4] = f),
                  (l[5] = s))
                : (s = l[5]);
              let v = s;
              return (
                l[6] !== f || l[7] !== v || l[8] !== b
                  ? ((o = { show: b, dealName: f, dismiss: v }),
                    (l[6] = f),
                    (l[7] = v),
                    (l[8] = b),
                    (l[9] = o))
                  : (o = l[9]),
                o
              );
            })(),
            j = !w && I.show && !!I.dealName;
          if (v[0] !== w) {
            let e = w ? S(w.accessEndsAt, "long") : null,
              r = w ? S(w.accessEndsAt, "short") : null,
              n = w?.hostedInvoiceUrl?.startsWith("https://")
                ? w.hostedInvoiceUrl
                : void 0;
            ((m =
              w &&
              (0, t.jsxs)("a", {
                href: n ?? "#",
                target: n ? "_blank" : void 0,
                rel: "noopener noreferrer",
                onClick: (e) => {
                  if (n) return;
                  e.preventDefault();
                  let t = u.useUIStore.getState();
                  (t.setSettingsModalTab("billing"),
                    t.setSettingsModalOpen(!0));
                },
                className:
                  "group shrink-0 flex items-center justify-center gap-1.5 w-full h-(--announcement-bar-height) px-4 text-sm font-medium text-white bg-linear-to-b from-[#ef4444] to-[#f87171]",
                children: [
                  (0, t.jsxs)("p", {
                    className: "md:hidden truncate",
                    children: [
                      l.PAYMENT_ISSUE_STRINGS.short(r),
                      " ",
                      (0, t.jsx)("strong", {
                        className: "font-bold underline underline-offset-2",
                        children: l.PAYMENT_ISSUE_STRINGS.button,
                      }),
                    ],
                  }),
                  (0, t.jsxs)("p", {
                    className: "hidden md:block truncate",
                    children: [
                      w.final
                        ? l.PAYMENT_ISSUE_STRINGS.final(e)
                        : l.PAYMENT_ISSUE_STRINGS.retrying(e),
                      " ",
                      (0, t.jsx)("strong", {
                        className: "font-bold underline underline-offset-2",
                        children: l.PAYMENT_ISSUE_STRINGS.button,
                      }),
                    ],
                  }),
                  (0, t.jsx)(s.ArrowRight, {
                    className:
                      "h-[1em] w-[1em] shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-0.5",
                    strokeWidth: 2.5,
                  }),
                ],
              })),
              (v[0] = w),
              (v[1] = m));
          } else m = v[1];
          v[2] !== I || v[3] !== j
            ? ((f =
                j &&
                I.dealName &&
                (0, t.jsx)(b, { dealName: I.dealName, onDismiss: I.dismiss })),
              (v[2] = I),
              (v[3] = j),
              (v[4] = f))
            : (f = v[4]);
          let C =
            (w || j) &&
            "[transform:translateZ(0)] [--top-banner-height:var(--announcement-bar-height)]";
          return (
            v[5] !== C
              ? ((h = (0, c.cls)("flex flex-1 min-h-0", C)),
                (v[5] = C),
                (v[6] = h))
              : (h = v[6]),
            v[7] !== P || v[8] !== h
              ? ((y = (0, t.jsx)("div", { className: h, children: P })),
                (v[7] = P),
                (v[8] = h),
                (v[9] = y))
              : (y = v[9]),
            v[10] !== m || v[11] !== f || v[12] !== y
              ? ((E = (0, t.jsxs)(t.Fragment, { children: [m, f, y] })),
                (v[10] = m),
                (v[11] = f),
                (v[12] = y),
                (v[13] = E))
              : (E = v[13]),
            E
          );
        },
      ],
      388361,
    );
  },
  666165,
  (e) => {
    "use strict";
    var t = e.i(843476),
      r = e.i(500932),
      n = e.i(271645),
      a = e.i(338703),
      s = e.i(283599),
      i = e.i(271235),
      o = e.i(85710),
      l = e.i(726288),
      c = e.i(633360),
      u = e.i(104046),
      d = e.i(799173);
    let p = () => {
        let e = (0, d.takePendingCheckout)();
        if (!e) return;
        let t = new URLSearchParams(window.location.search),
          r =
            t.has("session_id") || "true" === t.get("payment_success")
              ? "success"
              : "cancelled";
        (0, u.trackWebEvent)("web.checkout_returned", { outcome: r, plan: e });
      },
      m = () => {
        let e,
          t = (0, r.c)(1);
        return (
          t[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = []), (t[0] = e))
            : (e = t[0]),
          (0, n.useEffect)(f, e),
          (0, c.useBfcacheRestore)(p),
          null
        );
      };
    function f() {
      p();
    }
    var g = e.i(846696),
      h = e.i(818279),
      y = e.i(757957),
      E = e.i(711519),
      _ = e.i(830918),
      b = e.i(357197);
    let v = "checkout-status",
      S = () => {
        let e,
          t,
          s = (0, r.c)(5),
          { isSignedIn: i, getToken: o } = (0, a.useAuth)(),
          l = (0, E.useModalStore)(P);
        return (
          s[0] !== o || s[1] !== i || s[2] !== l
            ? ((e = () => {
                let e;
                if (!y.LOCAL_PRICING_ENABLED || !i) return;
                let t = new URLSearchParams(window.location.search),
                  r = t.get("session_id");
                if (!r || t.has("domain_registration")) return;
                let n = new AbortController(),
                  a = Date.now(),
                  { checkout: s } = _.PRICING_COPY[(0, b.getPricingLang)()],
                  c = async () => {
                    let t = await o();
                    if (n.signal.aborted || !t) return;
                    let i = await (0, h.getCheckoutSessionStatusAPI)(
                      r,
                      t,
                      n.signal,
                    ).catch(w);
                    if (n.signal.aborted) return;
                    let u = i?.data?.status;
                    "processing" === u
                      ? Date.now() - a < 12e4
                        ? (g.toast.loading(s.processing, { id: v }),
                          (e = setTimeout(c, 2e3)))
                        : g.toast.info(s.processing, { id: v })
                      : "failed" === u
                        ? g.toast.error(s.failed, {
                            id: v,
                            duration: 1 / 0,
                            action: {
                              label: s.tryAgain,
                              onClick: () => l("pricing", { source: "other" }),
                            },
                          })
                        : g.toast.dismiss(v);
                  };
                return (
                  c(),
                  () => {
                    (n.abort(), clearTimeout(e));
                  }
                );
              }),
              (t = [i, o, l]),
              (s[0] = o),
              (s[1] = i),
              (s[2] = l),
              (s[3] = e),
              (s[4] = t))
            : ((e = s[3]), (t = s[4])),
          (0, n.useEffect)(e, t),
          null
        );
      };
    function P(e) {
      return e.openModal;
    }
    function w() {
      return null;
    }
    var I = e.i(597839),
      j = e.i(200664),
      C = e.i(392037),
      T = e.i(477220),
      R = e.i(640846),
      A = e.i(89936),
      L = e.i(931556),
      N = e.i(442431),
      k = e.i(100154),
      U = e.i(425938),
      D = e.i(668601);
    let O = "webild-last-user-id",
      x = [
        I.CHECKOUT_OPENED_KEY,
        "webild-checkout-pending",
        "webild-pending-domain-renewal",
        "reopen_pricing_modal",
      ],
      M = (e) => e.setState(e.getInitialState(), !0),
      B = () => {
        let e,
          t,
          s = (0, r.c)(5),
          { userId: c, isLoaded: u } = (0, a.useAuth)(),
          { mutate: d } = (0, i.useSWRConfig)(),
          p = (0, n.useRef)(void 0);
        return (
          s[0] !== u || s[1] !== d || s[2] !== c
            ? ((e = () => {
                if (!u) return;
                let e = c ?? null,
                  t =
                    void 0 === p.current
                      ? (() => {
                          try {
                            return localStorage.getItem(O);
                          } catch {
                            return null;
                          }
                        })()
                      : p.current;
                ((p.current = e),
                  e &&
                    ((e) => {
                      try {
                        localStorage.setItem(O, e);
                      } catch {
                        return;
                      }
                    })(e),
                  t &&
                    t !== e &&
                    ((() => {
                      (o.billingStorage.clearAll(),
                        l.sessionStorageUtils.clearLimits(),
                        C.useUserStore.getState().clearUser(),
                        U.useFollowupStore.getState().clear(),
                        M(T.useProjectStore),
                        M(R.useDomainStore),
                        M(A.useEmailStore),
                        M(L.useChatStore),
                        M(N.useImageGenerationStore),
                        M(k.useGenerationPlanStore));
                      try {
                        x.forEach((e) => sessionStorage.removeItem(e));
                      } catch {
                        return;
                      }
                    })(),
                    d(W, void 0, { revalidate: !0 })));
              }),
              (t = [c, u, d]),
              (s[0] = u),
              (s[1] = d),
              (s[2] = c),
              (s[3] = e),
              (s[4] = t))
            : ((e = s[3]), (t = s[4])),
          (0, n.useEffect)(e, t),
          null
        );
      },
      G = () => {
        let e,
          t,
          s,
          i,
          o = (0, r.c)(10),
          { userId: l, isLoaded: c } = (0, a.useAuth)(),
          u = (0, j.useCookieConsentStore)(K),
          d = (0, j.useCookieConsentStore)(H);
        return (
          o[0] !== u || o[1] !== d
            ? ((e = () => {
                d && (0, D.captureFirstTouch)(u);
              }),
              (t = [d, u]),
              (o[0] = u),
              (o[1] = d),
              (o[2] = e),
              (o[3] = t))
            : ((e = o[2]), (t = o[3])),
          (0, n.useEffect)(e, t),
          o[4] !== u || o[5] !== d || o[6] !== c || o[7] !== l
            ? ((s = () => {
                d && c && l && (0, D.sendFirstTouchOnce)(u);
              }),
              (i = [d, c, l, u]),
              (o[4] = u),
              (o[5] = d),
              (o[6] = c),
              (o[7] = l),
              (o[8] = s),
              (o[9] = i))
            : ((s = o[8]), (i = o[9])),
          (0, n.useEffect)(s, i),
          null
        );
      },
      F = "webild-user-country-sent",
      $ = () => {
        let e,
          t,
          s = (0, r.c)(4),
          { userId: i, isLoaded: o } = (0, a.useAuth)();
        return (
          s[0] !== o || s[1] !== i
            ? ((e = () => {
                if (o && i) {
                  try {
                    if (sessionStorage.getItem(F)) return;
                    sessionStorage.setItem(F, "1");
                  } catch {
                    return;
                  }
                  fetch("/api/geo").then(z).then(X).catch(q);
                }
              }),
              (t = [o, i]),
              (s[0] = o),
              (s[1] = i),
              (s[2] = e),
              (s[3] = t))
            : ((e = s[2]), (t = s[3])),
          (0, n.useEffect)(e, t),
          null
        );
      },
      Y = () => {
        let e,
          t = (0, r.c)(1);
        return (
          t[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = []), (t[0] = e))
            : (e = t[0]),
          (0, n.useEffect)(J, e),
          null
        );
      };
    function W() {
      return !0;
    }
    function K(e) {
      return e.consentStatus;
    }
    function H(e) {
      return e.hasLoaded;
    }
    function z(e) {
      return e.json();
    }
    function X(e) {
      e.country &&
        (0, u.trackWebEvent)("web.user_country", { country: e.country });
    }
    function q() {}
    function V() {
      return null;
    }
    function J() {
      let e = document.documentElement,
        t = e.lang,
        r = new MutationObserver(() => {
          if (!(
            e.classList.contains("translated-ltr") ||
            e.classList.contains("translated-rtl") ||
            e.lang !== t
          ))
            return;
          r.disconnect();
          let n = e.lang;
          (0, D.getVisitorCountry)()
            .catch(V)
            .then((e) =>
              (0, u.trackWebEvent)("web.page_translated", {
                targetLang: n,
                browserLang: navigator.language ?? null,
                country: e,
              }),
            );
        });
      return (
        r.observe(e, { attributes: !0, attributeFilter: ["class", "lang"] }),
        () => r.disconnect()
      );
    }
    e.s(
      [
        "default",
        0,
        function (e) {
          let n,
            a,
            i,
            o,
            l,
            c,
            u,
            d,
            p,
            f = (0, r.c)(10),
            { children: g } = e;
          return (
            f[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = {
                  dedupingInterval: 5e3,
                  revalidateOnFocus: !1,
                  revalidateOnReconnect: !1,
                  keepPreviousData: !0,
                  errorRetryCount: 3,
                }),
                (a = (0, t.jsx)(B, {})),
                (i = (0, t.jsx)(G, {})),
                (o = (0, t.jsx)(m, {})),
                (l = (0, t.jsx)(S, {})),
                (c = (0, t.jsx)(I.default, {})),
                (u = (0, t.jsx)($, {})),
                (d = (0, t.jsx)(Y, {})),
                (f[0] = n),
                (f[1] = a),
                (f[2] = i),
                (f[3] = o),
                (f[4] = l),
                (f[5] = c),
                (f[6] = u),
                (f[7] = d))
              : ((n = f[0]),
                (a = f[1]),
                (i = f[2]),
                (o = f[3]),
                (l = f[4]),
                (c = f[5]),
                (u = f[6]),
                (d = f[7])),
            f[8] !== g
              ? ((p = (0, t.jsxs)(s.SWRConfig, {
                  value: n,
                  children: [a, i, o, l, c, u, d, g],
                })),
                (f[8] = g),
                (f[9] = p))
              : (p = f[9]),
            p
          );
        },
      ],
      666165,
    );
  },
  98943,
  (e) => {
    e.v((t) =>
      Promise.all(["static/chunks/0iqyf84koh4do.js"].map((t) => e.l(t))).then(
        () => t(537572),
      ),
    );
  },
  194773,
  (e) => {
    e.v((t) =>
      Promise.all(["static/chunks/0o7ql3yk604hi.js"].map((t) => e.l(t))).then(
        () => t(823151),
      ),
    );
  },
  559203,
  (e) => {
    e.v((t) =>
      Promise.all(
        [
          "static/chunks/0uk1hagz7xwza.js",
          "static/chunks/0_8s4wl3debu9.js",
        ].map((t) => e.l(t)),
      ).then(() => t(102372)),
    );
  },
  210991,
  (e) => {
    e.v((t) =>
      Promise.all(["static/chunks/0in.yqpcr3r4v.js"].map((t) => e.l(t))).then(
        () => t(290419),
      ),
    );
  },
  726038,
  (e) => {
    e.v((t) =>
      Promise.all(["static/chunks/0hxx2c_wwu-ib.js"].map((t) => e.l(t))).then(
        () => t(804947),
      ),
    );
  },
  879063,
  (e) => {
    e.v((t) =>
      Promise.all(["static/chunks/009q-7k4a0z05.js"].map((t) => e.l(t))).then(
        () => t(382175),
      ),
    );
  },
  273905,
  (e) => {
    e.v((t) =>
      Promise.all(["static/chunks/0hb4dx47~253c.js"].map((t) => e.l(t))).then(
        () => t(276175),
      ),
    );
  },
  67504,
  (e) => {
    e.v((t) =>
      Promise.all(["static/chunks/0dzi.jpy1neah.js"].map((t) => e.l(t))).then(
        () => t(424989),
      ),
    );
  },
  982334,
  (e) => {
    e.v((t) =>
      Promise.all(["static/chunks/0.re0kfvv2zva.js"].map((t) => e.l(t))).then(
        () => t(646484),
      ),
    );
  },
  953553,
  (e) => {
    e.v((t) =>
      Promise.all(["static/chunks/07tj~exm3qhuc.js"].map((t) => e.l(t))).then(
        () => t(51868),
      ),
    );
  },
  220666,
  (e) => {
    e.v((t) =>
      Promise.all(["static/chunks/0g_29cw~0cnia.js"].map((t) => e.l(t))).then(
        () => t(736922),
      ),
    );
  },
  678691,
  (e) => {
    e.v((t) =>
      Promise.all(["static/chunks/0u6q.n~k5f9bm.js"].map((t) => e.l(t))).then(
        () => t(692100),
      ),
    );
  },
  561629,
  (e) => {
    e.v((t) =>
      Promise.all(
        [
          "static/chunks/08l4e9d~t95--.js",
          "static/chunks/0q6rawlivjs08.js",
          "static/chunks/116k.vxv8et2g.js",
          "static/chunks/0d163f5~svprh.js",
          "static/chunks/15sbq5-0ak21d.js",
          "static/chunks/041m2-cea8d8i.js",
          "static/chunks/0gg7oroe_9394.js",
          "static/chunks/0yh4bwp8vw-1-.js",
          "static/chunks/00gmh~9~p3vks.js",
          "static/chunks/0kaywe6_0szae.js",
          "static/chunks/022tdmjbgu1b3.css",
        ].map((t) => e.l(t)),
      ).then(() => t(774876)),
    );
  },
  9735,
  (e) => {
    e.v((t) =>
      Promise.all(["static/chunks/0rtsy8jqhty4c.js"].map((t) => e.l(t))).then(
        () => t(600303),
      ),
    );
  },
  567828,
  (e) => {
    e.v((t) =>
      Promise.all(["static/chunks/0i-o5sv8_nwfy.js"].map((t) => e.l(t))).then(
        () => t(789786),
      ),
    );
  },
]);
