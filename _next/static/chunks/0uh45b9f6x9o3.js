(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  296997,
  (e) => {
    "use strict";
    let t = "auth_redirect_url";
    e.s([
      "authRedirectStorage",
      0,
      {
        set: (e) => {
          try {
            sessionStorage.setItem(t, e);
          } catch {}
        },
        get: () => {
          try {
            return sessionStorage.getItem(t);
          } catch {
            return null;
          }
        },
        clear: () => {
          try {
            sessionStorage.removeItem(t);
          } catch {}
        },
      },
      "isValidRedirectUrl",
      0,
      (e) => !!e && e.startsWith("/") && !e.startsWith("//"),
    ]);
  },
  85710,
  (e) => {
    "use strict";
    let t = "webild-subscription-plans",
      r = "webild-referral-data",
      a = "webild-credits-data",
      n = "webild-charges-data",
      l = "webild-subscription-summary",
      i = (e) => {
        try {
          let t = localStorage.getItem(e);
          if (!t) return 0;
          return JSON.parse(t).timestamp ?? 0;
        } catch {
          return 0;
        }
      },
      o = {
        isCatalogFresh: () => {
          let e = Date.now();
          return e - i(t) < 36e5 && e - i(a) < 36e5;
        },
        setPlans: (e) => {
          try {
            let r = { plans: e, timestamp: Date.now() };
            localStorage.setItem(t, JSON.stringify(r));
          } catch (e) {}
        },
        getPlans: () => {
          try {
            let e = localStorage.getItem(t);
            if (!e) return null;
            return JSON.parse(e).plans;
          } catch (e) {
            return null;
          }
        },
        clearPlans: () => {
          try {
            localStorage.removeItem(t);
          } catch (e) {}
        },
        setReferralData: (e) => {
          try {
            let t = { referralCode: e, timestamp: Date.now() };
            localStorage.setItem(r, JSON.stringify(t));
          } catch (e) {}
        },
        getReferralData: () => {
          try {
            let e = localStorage.getItem(r);
            if (!e) return null;
            return JSON.parse(e).referralCode;
          } catch (e) {
            return null;
          }
        },
        clearReferralData: () => {
          try {
            localStorage.removeItem(r);
          } catch (e) {}
        },
        setCredits: (e) => {
          try {
            let t = { plans: e, timestamp: Date.now() };
            localStorage.setItem(a, JSON.stringify(t));
          } catch (e) {}
        },
        getCredits: () => {
          try {
            let e = localStorage.getItem(a);
            if (!e) return null;
            return JSON.parse(e).plans;
          } catch (e) {
            return null;
          }
        },
        clearCredits: () => {
          try {
            localStorage.removeItem(a);
          } catch (e) {}
        },
        setCharges: (e) => {
          try {
            let t = { charges: e, timestamp: Date.now() };
            localStorage.setItem(n, JSON.stringify(t));
          } catch (e) {}
        },
        getCharges: () => {
          try {
            let e = localStorage.getItem(n);
            if (!e) return null;
            return JSON.parse(e).charges;
          } catch (e) {
            return null;
          }
        },
        clearCharges: () => {
          try {
            localStorage.removeItem(n);
          } catch (e) {}
        },
        setSubscription: (e) => {
          try {
            if (!e) return void localStorage.removeItem(l);
            let t = { subscription: e, timestamp: Date.now() };
            localStorage.setItem(l, JSON.stringify(t));
          } catch (e) {}
        },
        getSubscription: () => {
          try {
            let e = localStorage.getItem(l);
            if (!e) return null;
            return JSON.parse(e).subscription;
          } catch (e) {
            return null;
          }
        },
        clearSubscription: () => {
          try {
            localStorage.removeItem(l);
          } catch (e) {}
        },
        clearAll: () => {
          (o.clearPlans(),
            o.clearReferralData(),
            o.clearCredits(),
            o.clearCharges(),
            o.clearSubscription());
        },
        getPlanByAmount: (e) => {
          let t = o.getPlans();
          return (t && t.find((t) => t.unitAmount === e)) || null;
        },
        getPlanByCode: (e) => {
          let t = o.getPlans();
          return (t && t.find((t) => t.planCode === e)) || null;
        },
        getCreditByAmount: (e) => {
          let t = o.getCredits();
          return (t && t.find((t) => t.unitAmount === e)) || null;
        },
      };
    e.s(["billingStorage", 0, o]);
  },
  577776,
  (e) => {
    "use strict";
    var t = e.i(207371);
    let r = {
        monthly_ultra: 0,
        yearly_ultra: 0,
        monthly_pro: 1,
        yearly_pro: 1,
        monthly_starter: 2,
        yearly_starter: 2,
        monthly_base: 3,
        monthly_base_16: 3,
        yearly_base_16: 3,
        yearly_base: 3,
        free: 4,
      },
      a = (e, t = !0) => {
        if (!e) return "Unknown";
        if ("free" === e) return "Free";
        if ("monthly_hosting" === e) return "Hosting only";
        let r = e.startsWith("monthly_"),
          a = e.startsWith("yearly_"),
          n = r ? "Monthly" : a ? "Yearly" : "",
          l = "";
        if (e.includes("_base")) l = "Basic";
        else if (e.includes("_starter")) l = "Starter";
        else if ("monthly_pro" === e || "yearly_pro" === e) l = "Pro";
        else {
          if ("monthly_ultra" !== e && "yearly_ultra" !== e) return e;
          l = "Business";
        }
        return t && n ? `${n} ${l}` : l;
      },
      n = [
        "Custom domains",
        "Secure hosting included",
        "Premium templates",
        "AI Image Generation",
        "Remove Webild badge",
      ],
      l = [
        "Everything in Starter",
        "Faster generation speeds",
        "Faster editing speed",
        "Analytics",
        "Priority generation queue",
        "Transfer Ownership",
      ],
      i = [
        "Everything in Pro",
        "Priority support",
        "Priority access to new features",
        "Ultra-fast generation speeds",
        "Ultra-fast editing speeds",
        "Free Premium templates",
      ],
      o = [
        "Custom domains",
        "Secure hosting included",
        "Generate Images",
        "Remove Webild badge",
      ];
    e.s([
      "PLAN_ORDER",
      0,
      r,
      "dedupePlansByPlanIdAndPeriod",
      0,
      (e) => {
        let t = new Set(),
          r = [];
        for (let a of e) {
          let e = `${a.name}__${a.period}`;
          t.has(e) || (t.add(e), r.push(a));
        }
        return r;
      },
      "formatMonthlyEquivalent",
      0,
      (e) => {
        if (e % 12 == 0) {
          let t = e / 12;
          return t % 100 == 0 ? `$${t / 100}` : `$${(t / 100).toFixed(2)}`;
        }
        return `$${Math.round(e / 12 / 100)}`;
      },
      "getPlanDisplayName",
      0,
      a,
      "getStaticPlans",
      0,
      () => {
        let e = t.STARTER_TIERS[0],
          r = t.PRO_TIERS[0],
          a = t.ULTRA_TIERS[0];
        return [
          {
            name: "Business",
            price: a.monthlyPriceLabel,
            period: "/month",
            credits: a.credits,
            features: [`${a.credits} Credits/month`, ...i],
            buttonText: "Get Started",
            planId: "monthly_ultra",
            popular: !1,
            tiers: t.ULTRA_TIERS,
          },
          {
            name: "Pro",
            price: r.monthlyPriceLabel,
            period: "/month",
            credits: r.credits,
            features: [`${r.credits} Credits/month`, ...l],
            buttonText: "Get Started",
            planId: "monthly_pro",
            popular: !0,
            tiers: t.PRO_TIERS,
          },
          {
            name: "Starter",
            price: e.monthlyPriceLabel,
            period: "/month",
            credits: e.credits,
            features: [`${e.credits} Credits/month`, ...n],
            buttonText: "Get Started",
            planId: "monthly_starter",
            popular: !1,
            tiers: t.STARTER_TIERS,
          },
          {
            name: "Business",
            price: a.yearlyPriceLabel,
            period: "/year",
            credits: a.credits,
            features: [
              `${a.credits} Credits/month`,
              `+${t.FIRST_MONTH_BONUS_CREDITS.yearly_ultra} bonus credits for the first month`,
              ...i,
            ],
            buttonText: "Get Started",
            planId: "yearly_ultra",
            popular: !1,
            tiers: t.ULTRA_TIERS,
          },
          {
            name: "Pro",
            price: r.yearlyPriceLabel,
            period: "/year",
            credits: r.credits,
            features: [
              `${r.credits} Credits/month`,
              `+${t.FIRST_MONTH_BONUS_CREDITS.yearly_pro} bonus credits for the first month`,
              ...l,
            ],
            buttonText: "Get Started",
            planId: "yearly_pro",
            popular: !0,
            tiers: t.PRO_TIERS,
          },
          {
            name: "Starter",
            price: e.yearlyPriceLabel,
            period: "/year",
            credits: e.credits,
            features: [
              `${e.credits} Credits/month`,
              `+${t.FIRST_MONTH_BONUS_CREDITS.yearly_starter} bonus credits for the first month`,
              ...n,
            ],
            buttonText: "Get Started",
            planId: "yearly_starter",
            popular: !1,
            tiers: t.STARTER_TIERS,
          },
          {
            name: "Free",
            price: "$0",
            period: "/month",
            credits: 15,
            features: [
              "15 Credits/month",
              "Create websites with AI",
              "Share websites",
            ],
            buttonText: "Get Started",
            planId: "free",
            popular: !1,
          },
        ];
      },
      "isTopPlan",
      0,
      (e) => e?.plan === "yearly_ultra",
      "sortPlans",
      0,
      (e) => [...e].sort((e, t) => (r[e.planId] ?? 999) - (r[t.planId] ?? 999)),
      "transformPlanToPricingPlan",
      0,
      (e) => {
        var r;
        if (!e.planCode) return null;
        let s = "year" === e.interval,
          c = e.unitAmount / 100,
          u = s
            ? "yearly_base" === (r = e.planCode)
              ? "$10"
              : "yearly_base_16" === r
                ? "$12"
                : "yearly_starter" === r
                  ? "$95.88"
                  : "yearly_pro" === r
                    ? "$119.88"
                    : "yearly_ultra" === r
                      ? "$239.88"
                      : "$0"
            : `$${c % 1 == 0 ? c.toFixed(0) : c.toFixed(2)}`,
          d = e.planCode,
          m = "free" === d,
          h = "monthly_pro" === d || "yearly_pro" === d,
          p = a(e.planCode, !1),
          y = [];
        m
          ? (y.push("15 Credits/month"),
            y.push("Create websites with AI"),
            y.push("Share websites"))
          : "monthly_base" === d ||
              "yearly_base" === d ||
              "monthly_base_16" === d ||
              "yearly_base_16" === d
            ? (y.push("60 Credits/month"), y.push(...o))
            : "monthly_starter" === d || "yearly_starter" === d
              ? (y.push("150 Credits/month"), y.push(...n))
              : h
                ? (y.push("350 Credits/month"), y.push(...l))
                : ("monthly_ultra" === d || "yearly_ultra" === d) &&
                  (y.push("800 Credits/month"), y.push(...i));
        let f = t.FIRST_MONTH_BONUS_CREDITS[d];
        f && y.splice(1, 0, `+${f} bonus credits for the first month`);
        let g = m ? 15 : e.creditsLimit,
          b = t.TIERS_BY_PLAN_ID[d];
        return {
          name: p,
          price: u,
          period: s ? "/year" : "/month",
          credits: g,
          features: y,
          buttonText: "Choose Plan",
          planId: e.planCode,
          popular: h,
          ...(b && b.length > 0 && { tiers: b }),
        };
      },
    ]);
  },
  431343,
  (e) => {
    "use strict";
    let t = (0, e.i(475254).default)("play", [
      [
        "path",
        {
          d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
          key: "10ikf1",
        },
      ],
    ]);
    e.s(["Play", 0, t], 431343);
  },
  772328,
  (e) => {
    "use strict";
    var t = e.i(571164),
      r = e.i(138544),
      a = e.i(271645);
    e.s([
      "useReducedMotion",
      0,
      function () {
        t.hasReducedMotionListener.current || (0, r.initPrefersReducedMotion)();
        let [e] = (0, a.useState)(t.prefersReducedMotion.current);
        return e;
      },
    ]);
  },
  387652,
  388295,
  (e) => {
    "use strict";
    var t = e.i(271645),
      r = e.i(749652);
    let a = { some: 0, all: 1 };
    (e.s(
      [
        "useInView",
        0,
        function (
          e,
          { root: n, margin: l, amount: i, once: o = !1, initial: s = !1 } = {},
        ) {
          let [c, u] = (0, t.useState)(s);
          return (
            (0, t.useEffect)(() => {
              if (!e.current || (o && c)) return;
              let t = {
                root: (n && n.current) || void 0,
                margin: l,
                amount: i,
              };
              return (function (
                e,
                t,
                { root: n, margin: l, amount: i = "some" } = {},
              ) {
                let o = (0, r.resolveElements)(e),
                  s = new WeakMap(),
                  c = new IntersectionObserver(
                    (e) => {
                      e.forEach((e) => {
                        let r = s.get(e.target);
                        if (!!r !== e.isIntersecting)
                          if (e.isIntersecting) {
                            let r = t(e.target, e);
                            "function" == typeof r
                              ? s.set(e.target, r)
                              : c.unobserve(e.target);
                          } else
                            "function" == typeof r &&
                              (r(e), s.delete(e.target));
                      });
                    },
                    {
                      root: n,
                      rootMargin: l,
                      threshold: "number" == typeof i ? i : a[i],
                    },
                  );
                return (o.forEach((e) => c.observe(e)), () => c.disconnect());
              })(e.current, () => (u(!0), o ? void 0 : () => u(!1)), t);
            }, [n, e, l, o, i]),
            c
          );
        },
      ],
      387652,
    ),
      e.s(
        [
          "HOME_TEMPLATE_COUNT",
          0,
          5,
          "HOME_TEMPLATE_EXPANDED_COUNT",
          0,
          10,
          "TEMPLATES_SECTION_HOME",
          0,
          {
            title: "Pick a template to start from",
            viewAllText: "Explore more templates",
            exploreAllText: "Explore all templates",
          },
          "TEMPLATE_SPOTLIGHT",
          0,
          {
            ariaLabel: "Featured templates",
            useTemplate: "Use this template",
            previewLabel: "Preview",
            showLabel: "Show",
            previousLabel: "Previous template",
            nextLabel: "Next template",
          },
          "TEMPLATE_WALL",
          0,
          {
            ariaLabel: "Template gallery",
            previewLabel: "Preview",
            viewTemplate: "View template",
          },
        ],
        388295,
      ));
  },
  765506,
  963127,
  (e) => {
    "use strict";
    var t = e.i(500932);
    let r = (0, e.i(768834).create)((e) => ({
      selectedTemplate: null,
      setSelectedTemplate: (t) => e({ selectedTemplate: t }),
      clearSelectedTemplate: () => e({ selectedTemplate: null }),
    }));
    e.s(["useTemplateStore", 0, r], 963127);
    var a = e.i(600196),
      n = e.i(304392),
      l = e.i(905652);
    function i(e) {
      return e.setSelectedTemplate;
    }
    function o(e) {
      return e.showModal;
    }
    e.s(
      [
        "useOpenTemplate",
        0,
        () => {
          let e,
            s = (0, t.c)(3),
            c = r(i),
            u = (0, a.useMaintenanceStore)(o);
          return (
            s[0] !== c || s[1] !== u
              ? ((e = (e) => {
                  (0, l.isMaintenanceMode)()
                    ? u()
                    : ((0, n.clarityEvent)("template_clicked"), c(e));
                }),
                (s[0] = c),
                (s[1] = u),
                (s[2] = e))
              : (e = s[2]),
            e
          );
        },
      ],
      765506,
    );
  },
  124687,
  (e) => {
    "use strict";
    var t = e.i(843476),
      r = e.i(500932),
      a = e.i(975157);
    let n = 10,
      l = (e) => {
        let n,
          l,
          i = (0, r.c)(8),
          { text: o, className: s, useFadedAnimation: c } = e,
          u =
            void 0 !== c && c
              ? "continuous-color-faded-animation"
              : "continuous-color-animation";
        if (i[0] !== u || i[1] !== o) {
          let e;
          (i[3] !== u
            ? ((e = (e, r) =>
                (0, t.jsx)(
                  "span",
                  {
                    className: (0, a.cls)("inline-block", u),
                    style: { animationDelay: `${0.1 * r}s` },
                    children: " " === e ? " " : e,
                  },
                  r,
                )),
              (i[3] = u),
              (i[4] = e))
            : (e = i[4]),
            (n = o.split("").map(e)),
            (i[0] = u),
            (i[1] = o),
            (i[2] = n));
        } else n = i[2];
        return (
          i[5] !== s || i[6] !== n
            ? ((l = (0, t.jsx)("div", { className: s, children: n })),
              (i[5] = s),
              (i[6] = n),
              (i[7] = l))
            : (l = i[7]),
          l
        );
      };
    var i = e.i(271645);
    let o = (e) => {
        let n,
          l,
          o,
          s,
          c,
          u = (0, r.c)(14),
          {
            char: d,
            duration: m,
            colorTransition: h,
            colorDelay: p,
            startColor: y,
            delay: f,
          } = e,
          [g, b] = (0, i.useState)(!1);
        (u[0] !== f
          ? ((n = () => {
              let e = setTimeout(() => b(!0), f);
              return () => clearTimeout(e);
            }),
            (l = [f]),
            (u[0] = f),
            (u[1] = n),
            (u[2] = l))
          : ((n = u[1]), (l = u[2])),
          (0, i.useEffect)(n, l));
        let w =
            0 === f
              ? "none"
              : h
                ? `opacity ${m}ms, color ${m}ms ${p}ms`
                : `opacity ${m}ms`,
          S = h && !g ? y : void 0,
          x = f > 0 && "transition-opacity",
          _ = f > 0 && h && "transition-colors",
          T = g || 0 === f ? "opacity-100" : "opacity-0";
        return (
          u[3] !== x || u[4] !== _ || u[5] !== T
            ? ((o = (0, a.cls)("inline", x, _, T)),
              (u[3] = x),
              (u[4] = _),
              (u[5] = T),
              (u[6] = o))
            : (o = u[6]),
          u[7] !== S || u[8] !== w
            ? ((s = { transition: w, color: S }),
              (u[7] = S),
              (u[8] = w),
              (u[9] = s))
            : (s = u[9]),
          u[10] !== d || u[11] !== o || u[12] !== s
            ? ((c = (0, t.jsx)("span", {
                className: o,
                style: s,
                children: d,
              })),
              (u[10] = d),
              (u[11] = o),
              (u[12] = s),
              (u[13] = c))
            : (c = u[13]),
          c
        );
      },
      s = ({
        line: e,
        lineIndex: r,
        startCharIndex: l,
        colorIndices: s,
        instant: c = !1,
        animationSpeed: u = n,
        parseBold: d = !1,
      }) => {
        let m = /^(\d+\.|•|-)/.test(e.trim()),
          h = l,
          p = (e, r) => {
            if (c)
              return (
                (h += e.length),
                r
                  ? (0, t.jsx)("strong", {
                      className: "inline font-medium",
                      children: e,
                    })
                  : (0, t.jsx)("span", { className: "inline", children: e })
              );
            let a = e.split("").map((e) => {
              let r = h++;
              return (0, t.jsx)(
                o,
                {
                  char: e,
                  duration: 600,
                  colorTransition: s.has(r),
                  colorDelay: 150,
                  startColor: "#5a71e6",
                  delay: c ? 0 : r * u,
                },
                r,
              );
            });
            return r
              ? (0, t.jsx)("strong", {
                  className: "inline font-medium",
                  children: a,
                })
              : (0, t.jsx)("span", { className: "inline", children: a });
          };
        return (0, t.jsx)("p", {
          className: (0, a.cls)("m-0", r > 0 && !m ? "mt-4" : ""),
          children: (() => {
            if (d) {
              let r = [];
              return (
                e
                  .split(/(\*\*.*?\*\*)/g)
                  .filter(Boolean)
                  .forEach((e) => {
                    e.startsWith("**") && e.endsWith("**")
                      ? r.push({ text: e.slice(2, -2), isBold: !0 })
                      : r.push({ text: e, isBold: !1 });
                  }),
                r.map((e, a) => {
                  let n = e.text.split(" ");
                  return n.map((l, o) => {
                    let s = o === n.length - 1,
                      c = a === r.length - 1,
                      u = p(l, e.isBold);
                    return s && c
                      ? (0, t.jsx)(
                          i.default.Fragment,
                          { children: u },
                          `${a}-${o}`,
                        )
                      : (h++,
                        (0, t.jsxs)(
                          i.default.Fragment,
                          {
                            children: [
                              u,
                              (0, t.jsx)("span", { children: " " }),
                            ],
                          },
                          `${a}-${o}`,
                        ));
                  });
                })
              );
            }
            let r = e.split(" ");
            return r.map((e, a) => {
              let n = p(e, !1);
              return a < r.length - 1
                ? (h++,
                  (0, t.jsxs)(
                    i.default.Fragment,
                    { children: [n, (0, t.jsx)("span", { children: " " })] },
                    a,
                  ))
                : (0, t.jsx)(i.default.Fragment, { children: n }, a);
            });
          })(),
        });
      };
    function c(e) {
      return e.trim().length > 0;
    }
    function u(e, t) {
      let r = t.split(" ");
      return e + r.reduce((e, t, a) => e + t.length + +(a < r.length - 1), 0);
    }
    function d(e) {
      return clearTimeout(e);
    }
    function m() {
      return Math.random() - 0.5;
    }
    function h(e) {
      return clearTimeout(e);
    }
    function p(e) {
      return e + 1;
    }
    function y(e) {
      return clearTimeout(e);
    }
    function f(e) {
      return clearTimeout(e);
    }
    e.s(
      [
        "default",
        0,
        ({
          text: e,
          messages: n,
          className: o,
          onComplete: g,
          continuous: b = !1,
          instant: w = !1,
          useFadedAnimation: S = !1,
          animationSpeed: x = 15,
          cycleDelay: _ = 3e3,
          loop: T = !0,
          fadeTransitionDuration: v = 300,
          parseBold: E = !1,
        }) => {
          let {
            displayText: I,
            lines: P,
            colorIndices: L,
            isFadingOut: C,
            key: A,
            mounted: N,
            textArray: k,
            fadeTransitionDuration: R,
          } = ((e) => {
            let t,
              a,
              n,
              l,
              o,
              s,
              g,
              b,
              w,
              S,
              x = (0, r.c)(53),
              {
                text: _,
                messages: T,
                onComplete: v,
                continuous: E,
                instant: I,
                animationSpeed: P,
                cycleDelay: L,
                loop: C,
                fadeTransitionDuration: A,
              } = e,
              N = void 0 !== E && E,
              k = void 0 !== I && I,
              R = void 0 === P ? 10 : P,
              $ = void 0 === L ? 5e3 : L,
              O = void 0 === C || C,
              D = void 0 === A ? 600 : A,
              M = T || (_ ? [_] : []),
              [j, U] = (0, i.useState)(0),
              [B, F] = (0, i.useState)(!1),
              [Y, W] = (0, i.useState)(0);
            x[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = new Set()), (x[0] = t))
              : (t = x[0]);
            let [G, H] = (0, i.useState)(t),
              [K, q] = (0, i.useState)(!1);
            x[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = []), (x[1] = a))
              : (a = x[1]);
            let V = (0, i.useRef)(a),
              J = (M.length > 0 && M[j]) || "",
              z = J.split("\n").filter(c),
              X = z.reduce(u, 0),
              Z = N || k ? 0 : (X - 1) * R + 600;
            (x[2] !== q
              ? ((n = () => (
                  q(!0),
                  () => {
                    V.current.forEach(d);
                  }
                )),
                (x[2] = q),
                (x[3] = n))
              : (n = x[3]),
              x[4] === Symbol.for("react.memo_cache_sentinel")
                ? ((l = []), (x[4] = l))
                : (l = x[4]),
              (0, i.useEffect)(n, l),
              x[5] !== k || x[6] !== K || x[7] !== H || x[8] !== X
                ? ((o = () => {
                    !K ||
                      k ||
                      H(
                        new Set(
                          [...Array(X).keys()]
                            .sort(m)
                            .slice(0, Math.floor(0.5 * X)),
                        ),
                      );
                  }),
                  (x[5] = k),
                  (x[6] = K),
                  (x[7] = H),
                  (x[8] = X),
                  (x[9] = o))
                : (o = x[9]),
              x[10] !== k || x[11] !== Y || x[12] !== K || x[13] !== X
                ? ((s = [K, k, X, Y]),
                  (x[10] = k),
                  (x[11] = Y),
                  (x[12] = K),
                  (x[13] = X),
                  (x[14] = s))
                : (s = x[14]),
              (0, i.useEffect)(o, s),
              x[15] !== $ ||
              x[16] !== D ||
              x[17] !== O ||
              x[18] !== v ||
              x[19] !== U ||
              x[20] !== F ||
              x[21] !== W ||
              x[22] !== M.length ||
              x[23] !== Z
                ? ((g = () => {
                    (V.current.forEach(h), (V.current = []));
                    let e = setTimeout(() => {
                      v && v();
                      let e = setTimeout(() => {
                        F(!0);
                        let e = setTimeout(() => {
                          (U((e) => {
                            let t = e + 1;
                            return t >= M.length ? (O ? 0 : e) : t;
                          }),
                            F(!1),
                            W(p),
                            Q.current());
                        }, D);
                        V.current.push(e);
                      }, $);
                      V.current.push(e);
                    }, Z);
                    V.current.push(e);
                  }),
                  (x[15] = $),
                  (x[16] = D),
                  (x[17] = O),
                  (x[18] = v),
                  (x[19] = U),
                  (x[20] = F),
                  (x[21] = W),
                  (x[22] = M.length),
                  (x[23] = Z),
                  (x[24] = g))
                : (g = x[24]));
            let Q = (0, i.useRef)(g);
            return (
              x[25] !== N ||
              x[26] !== k ||
              x[27] !== K ||
              x[28] !== v ||
              x[29] !== M.length ||
              x[30] !== Z
                ? ((b = () => {
                    if (K && !N) {
                      if (1 === M.length) {
                        if (k) v && v();
                        else {
                          let e = setTimeout(() => {
                            v && v();
                          }, Z);
                          return (
                            V.current.push(e),
                            () => {
                              (V.current.forEach(y), (V.current = []));
                            }
                          );
                        }
                        return;
                      }
                      if (M.length > 1)
                        return (
                          Q.current(),
                          () => {
                            (V.current.forEach(f), (V.current = []));
                          }
                        );
                    }
                  }),
                  (x[25] = N),
                  (x[26] = k),
                  (x[27] = K),
                  (x[28] = v),
                  (x[29] = M.length),
                  (x[30] = Z),
                  (x[31] = b))
                : (b = x[31]),
              x[32] !== N ||
              x[33] !== $ ||
              x[34] !== D ||
              x[35] !== k ||
              x[36] !== K ||
              x[37] !== v ||
              x[38] !== M.length ||
              x[39] !== Z
                ? ((w = [K, M.length, $, D, Z, N, k, v]),
                  (x[32] = N),
                  (x[33] = $),
                  (x[34] = D),
                  (x[35] = k),
                  (x[36] = K),
                  (x[37] = v),
                  (x[38] = M.length),
                  (x[39] = Z),
                  (x[40] = w))
                : (w = x[40]),
              (0, i.useEffect)(b, w),
              x[41] !== R ||
              x[42] !== G ||
              x[43] !== j ||
              x[44] !== J ||
              x[45] !== D ||
              x[46] !== B ||
              x[47] !== Y ||
              x[48] !== z ||
              x[49] !== K ||
              x[50] !== M ||
              x[51] !== X
                ? ((S = {
                    displayText: J,
                    lines: z,
                    totalChars: X,
                    colorIndices: G,
                    animationSpeed: R,
                    currentMessageIndex: j,
                    isFadingOut: B,
                    key: Y,
                    mounted: K,
                    textArray: M,
                    fadeTransitionDuration: D,
                  }),
                  (x[41] = R),
                  (x[42] = G),
                  (x[43] = j),
                  (x[44] = J),
                  (x[45] = D),
                  (x[46] = B),
                  (x[47] = Y),
                  (x[48] = z),
                  (x[49] = K),
                  (x[50] = M),
                  (x[51] = X),
                  (x[52] = S))
                : (S = x[52]),
              S
            );
          })({
            text: e,
            messages: n,
            onComplete: g,
            continuous: b,
            instant: w,
            animationSpeed: x,
            cycleDelay: _,
            loop: T,
            fadeTransitionDuration: v,
          });
          if (b)
            return (0, t.jsx)(l, {
              text: I,
              className: o,
              useFadedAnimation: S,
            });
          if (0 === k.length) return null;
          if (!N) return (0, t.jsx)("div", { className: o, children: " " });
          let $ = 0;
          return (0, t.jsx)(
            "div",
            {
              className: (0, a.cls)("transition-opacity", o),
              style: {
                opacity: +!C,
                transitionDuration: `${R}ms`,
                transitionTimingFunction: "cubic-bezier(0.76, 0, 0.3, 1)",
              },
              children: P.map((e, r) => {
                let a = $;
                return (
                  ($ += e.length + e.split(" ").length - 1),
                  (0, t.jsx)(
                    s,
                    {
                      line: e,
                      lineIndex: r,
                      startCharIndex: a,
                      colorIndices: L,
                      instant: w,
                      animationSpeed: x,
                      parseBold: E,
                    },
                    `${A}-${r}`,
                  )
                );
              }),
            },
            A,
          );
        },
      ],
      124687,
    );
  },
  975558,
  (e) => {
    "use strict";
    let t = (0, e.i(475254).default)("arrow-up", [
      ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
      ["path", { d: "M12 19V5", key: "x0mq9r" }],
    ]);
    e.s(["ArrowUp", 0, t], 975558);
  },
  514967,
  (e) => {
    "use strict";
    var t = e.i(843476),
      r = e.i(500932),
      a = e.i(271645),
      n = e.i(975558),
      l = e.i(124687),
      i = e.i(657688),
      o = e.i(373375),
      s = e.i(463059),
      c = e.i(431343),
      u = e.i(387652),
      d = e.i(772328),
      m = e.i(388295),
      h = e.i(765506),
      p = e.i(975157);
    let y = "720ms cubic-bezier(0.22, 1, 0.36, 1)",
      f = {
        height:
          "calc((var(--spot-w) - 1.5rem) * 0.625 + 4.25rem + var(--spot-footer, 0px))",
        isolation: "isolate",
        maskImage:
          "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
      },
      g = (e, t, r) => {
        let a = e - t;
        return (a > r / 2 && (a -= r), a < -r / 2 && (a += r), a);
      },
      b = (e) => {
        let n,
          l,
          o,
          s,
          u,
          d,
          m,
          h,
          p,
          f,
          g,
          b,
          w,
          S,
          _,
          T = (0, r.c)(32),
          {
            src: v,
            poster: E,
            isFocused: I,
            isPlaying: P,
            progressRef: L,
            onEnded: C,
          } = e,
          A = (0, a.useRef)(null),
          [N, k] = (0, a.useState)(!1),
          [R, $] = (0, a.useState)(!1);
        (T[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = () => {
              let e = A.current;
              (e && (e.currentTime = 0), k(!1), $(!1));
            }),
            (T[0] = n))
          : (n = T[0]),
          T[1] !== I ? ((l = [I]), (T[1] = I), (T[2] = l)) : (l = T[2]),
          (0, a.useEffect)(n, l),
          T[3] !== P
            ? ((o = () => {
                let e = A.current;
                if (e) {
                  if (!P) return void e.pause();
                  ((e.defaultMuted = !0),
                    (e.muted = !0),
                    e.setAttribute("muted", ""),
                    e.setAttribute("playsinline", ""),
                    e.play().catch((e) => {
                      e instanceof DOMException &&
                        "NotAllowedError" === e.name &&
                        $(!0);
                    }));
                }
              }),
              (s = [P]),
              (T[3] = P),
              (T[4] = o),
              (T[5] = s))
            : ((o = T[4]), (s = T[5])),
          (0, a.useEffect)(o, s),
          T[6] !== R || T[7] !== P
            ? ((u = () => {
                if (!R || !P) return;
                let e = () => {
                  A.current
                    ?.play()
                    .then(() => $(!1))
                    .catch(x);
                };
                return (
                  window.addEventListener("touchstart", e, { once: !0 }),
                  () => window.removeEventListener("touchstart", e)
                );
              }),
              (d = [R, P]),
              (T[6] = R),
              (T[7] = P),
              (T[8] = u),
              (T[9] = d))
            : ((u = T[8]), (d = T[9])),
          (0, a.useEffect)(u, d),
          T[10] !== P || T[11] !== L
            ? ((m = () => {
                let e = A.current,
                  t = L?.current;
                if (!e || !t || !P) return;
                let r = 0,
                  a = () => {
                    let n = e.duration ? e.currentTime / e.duration : 0;
                    ((t.style.transform = `scaleX(${n})`),
                      (r = requestAnimationFrame(a)));
                  };
                return (a(), () => cancelAnimationFrame(r));
              }),
              (h = [L, P]),
              (T[10] = P),
              (T[11] = L),
              (T[12] = m),
              (T[13] = h))
            : ((m = T[12]), (h = T[13])),
          (0, a.useEffect)(m, h));
        let O = I ? "metadata" : "none";
        T[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = () => k(!0)), (f = () => $(!0)), (T[14] = p), (T[15] = f))
          : ((p = T[14]), (f = T[15]));
        let D = I ? C : void 0;
        T[16] !== v || T[17] !== D || T[18] !== O
          ? ((g = (0, t.jsx)("video", {
              ref: A,
              src: v,
              muted: !0,
              playsInline: !0,
              preload: O,
              onPlaying: p,
              onError: f,
              onEnded: D,
              className: "absolute inset-0 w-full h-full object-cover",
            })),
            (T[16] = v),
            (T[17] = D),
            (T[18] = O),
            (T[19] = g))
          : (g = T[19]);
        let M = I && N ? 0 : 1;
        return (
          T[20] !== M
            ? ((b = { opacity: M, transition: `opacity ${y}` }),
              (T[20] = M),
              (T[21] = b))
            : (b = T[21]),
          T[22] !== E || T[23] !== b
            ? ((w = (0, t.jsx)(i.default, {
                src: E,
                alt: "",
                "aria-hidden": !0,
                fill: !0,
                sizes: "(min-width: 768px) 50vw, 85vw",
                className: "object-cover pointer-events-none",
                style: b,
              })),
              (T[22] = E),
              (T[23] = b),
              (T[24] = w))
            : (w = T[24]),
          T[25] !== R || T[26] !== I
            ? ((S =
                I &&
                R &&
                (0, t.jsx)("div", {
                  className:
                    "absolute inset-0 flex items-center justify-center pointer-events-none",
                  "aria-hidden": !0,
                  children: (0, t.jsx)("span", {
                    className:
                      "button-secondary flex items-center justify-center h-14 aspect-square rounded-full",
                    children: (0, t.jsx)(c.Play, {
                      className:
                        "relative z-10 h-4/10 w-4/10 text-black fill-black",
                    }),
                  }),
                })),
              (T[25] = R),
              (T[26] = I),
              (T[27] = S))
            : (S = T[27]),
          T[28] !== g || T[29] !== w || T[30] !== S
            ? ((_ = (0, t.jsxs)(t.Fragment, { children: [g, w, S] })),
              (T[28] = g),
              (T[29] = w),
              (T[30] = S),
              (T[31] = _))
            : (_ = T[31]),
          _
        );
      },
      w = (e) => {
        let n,
          l,
          i,
          c,
          w,
          x,
          _,
          T,
          v,
          E,
          I,
          P,
          L,
          C,
          A,
          N,
          k = (0, r.c)(55),
          { templates: R, cardWidth: $, interactive: O, onActiveChange: D } = e,
          M = void 0 === $ ? "min(50rem, max(44vw, min(84vw, 20rem)))" : $,
          j = void 0 === O || O,
          U = Math.floor(R.length / 2),
          [B, F] = (0, a.useState)(U),
          [Y, W] = (0, a.useState)(U),
          G = (0, a.useRef)(null),
          H = (0, a.useRef)(null);
        k[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = {}), (k[0] = n))
          : (n = k[0]);
        let K = (0, a.useRef)(n);
        k[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = { amount: 0.2 }), (k[1] = l))
          : (l = k[1]);
        let q = (0, u.useInView)(G, l),
          V = (0, d.useReducedMotion)() ?? !1,
          J = (0, h.useOpenTemplate)(),
          z = R.length,
          X = g(B, Y, z);
        k[2] !== B || k[3] !== z || k[4] !== Y || k[5] !== X
          ? ((i = (e) => g(e, B, z) !== g(e, Y, z) - X),
            (k[2] = B),
            (k[3] = z),
            (k[4] = Y),
            (k[5] = X),
            (k[6] = i))
          : (i = k[6]);
        let Z = i;
        k[7] !== B || k[8] !== z
          ? ((c = (e) => {
              (W(B), F((e + z) % z));
            }),
            (k[7] = B),
            (k[8] = z),
            (k[9] = c))
          : (c = k[9]);
        let Q = c;
        (k[10] !== B || k[11] !== D || k[12] !== R
          ? ((w = () => {
              D?.(R[B]);
            }),
            (x = [B, R, D]),
            (k[10] = B),
            (k[11] = D),
            (k[12] = R),
            (k[13] = w),
            (k[14] = x))
          : ((w = k[13]), (x = k[14])),
          (0, a.useEffect)(w, x),
          k[15] !== B ||
          k[16] !== z ||
          k[17] !== V ||
          k[18] !== Y ||
          k[19] !== R
            ? ((T = () => {
                V ||
                  R.forEach((e, t) => {
                    let r = K.current[e.id],
                      a = g(t, B, z) !== g(t, Y, z) - g(B, Y, z);
                    r &&
                      a &&
                      r.animate(
                        [
                          { opacity: 0 },
                          { opacity: getComputedStyle(r).opacity },
                        ],
                        {
                          duration: 720,
                          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                        },
                      );
                  });
              }),
              (_ = [B, Y, R, z, V]),
              (k[15] = B),
              (k[16] = z),
              (k[17] = V),
              (k[18] = Y),
              (k[19] = R),
              (k[20] = _),
              (k[21] = T))
            : ((_ = k[20]), (T = k[21])),
          (0, a.useEffect)(T, _));
        let ee = j && "[--spot-footer:6.25rem] md:[--spot-footer:4rem]";
        (k[22] !== ee
          ? ((v = (0, p.cls)("relative w-full", ee)), (k[22] = ee), (k[23] = v))
          : (v = k[23]),
          k[24] !== M
            ? ((E = { "--spot-w": M }), (k[24] = M), (k[25] = E))
            : (E = k[25]));
        let et = E;
        return (
          k[26] !== B ||
          k[27] !== z ||
          k[28] !== Q ||
          k[29] !== j ||
          k[30] !== V ||
          k[31] !== q ||
          k[32] !== Z ||
          k[33] !== J ||
          k[34] !== R
            ? ((I = R.map((e, r) => {
                let a = g(r, B, z),
                  n = 0 === a,
                  l = 0.8 ** Math.abs(a),
                  i = 3 >= Math.abs(a);
                return (0, t.jsx)(
                  "button",
                  {
                    ref: (t) => {
                      K.current[e.id] = t;
                    },
                    type: "button",
                    tabIndex: j && i ? 0 : -1,
                    "aria-hidden": !i,
                    "aria-label": n
                      ? `${m.TEMPLATE_SPOTLIGHT.previewLabel} ${e.title}`
                      : `${m.TEMPLATE_SPOTLIGHT.showLabel} ${e.title}`,
                    "aria-current": n,
                    onClick: () => (n ? J(e) : Q(r)),
                    className: (0, p.cls)(
                      "absolute top-0 left-1/2 origin-top text-left cursor-pointer",
                      (!i || !j) && "pointer-events-none",
                    ),
                    style: {
                      width: "var(--spot-w)",
                      marginLeft: "calc(var(--spot-w) / -2)",
                      transition:
                        V || Z(r)
                          ? "none"
                          : `translate ${y}, scale ${y}, opacity ${y}`,
                      translate: `${
                        100 *
                        ((e) => {
                          let t = 0;
                          for (let r = 1; r <= Math.abs(e); r++)
                            t += 0.8 ** (r - 1) / 2 + 0.05 + 0.8 ** r / 2;
                          return Math.sign(e) * t;
                        })(a)
                      }% ${(1 - l) * 0.55 * 100}%`,
                      scale: `${l}`,
                      opacity: i ? (n ? 1 : 0.4) : 0,
                      zIndex: 50 - Math.abs(a),
                    },
                    children: (0, t.jsxs)("div", {
                      className:
                        "button-secondary flex flex-col gap-3 p-3 rounded overflow-hidden",
                      children: [
                        (0, t.jsx)("div", {
                          className: "flex items-center gap-1.5 h-4 px-1",
                          "aria-hidden": !0,
                          children: [0, 1, 2].map(S),
                        }),
                        (0, t.jsx)("div", {
                          className:
                            "relative w-full aspect-16/10 rounded-sm overflow-hidden bg-black/5",
                          children: (0, t.jsx)(b, {
                            src: e.videoSrc ?? "",
                            poster: e.imageSrc,
                            isFocused: n,
                            isPlaying: n && q && !V,
                            progressRef: n ? H : void 0,
                            onEnded: () => Q(B + 1),
                          }),
                        }),
                        j &&
                          (0, t.jsxs)("div", {
                            className:
                              "flex flex-col md:flex-row items-start md:items-center md:justify-between gap-2 md:gap-3 p-2",
                            children: [
                              (0, t.jsx)("span", {
                                className:
                                  "max-w-full text-lg font-medium leading-tight text-black truncate",
                                children: e.title,
                              }),
                              (0, t.jsx)("span", {
                                className:
                                  "button-accent relative shrink-0 flex items-center justify-center w-full md:w-auto h-9 px-4 rounded text-sm font-medium whitespace-nowrap",
                                style: {
                                  opacity: +!!n,
                                  transition: `opacity ${y}`,
                                },
                                "aria-hidden": !0,
                                children: m.TEMPLATE_SPOTLIGHT.useTemplate,
                              }),
                            ],
                          }),
                      ],
                    }),
                  },
                  e.id,
                );
              })),
              (k[26] = B),
              (k[27] = z),
              (k[28] = Q),
              (k[29] = j),
              (k[30] = V),
              (k[31] = q),
              (k[32] = Z),
              (k[33] = J),
              (k[34] = R),
              (k[35] = I))
            : (I = k[35]),
          k[36] !== I
            ? ((P = (0, t.jsx)("div", {
                ref: G,
                className: "relative w-full overflow-hidden",
                style: f,
                "aria-roledescription": "carousel",
                "aria-label": m.TEMPLATE_SPOTLIGHT.ariaLabel,
                children: I,
              })),
              (k[36] = I),
              (k[37] = P))
            : (P = k[37]),
          k[38] !== B || k[39] !== Q || k[40] !== j
            ? ((L =
                j &&
                (0, t.jsxs)("div", {
                  className:
                    "absolute inset-x-0 z-60 mx-auto w-content-width flex items-center justify-between pointer-events-none",
                  style: {
                    top: "calc(((var(--spot-w) - 1.5rem) * 0.625 + 3.25rem + var(--spot-footer, 0px)) / 2)",
                    translate: "0 -50%",
                  },
                  children: [
                    (0, t.jsx)("button", {
                      type: "button",
                      onClick: () => Q(B - 1),
                      "aria-label": m.TEMPLATE_SPOTLIGHT.previousLabel,
                      className:
                        "pointer-events-auto relative flex items-center justify-center h-9 aspect-square px-0 rounded-full text-white bg-black/70 backdrop-blur-md ring-1 ring-inset ring-white/20 shadow-lg hover:bg-black/85 transition-colors cursor-pointer",
                      children: (0, t.jsx)(o.ChevronLeft, {
                        className: "h-4/10 w-auto",
                      }),
                    }),
                    (0, t.jsx)("button", {
                      type: "button",
                      onClick: () => Q(B + 1),
                      "aria-label": m.TEMPLATE_SPOTLIGHT.nextLabel,
                      className:
                        "pointer-events-auto relative flex items-center justify-center h-9 aspect-square px-0 rounded-full text-white bg-black/70 backdrop-blur-md ring-1 ring-inset ring-white/20 shadow-lg hover:bg-black/85 transition-colors cursor-pointer",
                      children: (0, t.jsx)(s.ChevronRight, {
                        className: "h-4/10 w-auto",
                      }),
                    }),
                  ],
                })),
              (k[38] = B),
              (k[39] = Q),
              (k[40] = j),
              (k[41] = L))
            : (L = k[41]),
          k[42] !== v || k[43] !== et || k[44] !== P || k[45] !== L
            ? ((C = (0, t.jsxs)("div", {
                className: v,
                style: et,
                children: [P, L],
              })),
              (k[42] = v),
              (k[43] = et),
              (k[44] = P),
              (k[45] = L),
              (k[46] = C))
            : (C = k[46]),
          k[47] !== B || k[48] !== Q || k[49] !== j || k[50] !== R
            ? ((A =
                j &&
                (0, t.jsx)("div", {
                  className: "flex items-center justify-center gap-1.5",
                  children: R.map((e, r) => {
                    let a = r === B;
                    return (0, t.jsx)(
                      "button",
                      {
                        type: "button",
                        onClick: () => Q(r),
                        "aria-label": `${m.TEMPLATE_SPOTLIGHT.showLabel} ${e.title}`,
                        "aria-current": a,
                        className:
                          "relative overflow-hidden rounded-full bg-black/15 cursor-pointer transition-[width] duration-300 ease-in-out",
                        style: { height: 7, width: a ? 44 : 7 },
                        children:
                          a &&
                          (0, t.jsx)("span", {
                            ref: H,
                            className:
                              "absolute inset-0 rounded-full bg-black origin-left",
                            style: { transform: "scaleX(0)" },
                          }),
                      },
                      e.id,
                    );
                  }),
                })),
              (k[47] = B),
              (k[48] = Q),
              (k[49] = j),
              (k[50] = R),
              (k[51] = A))
            : (A = k[51]),
          k[52] !== C || k[53] !== A
            ? ((N = (0, t.jsxs)("div", {
                className: "flex flex-col items-center gap-4",
                children: [C, A],
              })),
              (k[52] = C),
              (k[53] = A),
              (k[54] = N))
            : (N = k[54]),
          N
        );
      };
    function S(e) {
      return (0, t.jsx)(
        "span",
        { className: "size-2 rounded-full bg-black/15" },
        e,
      );
    }
    function x() {}
    var _ = e.i(942237);
    let T = {
        46: "Create a site for my luxury Swiss watch brand",
        44: "Build a site for my customer support software",
        32: "Make a fun website for my craft soda brand",
        18: "Build a luxury real estate site for villas in Marbella",
        23: "Build a cozy website for Joe's Coffee with a menu",
        26: "Make a car detailing site that books appointments",
        21: "Create a bold portfolio site for my web agency",
        10: "Make a landscaping site that books free estimates",
      },
      v = [
        "coffee-shop",
        "craft-soda-brand",
        "watch-maison",
        "luxury-real-estate",
        "saas-product",
      ].flatMap(
        (e) =>
          _.GALLERY_TEMPLATES.find(
            (t) => t.videoSrc && t.previewUrl.endsWith(`/${e}`),
          ) ?? [],
      );
    e.s(
      [
        "default",
        0,
        () => {
          let e,
            i,
            o,
            s,
            c,
            u,
            d,
            m,
            h,
            p,
            y,
            f = (0, r.c)(22),
            [g, b] = (0, a.useState)(v[Math.floor(v.length / 2)]),
            [S, x] = (0, a.useState)(null),
            _ = T[g.id] ?? g.defaultPrompt;
          f[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = {
                background: "rgba(180, 219, 251, 0.12)",
                border: "1.35px solid #fff",
              }),
              (f[0] = e))
            : (e = f[0]);
          let E = `Example prompt: ${_}`;
          (f[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((i = { background: "#f8faff" }), (f[1] = i))
            : (i = f[1]),
            f[2] !== g.id
              ? ((o = () => x(g.id)), (f[2] = g.id), (f[3] = o))
              : (o = f[3]),
            f[4] !== g.id || f[5] !== _ || f[6] !== o
              ? ((s = (0, t.jsx)(
                  l.default,
                  {
                    text: _,
                    loop: !1,
                    animationSpeed: 45,
                    onComplete: o,
                    className: "text-sm md:text-base text-black truncate",
                  },
                  g.id,
                )),
                (f[4] = g.id),
                (f[5] = _),
                (f[6] = o),
                (f[7] = s))
              : (s = f[7]));
          let I = S === g.id ? "visible" : "hidden";
          return (
            f[8] !== I
              ? ((c = (0, t.jsx)("span", {
                  className: "ml-0.5 h-5 w-[1.5px] shrink-0 animate-pulse",
                  style: { background: "#438ffc", visibility: I },
                  "aria-hidden": !0,
                })),
                (f[8] = I),
                (f[9] = c))
              : (c = f[9]),
            f[10] !== s || f[11] !== c
              ? ((u = (0, t.jsxs)("div", {
                  className: "flex-1 min-w-0 flex items-center",
                  children: [s, c],
                })),
                (f[10] = s),
                (f[11] = c),
                (f[12] = u))
              : (u = f[12]),
            f[13] === Symbol.for("react.memo_cache_sentinel")
              ? ((d = (0, t.jsx)("span", {
                  className:
                    "button button-accent h-7 md:h-8 aspect-square px-0 rounded-full flex items-center justify-center shrink-0",
                  "aria-hidden": !0,
                  children: (0, t.jsx)(n.ArrowUp, {
                    className: "h-1/2 w-1/2",
                    strokeWidth: 1,
                  }),
                })),
                (f[13] = d))
              : (d = f[13]),
            f[14] !== u
              ? ((m = (0, t.jsxs)("div", {
                  className:
                    "flex items-center gap-3 h-11 md:h-14 pl-4 md:pl-5 pr-2 md:pr-3 rounded-[15px]",
                  style: i,
                  children: [u, d],
                })),
                (f[14] = u),
                (f[15] = m))
              : (m = f[15]),
            f[16] !== E || f[17] !== m
              ? ((h = (0, t.jsx)("div", {
                  className:
                    "w-[72%] md:w-[min(32rem,85%)] p-2.5 md:p-3.5 rounded-[15px] backdrop-blur-sm drop-shadow-xl drop-shadow-off-white",
                  style: e,
                  role: "img",
                  "aria-label": E,
                  children: m,
                })),
                (f[16] = E),
                (f[17] = m),
                (f[18] = h))
              : (h = f[18]),
            f[19] === Symbol.for("react.memo_cache_sentinel")
              ? ((p = (0, t.jsx)("div", {
                  className:
                    "w-full [--auth-card-w:58vw] md:[--auth-card-w:min(30rem,34vw)]",
                  children: (0, t.jsx)(w, {
                    templates: v,
                    cardWidth: "var(--auth-card-w)",
                    interactive: !1,
                    onActiveChange: b,
                  }),
                })),
                (f[19] = p))
              : (p = f[19]),
            f[20] !== h
              ? ((y = (0, t.jsxs)("div", {
                  className:
                    "absolute inset-0 z-20 flex flex-col items-center justify-center gap-6 md:gap-10",
                  children: [h, p],
                })),
                (f[20] = h),
                (f[21] = y))
              : (y = f[21]),
            y
          );
        },
      ],
      514967,
    );
  },
  452422,
  (e) => {
    "use strict";
    var t = e.i(617805);
    e.s(["mutate", () => t.j]);
  },
  62889,
  (e) => {
    "use strict";
    e.s([
      "PAYWALL_BENEFITS",
      0,
      [
        { text: "Publish your website in minutes" },
        { text: "Edit anything with AI" },
        { text: "Free domain, or connect your own" },
        { text: "Free secure hosting, SEO done for you" },
      ],
      "PAYWALL_PREVIEW_CONTENT",
      0,
      {
        navbar: {
          logo: "Logo",
          navItems: ["Home", "About", "Contact"],
          ctaButton: "Get Started",
        },
        tag: "Your Website",
        title: "Build stunning websites in minutes with AI",
        description:
          "Transform your ideas into beautiful, functional websites. No coding required. Just describe what you want and watch it come to life. Our AI handles everything from design to deployment, so you can focus on what matters most: your business.",
        primaryButton: "Get Started",
        secondaryButton: "Learn More",
        imageSrc:
          "https://storage.googleapis.com/webild/default/templates/real-estate/hero/hero1.webp",
      },
      "PAYWALL_STRINGS",
      0,
      {
        title: "Unlock your website.",
        buttonLabel: "UNLOCK NOW",
        guarantee: "Cancel anytime. 14-day money-back guarantee",
        guaranteeFrom: (e) =>
          `From ${e}/month. Cancel anytime. 14-day money-back guarantee`,
      },
      "PREVIEW_STATES",
      0,
      {
        buildFailed: {
          title: "Oops. Something went wrong",
          subtitle: "Looks like that didn't go through",
          buttonLabel: "Reload",
          buttonLoadingText: "Reloading",
        },
        buildNotStarted: {
          title: "Your website isn't built yet",
          subtitle: "Your prompt is saved. Generate your website from it.",
          buttonLabel: "Generate",
        },
        moreContextNeeded: {
          title: "Waiting for your reply",
          subtitle: "Check the chat to continue building your website",
        },
        loading: { title: "Spinning up preview" },
        sandboxSleeping: {
          title: "Bob went to sleep due to inactivity.",
          subtitle: "Wake up Bob to resume your project and show the world.",
          buttonLabel: "Wake up Bob",
          buttonLoadingText: "Waking up",
        },
        sandboxUnavailable: {
          title: "This preview is asleep",
          subtitle:
            "The live preview has gone idle. Ask the owner to reopen the project, then reload.",
          buttonLabel: "Reload",
        },
        staticFallback: {
          notice: "This is a saved copy. Page links may not work.",
        },
        errorInIframe: {
          title: "We're having trouble loading your preview",
          subtitle: "Give it another try.",
          buttonLabel: "Try again",
        },
        sandboxCrashed: {
          title: "Something went wrong",
          subtitle: "Your preview hit a hiccup. Bob can sort it out for you.",
          buttonLabel: "Fix",
          buttonLoadingText: "Fixing",
        },
        enterSite: {
          title: "Your website is ready",
          subtitle: "Click anywhere to watch it come to life",
          buttonLabel: "Enter website",
          buildingTitle: "Finishing touches",
        },
        followupActive: {
          title: "A few quick questions",
          subtitle: "Please answer the questions on the left to continue",
        },
      },
    ]);
  },
  156073,
  (e) => {
    "use strict";
    let t = {
        DISCORD: "https://discord.gg/YM9bHzH5uX",
        LINKEDIN: "https://www.linkedin.com/company/webildio",
        X: "https://x.com/webild_io",
        INSTAGRAM: "https://www.instagram.com/webild",
        SUPPORT_EMAIL: "mailto:support@webild.com",
      },
      r = [
        {
          name: "Discord",
          icon: "https://storage.googleapis.com/webild/default/platform/icons/discord.svg",
          url: t.DISCORD,
          type: "image",
        },
        {
          name: "LinkedIn",
          icon: "https://storage.googleapis.com/webild/default/platform/icons/linkedin.svg",
          url: t.LINKEDIN,
          type: "image",
        },
        {
          name: "X",
          icon: "https://storage.googleapis.com/webild/default/platform/icons/x.svg",
          url: t.X,
          type: "image",
        },
        { name: "Instagram", url: t.INSTAGRAM, type: "lucide" },
      ],
      a = [
        { label: "X (Twitter)", href: t.X },
        { label: "LinkedIn", href: t.LINKEDIN },
        { label: "Instagram", href: t.INSTAGRAM },
        { label: "Discord", href: t.DISCORD },
      ];
    e.s(["FOOTER_SOCIAL_LINKS", 0, a, "SOCIAL_LINKS", 0, r, "URLS", 0, t]);
  },
  207371,
  (e) => {
    "use strict";
    let t = (e, t, r, a) => ({
        tierIndex: e,
        credits: t,
        monthlyPriceLabel: `$${r}`,
        yearlyPriceLabel: `$${a}`,
        monthlyPriceCents: Math.round(100 * r),
        yearlyPriceCents: Math.round(100 * a),
        yearlySaveText: `Save $${Math.floor(12 * r - a)}/year`,
      }),
      r = [
        t(0, 150, 24.99, 95.88),
        t(1, 300, 58, 191.88),
        t(2, 600, 116, 383.88),
        t(3, 1200, 232, 767.88),
      ],
      a = [
        t(0, 350, 49.99, 119.88),
        t(1, 700, 97.99, 239.88),
        t(2, 1400, 195.99, 479.88),
        t(3, 2800, 391.99, 959.88),
      ],
      n = [
        t(0, 800, 99.99, 239.88),
        t(1, 1600, 198, 479.88),
        t(2, 3200, 396, 959.88),
        t(3, 6400, 792, 1919.88),
      ];
    e.s([
      "DOLLAR_SIGN_COUNTRIES",
      0,
      [
        "CA",
        "AU",
        "NZ",
        "SG",
        "HK",
        "TW",
        "MX",
        "AR",
        "CL",
        "CO",
        "UY",
        "DO",
        "JM",
        "TT",
        "BS",
        "BB",
        "BZ",
        "FJ",
        "BN",
        "GY",
        "SR",
        "NA",
        "LR",
        "ZW",
      ],
      "EUR_COUNTRIES",
      0,
      [
        "AT",
        "BE",
        "BG",
        "CY",
        "DE",
        "EE",
        "ES",
        "FI",
        "FR",
        "GR",
        "HR",
        "IE",
        "IT",
        "LT",
        "LU",
        "LV",
        "MT",
        "NL",
        "PT",
        "SI",
        "SK",
        "AD",
        "MC",
        "SM",
        "VA",
        "ME",
        "XK",
        "GP",
        "MQ",
        "GF",
        "RE",
        "YT",
        "PM",
        "BL",
        "MF",
      ],
      "FIRST_MONTH_BONUS_CREDITS",
      0,
      { yearly_starter: 100, yearly_pro: 300, yearly_ultra: 500 },
      "LOCAL_CURRENCY_COUNTRIES",
      0,
      { IN: "inr", PK: "pkr", BD: "bdt", ID: "idr", PH: "php", MA: "mad" },
      "LOCAL_PRICING",
      0,
      {
        inr: {
          currency: "INR",
          locale: "en-IN",
          prices: {
            starter: {
              monthly: [699, 1599, 3199, 6499],
              yearly: [2699, 5299, 10599, 21499],
            },
            pro: {
              monthly: [1399, 2699, 5499, 10999],
              yearly: [3399, 6599, 13499, 26899],
            },
            ultra: {
              monthly: [2799, 5499, 11099, 22199],
              yearly: [6699, 13299, 26899, 53799],
            },
          },
        },
        pkr: {
          currency: "PKR",
          locale: "en-PK",
          prices: {
            starter: {
              monthly: [1999, 4599, 9299, 18599],
              yearly: [7699, 15199, 30799, 61599],
            },
            pro: {
              monthly: [3999, 7799, 15699, 31399],
              yearly: [9599, 19099, 38399, 76899],
            },
            ultra: {
              monthly: [7999, 15799, 31699, 63399],
              yearly: [19199, 38299, 76799, 153699],
            },
          },
        },
        bdt: {
          currency: "BDT",
          locale: "en-BD",
          prices: {
            starter: {
              monthly: [799, 1899, 3699, 7399],
              yearly: [3099, 6299, 12199, 24499],
            },
            pro: {
              monthly: [1599, 3099, 6299, 12499],
              yearly: [3799, 7599, 15399, 30599],
            },
            ultra: {
              monthly: [3199, 6299, 12699, 25299],
              yearly: [7699, 15299, 30799, 61299],
            },
          },
        },
        idr: {
          currency: "IDR",
          locale: "id-ID",
          prices: {
            starter: {
              monthly: [119e3, 279e3, 549e3, 1099e3],
              yearly: [459e3, 919e3, 1819e3, 3639e3],
            },
            pro: {
              monthly: [239e3, 469e3, 939e3, 1869e3],
              yearly: [569e3, 1149e3, 2299e3, 4579e3],
            },
            ultra: {
              monthly: [479e3, 949e3, 1899e3, 3789e3],
              yearly: [1149e3, 2299e3, 4599e3, 9179e3],
            },
          },
        },
        php: {
          currency: "PHP",
          locale: "en-PH",
          prices: {
            starter: {
              monthly: [399, 899, 1899, 3699],
              yearly: [1499, 2999, 6299, 12199],
            },
            pro: {
              monthly: [799, 1599, 3099, 6299],
              yearly: [1899, 3899, 7599, 15399],
            },
            ultra: {
              monthly: [1599, 3199, 6299, 12699],
              yearly: [3799, 7799, 15299, 30799],
            },
          },
        },
        mad: {
          currency: "MAD",
          locale: "fr-MA",
          prices: {
            starter: {
              monthly: [69, 159, 319, 639],
              yearly: [259, 529, 1059, 2109],
            },
            pro: {
              monthly: [139, 269, 539, 1089],
              yearly: [329, 659, 1319, 2669],
            },
            ultra: {
              monthly: [279, 549, 1099, 2209],
              yearly: [669, 1329, 2659, 5349],
            },
          },
        },
        usd_low: {
          currency: "USD",
          locale: "en-US",
          prices: {
            starter: {
              monthly: [6.99, 15.99, 31.99, 64.99],
              yearly: [26.99, 52.99, 105.99, 214.99],
            },
            pro: {
              monthly: [13.99, 26.99, 54.99, 109.99],
              yearly: [33.99, 65.99, 134.99, 268.99],
            },
            ultra: {
              monthly: [27.99, 54.99, 110.99, 221.99],
              yearly: [66.99, 132.99, 268.99, 537.99],
            },
          },
        },
        eur: {
          currency: "EUR",
          locale: "en-IE",
          prices: {
            starter: {
              monthly: [22.99, 52, 104, 208],
              yearly: [89.88, 179.88, 359.88, 719.88],
            },
            pro: {
              monthly: [45.99, 87.99, 175.99, 351.99],
              yearly: [107.88, 215.88, 431.88, 863.88],
            },
            ultra: {
              monthly: [89.99, 179, 358, 716],
              yearly: [215.88, 431.88, 863.88, 1727.88],
            },
          },
        },
      },
      "LOW_INCOME_COUNTRIES",
      0,
      [
        "AF",
        "AO",
        "BD",
        "BF",
        "BJ",
        "CD",
        "CG",
        "CI",
        "CM",
        "DJ",
        "DZ",
        "EG",
        "ER",
        "ET",
        "GH",
        "GM",
        "ID",
        "IN",
        "KE",
        "KH",
        "LA",
        "LK",
        "LR",
        "LY",
        "MA",
        "MG",
        "ML",
        "MM",
        "MW",
        "MZ",
        "NE",
        "NG",
        "NP",
        "PH",
        "PK",
        "RW",
        "SD",
        "SL",
        "SN",
        "SO",
        "SS",
        "SY",
        "TD",
        "TG",
        "TL",
        "TN",
        "TZ",
        "UG",
        "VN",
        "YE",
        "ZM",
        "ZW",
      ],
      "ORIGINAL_MONTHLY_PRICES",
      0,
      {
        monthly_base: "$16",
        monthly_base_16: "$16",
        yearly_base: "$16",
        yearly_base_16: "$16",
        monthly_starter: "$24.99",
        yearly_starter: "$24.99",
        monthly_pro: "$49.99",
        yearly_pro: "$49.99",
        monthly_ultra: "$99.99",
        yearly_ultra: "$99.99",
      },
      "PLAN_FEATURES",
      0,
      {
        Starter: [
          "Publish your website in minutes",
          "Edit anything with AI",
          "Free domain, or connect your own",
          "Free secure hosting, SEO done for you",
          'Remove "Built with Webild" badge',
          "AI image generation",
          "Built-in contact forms",
        ],
        Pro: [
          "2x the credits of Starter",
          "Faster, more powerful AI",
          "Premium templates",
          "3D Mode for award-level sites",
          "Advanced animations & interactions",
          "Track website analytics",
          "Priority support",
        ],
        Business: [
          "5x the credits of Starter",
          "Unlimited websites",
          "Transfer websites and export code",
          "Ideal for ambitious businesses and agencies",
          "Fastest generation queue",
          "Early access to new features",
          "Personal support",
        ],
      },
      "PLAN_FEATURES_INHERIT",
      0,
      { Pro: "Starter", Business: "Pro" },
      "PLAN_TIERS",
      0,
      {
        free: 0,
        monthly_base: 1,
        monthly_base_16: 1,
        yearly_base: 1,
        yearly_base_16: 1,
        monthly_starter: 2,
        yearly_starter: 2,
        monthly_pro: 3,
        yearly_pro: 3,
        monthly_ultra: 4,
        yearly_ultra: 4,
      },
      "PRICING_ANIMATION_CONSTANTS",
      0,
      { BORDER_RADIUS: "9999px", DURATION: 3e3, CLOSE_ANIMATION_DELAY: 300 },
      "PRO_TIERS",
      0,
      a,
      "STARTER_TIERS",
      0,
      r,
      "TIERS_BY_PLAN_ID",
      0,
      {
        monthly_starter: r,
        yearly_starter: r,
        monthly_pro: a,
        yearly_pro: a,
        monthly_ultra: n,
        yearly_ultra: n,
      },
      "ULTRA_TIERS",
      0,
      n,
    ]);
  },
  241805,
  (e) => {
    "use strict";
    e.s([
      "HEADLINE_LABEL",
      0,
      "Build 3D, Animated, Interactive, Storytelling Websites",
      "HEADLINE_PREFIX",
      0,
      "Build",
      "HEADLINE_SUFFIX",
      0,
      "Websites",
      "HEADLINE_WORDS",
      0,
      ["3D", "Animated", "Interactive", "Storytelling"],
      "PLACEHOLDER_MESSAGES",
      0,
      [
        "Create a high-converting website for my AI agency",
        "Build a landing page for my ecommerce skincare brand that drives sales",
        "Make a professional website for my fencing business",
        "Create a premium website for my website development agency",
        "Build a website for my italian restaurant with modern design",
      ],
      "SOCIAL_PROOF_AVATARS",
      0,
      [
        "https://storage.googleapis.com/webild/default/platform/profile3.webp",
        "https://storage.googleapis.com/webild/default/platform/Brody%20Prof.jpg",
        "https://storage.googleapis.com/webild/default/platform/Moko%20Prof.jpg",
      ],
      "SOCIAL_PROOF_TEXT",
      0,
      "Trusted by 250k+ users",
      "THREE_D_MODE_LABEL",
      0,
      "3D Mode",
      "THREE_D_MODE_TOOLTIP",
      0,
      "Award-level sites with 3D, motion and scroll storytelling",
    ]);
  },
  668601,
  (e) => {
    "use strict";
    var t = e.i(104046);
    let r = "webild-first-touch",
      a = "webild-first-touch-sent",
      n = new Set([
        "AT",
        "BE",
        "BG",
        "HR",
        "CY",
        "CZ",
        "DK",
        "EE",
        "FI",
        "FR",
        "DE",
        "GR",
        "HU",
        "IE",
        "IT",
        "LV",
        "LT",
        "LU",
        "MT",
        "NL",
        "PL",
        "PT",
        "RO",
        "SK",
        "SI",
        "ES",
        "SE",
        "IS",
        "LI",
        "NO",
        "GB",
        "CH",
      ]),
      l = null,
      i = !1,
      o = null,
      s = (e) => {
        try {
          return localStorage.getItem(e);
        } catch {
          return null;
        }
      },
      c = (e, t) => {
        try {
          localStorage.setItem(e, t);
        } catch {
          return;
        }
      },
      u = async ({ refresh: e = !1 } = {}) => {
        let t = o && (await o);
        if (t && !e && Date.now() - t.fetchedAt < 3e6) return t;
        let r = fetch("/api/geo", { cache: "no-store" })
          .then((e) => (e.ok ? e.json() : null))
          .then((e) => ({
            country: e?.country ?? null,
            pricingToken: e?.pricingToken ?? null,
            fetchedAt: Date.now(),
          }))
          .catch(() => ({
            country: null,
            pricingToken: null,
            fetchedAt: Date.now(),
          }));
        return ((o = r), r);
      },
      d = () => u().then(({ country: e }) => e),
      m = (e, t) => "accepted" === e || ("declined" !== e && !!t && !n.has(t)),
      h = () => {
        let e = s(r);
        if (!e) return null;
        try {
          return JSON.parse(e);
        } catch {
          return null;
        }
      },
      p = async (e) => {
        if (h()) return;
        if (!l) {
          let e = new URLSearchParams(window.location.search);
          l = {
            referrerHost: (() => {
              try {
                let e = document.referrer
                  ? new URL(document.referrer).host
                  : "";
                return e && e !== window.location.host ? e : null;
              } catch {
                return null;
              }
            })(),
            landingPath: window.location.pathname,
            utmSource: e.get("utm_source"),
            utmMedium: e.get("utm_medium"),
            utmCampaign: e.get("utm_campaign"),
            utmContent: e.get("utm_content"),
            utmTerm: e.get("utm_term"),
            gclid: e.has("gclid"),
            fbclid: e.has("fbclid"),
            country: null,
            lang: navigator.language ?? null,
            device: window.matchMedia("(max-width: 767px)").matches
              ? "mobile"
              : window.matchMedia("(max-width: 1023px)").matches
                ? "tablet"
                : "desktop",
            screenW: window.screen.width,
            firstVisitAt: new Date().toISOString(),
          };
        }
        let t = await d();
        ((l = { ...l, country: t }), m(e, t) && c(r, JSON.stringify(l)));
      },
      y = async (e) => {
        let r = await d(),
          n = m(e, r);
        if (i || (n && s(a))) return;
        let o = h() ?? l;
        o &&
          ((i = !0),
          n && c(a, "1"),
          (0, t.trackWebEvent)("web.attribution", {
            ...o,
            country: o.country ?? r,
          }));
      };
    e.s([
      "captureFirstTouch",
      0,
      p,
      "getVisitorCountry",
      0,
      d,
      "getVisitorGeo",
      0,
      u,
      "sendFirstTouchOnce",
      0,
      y,
    ]);
  },
  757957,
  (e) => {
    "use strict";
    var t = e.i(207371),
      r = e.i(668601),
      a = e.i(357197);
    let n = (e) => {
        let r = e?.toLowerCase();
        return r && "usd_low" !== r && r in t.LOCAL_PRICING ? r : null;
      },
      l = {
        en: "en-IE",
        es: "es-ES",
        fr: "fr-FR",
        it: "it-IT",
        "pt-BR": "pt-PT",
        "pt-PT": "pt-PT",
        de: "de-DE",
      },
      i = (e, r) =>
        t.LOCAL_PRICING[e].prices[r.replace(/^(monthly|yearly)_/, "")] ?? null,
      o = (e, t) => {
        let r = i(e, t);
        return r ? (t.startsWith("yearly_") ? r.yearly : r.monthly) : null;
      },
      s = (e) => {
        let { locale: r, currency: n } = t.LOCAL_PRICING[e],
          i = 2 * ("USD" === n || "EUR" === n);
        return {
          locale: "EUR" === n ? l[(0, a.getPricingLang)()] : r,
          format: {
            style: "currency",
            currency: n,
            minimumFractionDigits: i,
            maximumFractionDigits: i,
          },
        };
      },
      c = (e) => Math.round((e / 12) * 100) / 100,
      u = (e, t) => Math.floor((1 - t / e) * 100),
      d = async () => {
        let { country: e, pricingToken: a } = await (0, r.getVisitorGeo)();
        return a && e
          ? t.LOW_INCOME_COUNTRIES.includes(e)
            ? (t.LOCAL_CURRENCY_COUNTRIES[e] ?? "usd_low")
            : t.EUR_COUNTRIES.includes(e)
              ? "eur"
              : null
          : null;
      },
      m = async (e) => {
        let t =
          (await (0, r.getVisitorGeo)()).pricingToken ??
          (await (0, r.getVisitorGeo)({ refresh: !0 })).pricingToken;
        if (e && !t) throw Error("Local pricing token unavailable");
        return t ?? void 0;
      };
    e.s([
      "LOCAL_PRICING_ENABLED",
      0,
      !0,
      "formatAmount",
      0,
      (e, r, a = !1) => {
        let l = (r || "usd").toUpperCase();
        if ("USD" === l) return `$${(e / 100).toFixed(2)}${a ? " USD" : ""}`;
        let i = n(l);
        return new Intl.NumberFormat(i ? t.LOCAL_PRICING[i].locale : "en-US", {
          style: "currency",
          currency: l,
        }).format(e / 100);
      },
      "formatLocal",
      0,
      (e, t) => {
        let { locale: r, format: a } = s(e);
        return new Intl.NumberFormat(r, a).format(t);
      },
      "getCheckoutPricingToken",
      0,
      m,
      "getLocalMonthlyPrice",
      0,
      (e, t, r = 0) => i(e, t)?.monthly[r] ?? null,
      "getLocalNumberFormat",
      0,
      s,
      "getLocalPrice",
      0,
      (e, t, r = 0) => o(e, t)?.[r] ?? null,
      "getLocalTierPrices",
      0,
      o,
      "getMaxYearlySaving",
      0,
      (e) =>
        Math.max(
          ...Object.values(t.LOCAL_PRICING[e].prices).map(
            ({ monthly: e, yearly: t }) => u(e[0], c(t[0])),
          ),
        ),
      "getVisitorLocalCurrency",
      0,
      d,
      "getYearlyMonthly",
      0,
      c,
      "isLowIncomeRegion",
      0,
      (e) => !!e && "eur" !== e,
      "subscriptionLocalCurrency",
      0,
      (e) => {
        let r = e?.priceRegion;
        return r && r in t.LOCAL_PRICING ? r : n(e?.currency);
      },
      "toLocalCurrency",
      0,
      n,
      "yearlySavingPercent",
      0,
      u,
    ]);
  },
  268592,
  (e) => {
    "use strict";
    var t = e.i(271645),
      r = e.i(84958);
    let a = (e) => {
      let t = setInterval(e, 6e4);
      return (
        document.addEventListener("visibilitychange", e),
        () => {
          (clearInterval(t),
            document.removeEventListener("visibilitychange", e));
        }
      );
    };
    e.s([
      "useDealName",
      0,
      () => (0, t.useSyncExternalStore)(a, r.getDealName, r.getUtcDealName),
    ]);
  },
  545642,
  (e) => {
    "use strict";
    var t = e.i(500932),
      r = e.i(283599),
      a = e.i(757957);
    e.s([
      "useLocalPricing",
      0,
      () => {
        let e,
          n,
          l = (0, t.c)(4);
        l[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = { revalidateOnFocus: !1, revalidateOnReconnect: !1 }),
            (l[0] = e))
          : (e = l[0]);
        let { data: i, isLoading: o } = (0, r.default)(
            a.LOCAL_PRICING_ENABLED ? "visitor-local-pricing" : null,
            a.getVisitorLocalCurrency,
            e,
          ),
          s = i ?? null;
        return (
          l[1] !== o || l[2] !== s
            ? ((n = { localCurrency: s, isResolving: o }),
              (l[1] = o),
              (l[2] = s),
              (l[3] = n))
            : (n = l[3]),
          n
        );
      },
    ]);
  },
  119140,
  (e) => {
    "use strict";
    var t = e.i(500932),
      r = e.i(271645),
      a = e.i(268592);
    let n = (e) => e.toString().padStart(2, "0");
    e.s([
      "useDealCountdown",
      0,
      (e) => {
        let l,
          i,
          o,
          s,
          c = (0, t.c)(9),
          u = (0, a.useDealName)(),
          [d, m] = (0, r.useState)(null),
          h = (void 0 === e || e) && !!u;
        (c[0] !== h
          ? ((l = () => {
              if (!h) return;
              let e = () => {
                let e, t, r;
                return m(
                  ((t = new Date((e = new Date()))).setHours(24, 0, 0, 0),
                  {
                    hours: Math.floor((r = t.getTime() - e.getTime()) / 36e5),
                    minutes: Math.floor((r % 36e5) / 6e4),
                    seconds: Math.floor((r % 6e4) / 1e3),
                  }),
                );
              };
              e();
              let t = setInterval(e, 1e3);
              return (
                document.addEventListener("visibilitychange", e),
                () => {
                  (clearInterval(t),
                    document.removeEventListener("visibilitychange", e));
                }
              );
            }),
            (i = [h]),
            (c[0] = h),
            (c[1] = l),
            (c[2] = i))
          : ((l = c[1]), (i = c[2])),
          (0, r.useEffect)(l, i));
        let p = h ? d : null;
        c[3] !== p
          ? ((o = p ? `${p.hours}h ${n(p.minutes)}m ${n(p.seconds)}s` : null),
            (c[3] = p),
            (c[4] = o))
          : (o = c[4]);
        let y = o;
        return (
          c[5] !== u || c[6] !== y || c[7] !== p
            ? ((s = {
                dealName: u,
                shortLeft: y,
                timeLeft: p,
                formatNumber: n,
              }),
              (c[5] = u),
              (c[6] = y),
              (c[7] = p),
              (c[8] = s))
            : (s = c[8]),
          s
        );
      },
    ]);
  },
  965961,
  (e) => {
    "use strict";
    var t = e.i(500932),
      r = e.i(283599),
      a = e.i(207371),
      n = e.i(668601);
    e.s([
      "useUsdLabel",
      0,
      () => {
        let e,
          l,
          i,
          o = (0, t.c)(6);
        o[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = { revalidateOnFocus: !1, revalidateOnReconnect: !1 }),
            (o[0] = e))
          : (e = o[0]);
        let { data: s } = (0, r.default)(
            "visitor-country",
            n.getVisitorCountry,
            e,
          ),
          c = s && a.DOLLAR_SIGN_COUNTRIES.includes(s) ? "US" : "";
        o[1] !== c
          ? ((l = (e) => (c && e.startsWith("$") ? `${c}${e}` : e)),
            (o[1] = c),
            (o[2] = l))
          : (l = o[2]);
        let u = l;
        return (
          o[3] !== u || o[4] !== c
            ? ((i = { usdPrefix: c, usdLabel: u }),
              (o[3] = u),
              (o[4] = c),
              (o[5] = i))
            : (i = o[5]),
          i
        );
      },
    ]);
  },
  703938,
  (e) => {
    "use strict";
    var t = e.i(942237),
      r = e.i(757957);
    let a = (e) =>
        null === e
          ? ""
          : new Date(e).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            }),
      n = ({ nextPayment: e, plan: t }) => a(e ? 1e3 * e.at : t.periodEnd),
      l = (e) =>
        new Date(e).toLocaleDateString("en-US", {
          month: "short",
          year: "numeric",
        }),
      i = (e) => (1 === e ? "1 month" : `${e} months`),
      o = "You're on the Free plan while paused",
      s = (e) =>
        0 === e.sites.total
          ? []
          : e.sites.live > 0 && !e.afterCancel.sitesGoOffline
            ? ["Your sites stay live"]
            : ["Your projects stay saved"],
      c = (e, t) => (0, r.formatAmount)(e, t).replace(/[.,]00(?=\D*$)/, ""),
      u = (e, t) => a(e.pauseResumesAt?.[t - 1] ?? e.plan.periodEnd),
      d = [
        { label: "Realistic 3D", need: "media" },
        { label: "Cinematic video", need: "media" },
        { label: "Booking or payments", need: "team" },
        { label: "Online shop", need: "team" },
        { label: "Export code or hand over to a client", need: "export" },
        { label: "Another language or right-to-left", need: "language" },
        { label: "Something else", need: "team" },
      ],
      m = [
        {
          key: "video",
          label: "Scroll video",
          description: "A video that plays as visitors scroll",
          placeholder: "e.g. a video of our kitchen",
        },
        {
          key: "object",
          label: "A 3D object",
          description: "Turns and moves on the page",
          placeholder: "e.g. a 3D cake that turns as you scroll",
        },
        {
          key: "upload",
          label: "Your own 3D model",
          description: "Send us your file and we'll help you add it",
          placeholder: "e.g. show it at the top of the page",
        },
      ],
      h = t.TEMPLATES_DATA.find(({ title: e }) => "Detailing Studio" === e),
      p = {
        continueToCancel: "Continue to cancel",
        keepPlan: "Keep my plan",
        seeFix: "See my fix",
        recap: {
          eyebrow: "Your Webild so far",
          title: "Before you go, here's what you've built",
          titleNoProject: "Before you go, here's what you have",
          text: (e) =>
            `If you cancel, your plan won't renew${e && ` on ${e}`}.`,
          sitesBuilt: (e) => (1 === e ? "website built" : "websites built"),
          sitesLive: (e) => (1 === e ? "site live" : "sites live"),
          creditsLeft: "credits left",
          liveDetails: (e) =>
            [
              "Live",
              null !== e.visits30d &&
                `${e.visits30d.toLocaleString("en-US")} visits this month`,
              e.domainRenewsAt && `domain renews ${l(e.domainRenewsAt)}`,
            ]
              .filter(Boolean)
              .join(" · "),
          ifYouCancel: "If you cancel",
          checks: (e) =>
            e.plan.periodEnd
              ? [
                  `Your plan and credits stay active until ${a(e.plan.periodEnd)}`,
                ]
              : ["You stay on the Free plan", "Billing doesn't start again"],
          losses: (e) => [
            ...(e.plan.periodEnd
              ? ["After that, editing and new builds are locked"]
              : []),
            ...(e.afterCancel.sitesGoOffline && e.liveSite
              ? ["Your live site goes offline"]
              : []),
          ],
        },
        reason: {
          eyebrow: "Quick question",
          title: "What didn't work for you?",
          text: "Pick the closest one. We'll try to fix it, and you can still cancel.",
          primary: "Show me a fix",
          primaryOther: "Continue",
          otherPlaceholder: "Tell us in a sentence",
        },
        detail: {
          eyebrow: "One more question",
          generic: {
            title: "What should feel different?",
            text: "Pick all that apply.",
            linkLabel: "Got a site you love?",
            linkPlaceholder: "https://",
            linkHint: "Optional. Paste any website or Instagram page.",
          },
          info: {
            title: "What should we fix?",
            text: "Pick all that apply. We'll fix every one of them.",
            fieldLabel: "Anything else?",
            placeholder: "e.g. we only do residential cleaning, not commercial",
          },
          need: {
            title: "What did you need?",
            text: "Pick one and we'll help.",
            fieldLabel: "Describe it in a sentence (optional)",
            placeholder: "What should it do on your site?",
            primary: "Continue",
          },
        },
        styles: {
          eyebrow: "On us",
          title: "Try 3 completely different styles, on us",
          text: (e) =>
            `Three styles ${e.sites.total > 0 ? "picked for your kind of business" : "to choose from"}. Keep the one you like, or none.`,
          checks: [
            "Customize everything after it's built",
            "Your current site stays untouched",
          ],
          primary: "Show me 3 new styles",
          pickedFor: (e) => `Picked for ${e}`,
        },
        rebuild: {
          eyebrow: "Personal help, on us",
          title: "Our team will rebuild it with your details",
          text: "Someone on our team does it for you within 24 hours. We'll email you if anything is missing.",
          listLabel: "What we'll fix",
          primary: "Rebuild with my details",
        },
        change: {
          eyebrow: "Personal help from our team",
          title: "Tell us the change, we'll make it for you",
          text: "A person on our team makes it within 24 hours and emails you when it's done.",
          fieldLabel: "What should change?",
          placeholder:
            "Make the first photo bigger and move the booking button to the top",
          primary: "Make this change for me",
        },
        creditsBack: (e) => `+${e.toLocaleString("en-US")} credits`,
        creditsBackText: "back in your account",
        need: {
          eyebrow: "What's possible",
          teamEyebrow: "Personal help from our team",
          mediaTitle: "Your site can do this too",
          mediaText:
            "Pick one, and someone on our team will personally help you add it.",
          mediaExample: "Example of a scroll video",
          describeLabel: "Describe it (optional)",
          teamTitle: "Tell us what you need",
          teamText: "Someone on our team will personally help you with it.",
          teamChecks: [
            "A real person, not a bot",
            "First email within 24 hours",
          ],
          teamPlaceholder: "e.g. customers book a time slot and pay online",
          teamPrimary: "Get personal help",
          exportTitle: "Take your site with you",
          exportTextReady:
            "Download the full code and host it anywhere or hand it to a client.",
          exportTextLocked:
            "The Business plan includes the full code, ready to host anywhere or hand to a client.",
          exportPrimary: "Export my code",
          exportLoading: "Preparing your code",
          exportLocked: "See the Business plan",
          languageTitle: "Your site in any language",
          languageText:
            "Tell Webild the language and it rewrites your whole site.",
          languageLabel: "Which language?",
          languagePlaceholder: "e.g. Arabic",
          languagePrimary: "Translate my site",
          languagePrompt: (e) => `Translate my whole website to ${e}.`,
        },
        options: {
          doneEyebrow: "For a finished site",
          doneTitle: (e) => `Your site is done. Pay only ${e} a month`,
          doneTitlePause: "Done for now? Pause your plan",
          doneText:
            "Hosting only is for a site you don't need to edit. Upgrade again anytime for your next project.",
          hostingText:
            "Change your domain, hide the Webild badge. Editing is locked",
          doneTextPause: "Take a break and come back for your next project.",
          pauseText: (e) =>
            `Works until ${a(e.plan.periodEnd)}, no charge until ${u(e, 3)}. ${o}`,
          costPauseText: (e) =>
            `Works until ${a(e.plan.periodEnd)}, then the pause starts. ${o}`,
          costEyebrow: "Lighter options",
          costTitle: "Pay less each month",
          costText: (e) =>
            e.sites.total > 0
              ? "Pick what fits. Your projects stay saved."
              : "Pick what fits.",
          startsOn: (e, t) => `${e}, from ${t}`,
        },
        launch: {
          eyebrow: "Let's get you live",
          title: "Go live in 10 minutes",
          text: "Your site is almost ready. Three steps and it's on the internet.",
          steps: [
            { title: "Review your homepage", text: "About 2 minutes" },
            { title: "Connect your domain", text: "About 5 minutes" },
            { title: "Publish", text: "One click" },
          ],
          pause: "Not now? Pause instead",
          primary: "Start my 10-minute launch",
          ready: "Ready to publish",
        },
        pause: {
          eyebrow: "Before you decide",
          title: "Not sure yet? Pause instead",
          text: `Take a break and come back when you're ready. ${o}.`,
          checks: (e, t) => [
            `Your plan works until ${a(e.plan.periodEnd)}`,
            `No charge until ${u(e, t)}`,
            ...s(e),
          ],
          primary: (e) => `Pause for ${i(e)}`,
          pausedUntil: (e, t) => `Pause until ${u(e, t)}`,
        },
        confirm: {
          eyebrow: "Please confirm",
          title: "Cancel your plan?",
          text: (e) => `Here's exactly what changes${e && ` on ${e}`}.`,
          losses: (e) => [
            ...(e.creditsExpiring > 0
              ? [
                  `${e.creditsExpiring.toLocaleString("en-US")} plan credits expire`,
                ]
              : []),
            ...(e.freeMonthsLost > 0
              ? [`You lose your ${e.freeMonthsLost} free months`]
              : []),
            e.plan.periodEnd
              ? 0 === e.sites.total
                ? "New builds are locked"
                : 1 === e.sites.total
                  ? "Editing and new builds lock on your website"
                  : `Editing and new builds lock on your ${e.sites.total} websites`
              : "Your paused plan doesn't start again",
            ...(e.afterCancel.sitesGoOffline && e.liveSite
              ? [
                  `${e.liveSite.domain} goes offline${e.liveSite.domainRenewsAt ? ` (the domain stays yours until ${l(e.liveSite.domainRenewsAt)})` : ""}`,
                ]
              : []),
            ...(e.afterCancel.projectsDeletedAfterDays && e.sites.total > 0
              ? [
                  `Unpublished projects are deleted after ${e.afterCancel.projectsDeletedAfterDays} days without activity`,
                ]
              : []),
          ],
          understand: "I understand what changes when my plan ends",
          cancel: "Cancel my plan",
          cancelling: "Cancelling",
          endsOn: (e) => (e ? `Plan ends ${e}` : "Free plan"),
        },
        deal: {
          thankYouEyebrow: "Before you go, a thank-you",
          lastChanceEyebrow: "One last thing",
          title: (e, t) => {
            let r = e.freeMonths
              ? `${e.freeMonths} free months`
              : `${e.percentOff}% off for ${i(e.months ?? 1)}`;
            return t
              ? `Wait. ${r}, plus ${e.credits.toLocaleString("en-US")} credits`
              : `Stay and get ${r}, plus ${e.credits.toLocaleString("en-US")} bonus credits`;
          },
          text: (e, t) => {
            let r = t
              ? "Our biggest offer. You'll only see this offer here."
              : "A thank-you for building with us.";
            return e.freeMonths
              ? `${r} Nothing to pay today, and the credits land in your account right now.`
              : `${r} The discount applies automatically and the credits land in your account right now.`;
          },
          percentOff: (e) => `${e}% off`,
          nextMonths: (e) =>
            1 === e ? "your next month" : `your next ${e} months`,
          freeMonths: (e) => `+${i(e)}`,
          freeMonthsText: "free, added to your plan",
          credits: (e) => `+${e.toLocaleString("en-US")}`,
          creditsText: "bonus credits, today",
          checks: (e, t) => {
            let r = c(e.newAmount, t.currency),
              n = c(t.amount, t.currency);
            return e.freeMonths
              ? [
                  ...(e.newPeriodEnd
                    ? [`Your plan runs until ${a(e.newPeriodEnd)}`]
                    : []),
                  `${e.percentOff}% off your renewal: ${r} instead of ${n}`,
                  "Keep all your projects and credits",
                ]
              : [
                  `${r} a month instead of ${n}`,
                  "Applied automatically, no code needed",
                  "Cancel anytime after, nothing else changes",
                ];
          },
          claim: (e) =>
            `Claim ${e.freeMonths ? `${e.freeMonths} free months` : `${e.percentOff}% off`} + ${e.credits.toLocaleString("en-US")} credits`,
          noThanks: "No thanks, cancel my plan",
        },
        cancelled: {
          eyebrow: "Done",
          title: "Your plan is cancelled",
          text: (e) =>
            `${e ? `Everything stays active until ${e}` : "You stay on the Free plan"}. Change your mind? Resume with one click at the same price.`,
          checks: (e, t) => [
            ...(t ? [`Confirmation email sent to ${t}`] : []),
            ...(e.afterCancel.projectsDeletedAfterDays && e.sites.total > 0
              ? [
                  `Your projects are kept for ${e.afterCancel.projectsDeletedAfterDays} days after your plan ends`,
                ]
              : []),
            "Resume anytime from Settings, Plans and Billings",
          ],
          fieldLabel: "What would bring you back? (optional)",
          placeholder: "One sentence helps us more than you'd think",
          done: "Done",
          resume: "Resume my plan",
          resuming: "Resuming",
        },
        accepted: {
          eyebrow: "You're all set",
          giftTitle: "Plus, a thank-you for staying",
          useBefore: (e) => `Use them before ${e}`,
          backToBuilding: "Back to building",
          openSite: "Open my site",
          startLaunch: "Start my launch",
          pickStyle: "Pick one to build it",
        },
        errors: {
          claim: "Couldn't apply this offer. Please try again.",
          alreadyClaimed: "You've already claimed an offer on this plan.",
          cancel: "Couldn't cancel your plan. Please try again.",
          resume: "Couldn't resume your plan. Please try again.",
        },
      },
      y = (e, t) => e.find((e) => e.step === t && "done" === e.status)?.data,
      f = (e, t) =>
        e
          .filter((e) => e.step === t && "done" === e.status)
          .reduce((e, t) => e + Number(t.data?.credits ?? 0), 0),
      g = (e) => {
        let t = y(e, "free_months"),
          r = y(e, "discount"),
          a = f(e, "credits");
        return [
          ...(t ? [`${t.months} free months`] : []),
          ...(r
            ? [
                r.months
                  ? `${r.percent}% off your next ${i(Number(r.months))}`
                  : `${r.percent}% off your renewal`,
              ]
            : []),
          ...(a ? [`${a.toLocaleString("en-US")} bonus credits`] : []),
        ];
      },
      b = (e) =>
        e.length > 1
          ? `${e.slice(0, -1).join(", ")} and ${e[e.length - 1]}`
          : (e[0] ?? ""),
      w = (e, t, r) => {
        let n = y(t, "plan_change"),
          l = n ? c(Number(n.amount), String(n.currency)) : null,
          i = n?.effectiveAt ? a(String(n.effectiveAt)) : null;
        return {
          title: `You're switching to ${e}`,
          text:
            l && i
              ? `From ${i}, you pay ${l} a month.`
              : "We're setting this up for you now.",
          checks: r,
          visualTitle: i ? `${e}, from ${i}` : e,
        };
      };
    e.s([
      "CANCEL_NEEDS",
      0,
      d,
      "CANCEL_REASONS",
      0,
      [
        {
          key: "generic",
          label: "It looked generic",
          description: "Like a template, not my brand",
        },
        {
          key: "wrong_info",
          label: "It got my business wrong",
          description: "Details, reviews or contact info",
        },
        {
          key: "ignored_info",
          label: "It ignored my info",
          description: "My link, logo or photos are missing",
        },
        {
          key: "edits_failed",
          label: "My edits didn't work",
          description: "I need something changed",
        },
        {
          key: "cant_do",
          label: "I need something more",
          description: "3D, video, booking, shop, export",
        },
        {
          key: "one_site",
          label: "I only needed one site",
          description: "The project is done",
        },
        {
          key: "no_time",
          label: "I didn't have time",
          description: "Never got to finish or publish",
        },
        {
          key: "cost",
          label: "It costs more than it's worth",
          description: "Price, credits or yearly charge",
        },
        {
          key: "other",
          label: "Something else",
          description: "Tell us in a sentence",
        },
      ],
      "CANCEL_SCREENS",
      0,
      p,
      "INFO_PARTS",
      0,
      [
        { label: "Reviews or testimonials", callout: "Your real reviews" },
        { label: "Email or phone", callout: "Your email and phone" },
        { label: "Services or prices", callout: "Your services and prices" },
        { label: "Add my logo", callout: "Your logo" },
        { label: "Add my photos", callout: "Your photos" },
        {
          label: "Use my website or Instagram",
          callout: "Your website or Instagram",
        },
        { label: "Language", callout: "Your language" },
      ],
      "MEDIA_OPTIONS",
      0,
      m,
      "MEDIA_TEMPLATE",
      0,
      h,
      "STYLE_PARTS",
      0,
      [
        { label: "The layout" },
        { label: "The images" },
        { label: "The words" },
        { label: "Colors and fonts" },
        { label: "The whole thing" },
      ],
      "acceptedCopy",
      0,
      (e, t, r, l) => {
        let u = f(t, "credits_back"),
          d = u ? [`${u.toLocaleString("en-US")} credits added back`] : [];
        switch (e) {
          case "new_styles":
            return {
              title: "Your 3 new styles are ready to build",
              text: f(t, "build_credits")
                ? "The credits for all three are in your account."
                : "Pick a style to start building.",
              checks: r.sites.total ? ["Your current site stays as it is"] : [],
              visualTitle: "Your 3 new styles",
            };
          case "rebuild_facts":
            return {
              title: "Your rebuild is on its way",
              text: "Someone on our team does it for you within 24 hours. We'll email you if anything is missing.",
              checks: d,
              visualTitle: "Rebuild in review",
            };
          case "make_change":
            return {
              title: "Your change is on its way",
              text: "Our team will make it and email you within 24 hours.",
              checks: d,
              visualTitle: "Change requested",
            };
          case "editor_request":
            return {
              title: "Your request is ready to build",
              text: "Open your site and press send. Your request is already in the chat.",
              checks: [],
              visualTitle: "Ready to build",
            };
          case "ask_team":
            return {
              title: "Your request is with our team",
              text: "Someone on our team will personally help you. We'll email you within 24 hours.",
              checks: ["Reply to that email with any files or details"],
              visualTitle: "Request sent",
            };
          case "go_live":
            return {
              title: "Let's get you live",
              text: "Open your site to start. About 10 minutes to go.",
              checks: [],
              visualTitle: p.launch.ready,
            };
          case "hosting_only": {
            let e = w("Hosting only", t, [
              "Connect or change your domain",
              "Hide the Webild badge",
              "Upgrade anytime for your next project",
            ]);
            return y(t, "plan_change")?.effectiveAt
              ? { ...e, text: `${e.text} Editing locks the same day.` }
              : e;
          }
          case "switch_starter":
            return w("Starter monthly", t, ["Cancel anytime"]);
          case "pause": {
            let e = y(t, "pause")?.resumesAt,
              n = e ? a(String(e)) : null;
            return {
              title: "Your pause is set",
              text: `Your plan works until ${a(r.plan.periodEnd)}.${n ? ` No charge until ${n}.` : ""} ${o}.`,
              checks: [
                ...s(r),
                ...(n
                  ? [
                      `We'll remind you a week before billing starts again${l ? `, at ${l}` : ""}`,
                    ]
                  : []),
              ],
              visualTitle: n ? `Paused until ${n}` : "Pause set",
            };
          }
          case "thank_you":
          case "last_chance": {
            let n = "thank_you" === e ? r.thankYou : r.lastChance,
              l = g(t),
              o = y(t, "free_months"),
              s = y(t, "discount"),
              u = n && s ? c(n.newAmount, r.plan.currency) : null,
              d = c(r.plan.amount, r.plan.currency);
            return {
              title: l.length
                ? `Done. ${b(l)} ${l.length > 1 || !s ? "are" : "is"} yours`
                : "Thanks for staying",
              text: o?.periodEnd
                ? `Your plan now runs until ${a(String(o.periodEnd))}.`
                : u && s?.months
                  ? `You pay ${u} instead of ${d} for your next ${i(Number(s.months))}.`
                  : "We're glad you're staying.",
              checks: ["Applied automatically, no code needed"],
              visualTitle: "Offer claimed",
            };
          }
          case "kept":
            return {
              title: "Great, nothing changed",
              text: `Your plan renews${n(r) && ` on ${n(r)}`} as usual. We're glad you're staying.`,
              checks: [
                r.sites.live > 0
                  ? "Your sites, credits and domain are all as they were"
                  : "Your projects and credits are all as they were",
              ],
              visualTitle: `Renews ${n(r) || "as usual"}`,
            };
        }
      },
      "appliedGifts",
      0,
      g,
      "clipRequest",
      0,
      (e) => (e.length > 120 ? `${e.slice(0, 120).trimEnd()}...` : e),
      "doneStep",
      0,
      y,
      "formatCancelDate",
      0,
      a,
      "formatNextCharge",
      0,
      n,
      "formatPrice",
      0,
      c,
      "getMediaOption",
      0,
      ({ details: e, choice: t }) => {
        let r = d.find(({ label: t }) => e.includes(t));
        if (r?.need !== "media") return;
        let a = t || (r === d[0] ? "object" : "video");
        return m.find((e) => e.key === a);
      },
      "joinGifts",
      0,
      b,
      "monthsLabel",
      0,
      i,
    ]);
  },
  799173,
  (e) => {
    "use strict";
    let t = [
        "paywall",
        "scroll_paywall",
        "credits",
        "credits_out",
        "credits_low",
        "second_site",
        "publish",
        "settings",
        "upgrade_tooltip",
        "header",
        "domain",
        "deal_banner",
        "other",
      ],
      r = "webild-checkout-pending";
    e.s([
      "rememberPendingCheckout",
      0,
      (e) => {
        try {
          sessionStorage.setItem(
            r,
            JSON.stringify({ plan: e, at: Date.now() }),
          );
        } catch {
          return;
        }
      },
      "takePendingCheckout",
      0,
      () => {
        try {
          let e = sessionStorage.getItem(r);
          if (!e) return null;
          sessionStorage.removeItem(r);
          let { plan: t, at: a } = JSON.parse(e);
          if (!t || !a || Date.now() - a > 72e5) return null;
          return t;
        } catch {
          return null;
        }
      },
      "toPricingSource",
      0,
      (e) => t.find((t) => t === e) ?? "other",
    ]);
  },
  510467,
  585298,
  (e) => {
    "use strict";
    e.s(
      ["createBillingHistoryFetcher", () => C, "usePlansAndBilling", () => A],
      510467,
    );
    var t = e.i(271645),
      r = e.i(283599),
      a = e.i(452422),
      n = e.i(338703),
      l = e.i(701741),
      i = e.i(846696),
      o = e.i(818279),
      s = e.i(84958),
      c = e.i(703938);
    e.s(
      [
        "isUseChangePlanError",
        () => x,
        "refreshBillingState",
        () => w,
        "usePlanChange",
        () => _,
      ],
      585298,
    );
    var u = e.i(546475),
      d = e.i(726288),
      m = e.i(486098),
      h = e.i(577776),
      p = e.i(207371),
      y = e.i(357197),
      f = e.i(799173),
      g = e.i(296997);
    let b = (e) => (e ? new Date(1e3 * e) : null),
      w = async (e) => {
        let t = await (0, o.getUserLimitsAPI)(e).catch(() => null);
        (t?.data && d.sessionStorageUtils.setLimits(t.data),
          (0, a.mutate)("/stripe/billing-history"));
      },
      S = (e) => (e instanceof o.ApiError ? e.response?.code : void 0),
      x = (e) =>
        "USE_CHANGE_PLAN" === S(e) ||
        (e instanceof o.ApiError && 409 === e.status),
      _ = ({ enabled: e, onChanged: a, onCheckoutFallback: s }) => {
        let { getToken: c, isSignedIn: d } = (0, n.useAuth)(),
          x = (0, l.useLimits)(),
          _ = !!x?.plan && "free" !== x.plan,
          [T, v] = (0, t.useState)(null),
          [E, I] = (0, t.useState)(!1),
          [P, L] = (0, t.useState)(!1),
          A = (0, y.usePricingLang)().copy.planChange,
          { data: N, isLoading: k } = (0, r.default)(
            e && d && _ ? "/stripe/billing-history" : null,
            C(c),
            { revalidateOnFocus: !1, revalidateOnReconnect: !1 },
          ),
          R = N?.data?.subscription ?? null,
          $ =
            R?.currentPeriodEnd ??
            (x?.period?.end ? Date.parse(x.period.end) / 1e3 : null),
          O = async (e, t, r) => {
            L(!0);
            try {
              let n = await (0, u.getAuthToken)(c);
              if (!n) throw Error("Authentication token not found");
              let { data: l } = await (0, o.changePlanAPI)(e.planId, n, t, r);
              if ("checkout_required" === l.status) {
                if (!l.url?.startsWith("https://"))
                  return void i.toast.error(A.failed, { id: "plan-change" });
                ((0, f.rememberPendingCheckout)(e.planId),
                  g.authRedirectStorage.set(window.location.href),
                  (window.location.href = l.url));
                return;
              }
              (i.toast.success(
                ((e, t) => {
                  switch (e.status) {
                    case "upgraded":
                      return A.upgraded(t);
                    case "downgrade_scheduled":
                      return A.downgradeScheduled(t, b(e.effectiveAt));
                    case "pending_cancelled":
                      return A.pendingCancelled;
                    case "resumed":
                      return A.resumed;
                    default:
                      return A.unchanged;
                  }
                })(l, (0, h.getPlanDisplayName)(e.planId)),
                { id: "plan-change" },
              ),
                I(!1),
                await w(n),
                a?.());
            } catch (r) {
              if ("NO_PAID_SUBSCRIPTION" === S(r)) {
                (I(!1), s(e, t));
                return;
              }
              ((e) => {
                if ("PLAN_NOT_IN_YOUR_CURRENCY" === S(e))
                  return i.toast.error(A.notInYourCurrency, {
                    id: "plan-change",
                  });
                let t = e instanceof o.ApiError ? e.status : 0;
                if (402 === t)
                  return i.toast.error(A.cardDeclined, { id: "plan-change" });
                if (409 === t) {
                  let e = N?.data?.paymentIssue?.hostedInvoiceUrl;
                  i.toast.error(A.pastDue, {
                    id: "plan-change",
                    action: {
                      label: A.updatePayment,
                      onClick: () => {
                        if (e?.startsWith("https://"))
                          return void window.open(
                            e,
                            "_blank",
                            "noopener,noreferrer",
                          );
                        let t = m.useUIStore.getState();
                        (t.setSettingsModalTab("billing"),
                          t.setSettingsModalOpen(!0));
                      },
                    },
                  });
                  return;
                }
                i.toast.error(A.failed, { id: "plan-change" });
              })(r);
            } finally {
              L(!1);
            }
          },
          D = T ? (0, h.getPlanDisplayName)(T.plan.planId) : "",
          M =
            !T ||
            ((e, t) => {
              let r = "/year" === e.period,
                a = R
                  ? "year" === R.interval
                  : !!x?.plan?.startsWith("yearly_");
              if (a && !r) return !1;
              let n = e.tiers?.[t ?? 0];
              if (!(!R?.currency || "usd" === R.currency.toLowerCase())) {
                if (r !== a) return !0;
                let n =
                  (p.PLAN_TIERS[e.planId] ?? 0) -
                  (p.PLAN_TIERS[x?.plan ?? ""] ?? 0);
                return 0 !== n ? n > 0 : (t ?? 0) > 0;
              }
              if (n && R?.amount)
                return (
                  (r ? n.yearlyPriceCents : n.monthlyPriceCents) > R.amount
                );
              if (r !== a) return !0;
              let l =
                (p.PLAN_TIERS[e.planId] ?? 0) -
                (p.PLAN_TIERS[x?.plan ?? ""] ?? 0);
              return 0 === l || l > 0;
            })(T.plan, T.tierIndex);
        return {
          isPaidUser: _,
          isSubmitting: P,
          requestChange: (e, t) => {
            if ("free" === e.planId || P) return;
            let r = e.tiers?.[t ?? 0],
              a = "/year" === e.period ? r?.yearlyPriceId : r?.monthlyPriceId;
            e.planId !== x?.plan || (a && x?.priceId && a !== x.priceId)
              ? (v({ plan: e, tierIndex: t }), I(!0))
              : O(e, t);
          },
          confirm: {
            isVisible: E && !!T,
            isUpgrade: M,
            title: M ? A.upgradeTitle(D) : A.downgradeTitle(D),
            description: M
              ? A.upgradeDescription
              : A.downgradeDescription(b($)),
            confirmText: M ? A.upgradeConfirm : A.downgradeConfirm,
            isLoading: P || k,
            secondaryText: M ? A.payAnotherWay : void 0,
            onSecondary: () => {
              !T || P || k || O(T.plan, T.tierIndex, !0);
            },
            onCancel: () => {
              P || I(!1);
            },
            onConfirm: () => {
              !T || P || k || O(T.plan, T.tierIndex);
            },
          },
        };
      };
    var T = e.i(85710),
      v = e.i(757957),
      E = e.i(711519),
      I = e.i(500932);
    let P = (e) =>
      new Date(1e3 * e).toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    function L(e, t) {
      return t.created - e.created;
    }
    let C = (e) => async () => {
        let t = await (0, u.getAuthToken)(e);
        if (!t) throw Error("Authentication token not found");
        return (0, o.getBillingHistoryAPI)(t);
      },
      A = () => {
        let e = (0, l.useLimits)(),
          { getToken: d, isSignedIn: m } = (0, n.useAuth)(),
          { data: y } = (0, r.default)(
            m ? "/stripe/billing-history" : null,
            C(d),
            { revalidateOnFocus: !1, revalidateOnReconnect: !1 },
          ),
          f = y?.data ?? null,
          g = ((e, t) => {
            let r,
              a = (0, I.c)(21);
            if (a[0] !== e || a[1] !== t) {
              e: {
                let n, l, i, o, s, c;
                if (!e || "free" === e.plan) {
                  r = null;
                  break e;
                }
                let u = t ? t.subscription : T.billingStorage.getSubscription();
                if (
                  !u ||
                  null == u.currentPeriodStart ||
                  null == u.currentPeriodEnd
                ) {
                  r = null;
                  break e;
                }
                let d = t ? t.charges : T.billingStorage.getCharges(),
                  m = (0, v.formatAmount)(u.amount, u.currency),
                  y = (0, v.subscriptionLocalCurrency)(u),
                  f = t?.pendingChange ?? null,
                  g = f?.plan
                    ? p.TIERS_BY_PLAN_ID[f.plan]?.[f.tierIndex ?? 0]
                    : void 0,
                  b = !!f?.plan?.startsWith("yearly_"),
                  w =
                    y && f?.plan
                      ? (0, v.getLocalPrice)(y, f.plan, f.tierIndex ?? 0)
                      : null,
                  S =
                    y && null !== w
                      ? (0, v.formatAmount)(
                          Math.round(100 * w),
                          p.LOCAL_PRICING[y].currency,
                        )
                      : g && !y
                        ? `$${((b ? g.yearlyPriceCents : g.monthlyPriceCents) / 100).toFixed(2)}`
                        : m,
                  x = g ? (b ? "year" : "month") : u.interval;
                a[3] !== u
                  ? ((n = P(u.currentPeriodStart)), (a[3] = u), (a[4] = n))
                  : (n = a[4]);
                let _ = n;
                a[5] !== u
                  ? ((l = P(u.currentPeriodEnd)), (a[5] = u), (a[6] = l))
                  : (l = a[6]);
                let E = l,
                  I = d && d.length > 0 ? [...d].sort(L)[0] : null,
                  C = new Date(1e3 * u.currentPeriodEnd);
                "year" === x
                  ? C.setFullYear(C.getFullYear() + 1)
                  : C.setMonth(C.getMonth() + 1);
                let A = t?.nextPayment,
                  N =
                    u.cancelAtPeriodEnd || (f && !g)
                      ? null
                      : {
                          period: `${E} - ${P(Math.floor(C.getTime() / 1e3))}`,
                          amount: S,
                        };
                a[7] !== e.plan
                  ? ((i = (0, h.getPlanDisplayName)(e.plan)),
                    (a[7] = e.plan),
                    (a[8] = i))
                  : (i = a[8]);
                let k = I?.receiptUrl ?? null;
                (a[9] !== m ||
                a[10] !== E ||
                a[11] !== _ ||
                a[12] !== i ||
                a[13] !== k
                  ? ((o = {
                      periodStart: _,
                      periodEnd: E,
                      amount: m,
                      planName: i,
                      receiptUrl: k,
                    }),
                    (a[9] = m),
                    (a[10] = E),
                    (a[11] = _),
                    (a[12] = i),
                    (a[13] = k),
                    (a[14] = o))
                  : (o = a[14]),
                  a[15] !== N || a[16] !== A
                    ? ((s =
                        void 0 === A
                          ? N
                          : A && {
                              period: P(A.at),
                              amount: (0, v.formatAmount)(A.amount, A.currency),
                            }),
                      (a[15] = N),
                      (a[16] = A),
                      (a[17] = s))
                    : (s = a[17]),
                  a[18] !== o || a[19] !== s
                    ? ((c = { currentBilling: o, nextPayment: s }),
                      (a[18] = o),
                      (a[19] = s),
                      (a[20] = c))
                    : (c = a[20]),
                  (r = c));
              }
              ((a[0] = e), (a[1] = t), (a[2] = r));
            } else r = a[2];
            return r;
          })(e, f);
        (0, t.useEffect)(() => {
          f &&
            (f.charges && T.billingStorage.setCharges(f.charges),
            T.billingStorage.setSubscription(f.subscription ?? null));
        }, [f]);
        let [b, S] = (0, t.useState)(null),
          [x, _] = (0, t.useState)(!0),
          [A, N] = (0, t.useState)(!1),
          [k, R] = (0, t.useState)(!1),
          [$, O] = (0, t.useState)(!1),
          [D, M] = (0, t.useState)(null);
        (0, t.useEffect)(() => {
          if (!e || "free" === e.plan) {
            (S(null), _(!1), N(!0), R(!1), O(!1), M(null));
            return;
          }
          let t = f ? f.subscription : T.billingStorage.getSubscription();
          (O(e.isCancelled),
            R(
              "monthly_pro" === e.plan ||
                "yearly_pro" === e.plan ||
                "monthly_ultra" === e.plan ||
                "yearly_ultra" === e.plan,
            ));
          let r = t?.currentPeriodEnd
            ? new Date(1e3 * t.currentPeriodEnd)
            : e.period?.end
              ? new Date(e.period.end)
              : null;
          e.isCancelled && r
            ? M(
                r.toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                }),
              )
            : M(null);
          let a = e.plan,
            n = T.billingStorage.getPlanByCode(a);
          if (t || n) {
            let l = (t?.interval ?? n?.interval) === "year",
              i = t?.amount ?? n?.unitAmount ?? 0,
              o = (t?.currency ?? n?.currency ?? "usd").toUpperCase(),
              s = (0, v.formatAmount)(i, o, !0),
              c = e.isCancelled ? null : f?.nextPayment,
              u = c ? new Date(1e3 * c.at) : r,
              d = u
                ? u.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })
                : "N/A",
              m = c ? `${d}, ${(0, v.formatAmount)(c.amount, c.currency)}` : d;
            (S({
              plan: (0, h.getPlanDisplayName)(a),
              price: `${s} ${l ? "p/year" : "p/month"}`,
              billingCycle: l ? "Billed yearly" : "Billed monthly",
              nextPayment: m,
            }),
              N(!1));
          } else (S(null), N(!0));
          _(!1);
        }, [e, f]);
        let j = f?.pendingChange ?? null,
          U = j
            ? {
                plan: j.plan
                  ? (0, h.getPlanDisplayName)(j.plan)
                  : s.PLAN_SECTION.NEW_PLAN,
                date: new Date(1e3 * j.effectiveAt).toLocaleDateString(
                  "en-US",
                  { month: "long", day: "numeric", year: "numeric" },
                ),
              }
            : null,
          [B, F] = (0, t.useState)(!1),
          Y = async () => {
            F(!0);
            try {
              let e = await (0, u.getAuthToken)(d);
              if (!e) throw Error("Authentication token not found");
              (await (0, o.cancelPendingPlanChangeAPI)(e),
                await (0, a.mutate)(
                  "/stripe/billing-history",
                  (e) =>
                    e ? { ...e, data: { ...e.data, pendingChange: null } } : e,
                  { revalidate: !1 },
                ),
                i.toast.success(s.PLAN_SECTION.KEEP_CURRENT_SUCCESS),
                w(e));
            } catch {
              i.toast.error(s.PLAN_SECTION.KEEP_CURRENT_ERROR);
            } finally {
              F(!1);
            }
          },
          [W, G] = (0, t.useState)(!1),
          H = async () => {
            G(!0);
            try {
              let e = await (0, u.getAuthToken)(d);
              if (!e) throw Error("Authentication token not found");
              (await (0, o.resumeSubscriptionAPI)(e), await w(e));
            } catch {
              i.toast.error(c.CANCEL_SCREENS.errors.resume);
            } finally {
              G(!1);
            }
          },
          K = A ? f?.pausedPlan : null,
          q = K && (0, v.formatAmount)(K.amount, K.currency),
          V = K
            ? {
                plan: K.name,
                price: s.PLAN_SECTION.PAUSED,
                billingCycle: s.PLAN_SECTION.PAUSED,
                nextPayment: `${new Date(1e3 * K.resumesAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}, ${q}`,
              }
            : null;
        return {
          subscription: V ?? b,
          isPaused: !!V,
          billingHistory: g,
          pastInvoices:
            e?.hasEverPaid === !0
              ? (f?.invoices ?? []).filter((e) => e.paid && e.amount > 0)
              : [],
          isLoading: x,
          isFreePlan: A,
          isUltraPlan: k,
          isCancelled: $,
          subscriptionEndDate: D,
          handleUpgradePlan: () => {
            E.useModalStore
              .getState()
              .openModal("pricing", { source: "settings" });
          },
          isResuming: W,
          handleResumePlan: H,
          pendingChange: U,
          isKeepingPlan: B,
          handleKeepCurrentPlan: Y,
        };
      };
  },
  597839,
  (e) => {
    "use strict";
    var t = e.i(843476),
      r = e.i(500932),
      a = e.i(271645),
      n = e.i(338703),
      l = e.i(657688),
      i = e.i(514967),
      o = e.i(357197),
      s = e.i(965961),
      c = e.i(821742),
      u = e.i(167082),
      d = e.i(818279),
      m = e.i(104046),
      h = e.i(711519),
      p = e.i(577776),
      y = e.i(757957);
    let f = (e, t) => {
        let r = (0, y.toLocalCurrency)(t);
        return r ? (0, y.formatLocal)(r, e / 100) : (0, y.formatAmount)(e, t);
      },
      g = "webild-checkout-opened-at";
    function b() {
      return Date.now();
    }
    function w() {
      return null;
    }
    e.s([
      "CHECKOUT_OPENED_KEY",
      0,
      g,
      "default",
      0,
      () => {
        let e,
          y,
          S,
          x,
          _,
          T,
          v,
          E,
          I,
          P,
          L = (0, r.c)(42),
          { isSignedIn: C, getToken: A } = (0, n.useAuth)(),
          [N, k] = (0, a.useState)(null),
          [R, $] = (0, a.useState)(b),
          [O, D] = (0, a.useState)(!1),
          { lang: M, copy: j } = (0, o.usePricingLang)(),
          { usdLabel: U } = (0, s.useUsdLabel)();
        L[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = () => k(null)), (L[0] = e))
          : (e = L[0]);
        let B = e;
        (L[1] !== A || L[2] !== C
          ? ((y = () => {
              if (!C) return;
              let e = new AbortController(),
                t = async () => {
                  let t;
                  if (
                    !(() => {
                      let e =
                          "cancelled" ===
                          new URLSearchParams(window.location.search).get(
                            "checkout",
                          ),
                        t = 0;
                      try {
                        ((t = Number(sessionStorage.getItem(g)) || 0),
                          sessionStorage.removeItem(g));
                      } catch {
                        t = 0;
                      }
                      return e || (t > 0 && Date.now() - t < 72e5);
                    })()
                  )
                    return;
                  let r = await A();
                  if (e.signal.aborted || !r) return;
                  let a = await (0, d.getAbandonOfferAPI)(r, e.signal).catch(w);
                  if (e.signal.aborted) return;
                  ((t = new URL(window.location.href)).searchParams.delete(
                    "checkout",
                  ),
                    window.history.replaceState(
                      window.history.state,
                      "",
                      t.toString(),
                    ));
                  let n = a?.data?.offer;
                  if (!n || new Date(n.expiresAt).getTime() <= Date.now())
                    return;
                  let l = h.useModalStore.getState();
                  ("pricing" === l.activeModal && l.closeModal(),
                    $(Date.now()),
                    k(n),
                    (0, m.trackWebEvent)("web.abandon_offer_shown", {
                      planCode: n.planCode,
                      percentOff: n.percentOff,
                    }));
                };
              t();
              let r = (e) => {
                e.persisted && t();
              };
              return (
                window.addEventListener("pageshow", r),
                () => {
                  (e.abort(), window.removeEventListener("pageshow", r));
                }
              );
            }),
            (S = [C, A]),
            (L[1] = A),
            (L[2] = C),
            (L[3] = y),
            (L[4] = S))
          : ((y = L[3]), (S = L[4])),
          (0, a.useEffect)(y, S),
          L[5] !== R || L[6] !== N
            ? ((x = N ? new Date(N.expiresAt).getTime() - R : 0),
              (L[5] = R),
              (L[6] = N),
              (L[7] = x))
            : (x = L[7]));
        let F = x;
        (L[8] !== N
          ? ((_ = () => {
              if (!N) return;
              let e = setInterval(() => $(Date.now()), 1e3);
              return () => clearInterval(e);
            }),
            (T = [N]),
            (L[8] = N),
            (L[9] = _),
            (L[10] = T))
          : ((_ = L[9]), (T = L[10])),
          (0, a.useEffect)(_, T),
          L[11] !== N || L[12] !== F
            ? ((v = () => {
                N && F <= 0 && B();
              }),
              (L[11] = N),
              (L[12] = F),
              (L[13] = v))
            : (v = L[13]),
          (0, a.useEffect)(v),
          L[14] !== N
            ? ((E = () => {
                N &&
                  ((0, m.trackWebEvent)("web.abandon_offer_closed", {
                    planCode: N.planCode,
                    percentOff: N.percentOff,
                  }),
                  B());
              }),
              (L[14] = N),
              (L[15] = E))
            : (E = L[15]));
        let Y = E;
        L[16] !== A || L[17] !== N
          ? ((I = async () => {
              if (N) {
                (D(!0),
                  (0, m.trackWebEvent)("web.abandon_offer_claimed", {
                    planCode: N.planCode,
                    percentOff: N.percentOff,
                  }));
                try {
                  let e = await A();
                  if (!e) return;
                  let t = await (0, d.claimAbandonOfferAPI)(
                    e,
                    (0, o.getCheckoutLang)(),
                  );
                  window.location.href = t.data.url;
                } catch (e) {
                  (e instanceof d.ApiError &&
                    400 === e.status &&
                    JSON.stringify(e.response ?? {}).includes(
                      "ABANDON_OFFER_EXPIRED",
                    ) &&
                    B(),
                    D(!1));
                }
              }
            }),
            (L[16] = A),
            (L[17] = N),
            (L[18] = I))
          : (I = L[18]);
        let W = I,
          G = N?.interval === "year";
        if (
          L[19] !== W ||
          L[20] !== Y ||
          L[21] !== j ||
          L[22] !== O ||
          L[23] !== G ||
          L[24] !== M ||
          L[25] !== N ||
          L[26] !== F ||
          L[27] !== U
        ) {
          let e,
            r,
            a,
            n,
            o = N ? (0, p.getPlanDisplayName)(N.planCode, !1) : "";
          if (L[29] !== F) {
            let t;
            ((e = {
              minutes: Math.floor((t = Math.max(0, Math.ceil(F / 1e3))) / 60),
              seconds: t % 60,
            }),
              (L[29] = F),
              (L[30] = e));
          } else e = L[30];
          let s = e,
            d = N ? (N.monthlyAmount ?? (G ? N.amount / 12 : N.amount)) : 0;
          if (L[31] !== G || L[32] !== d || L[33] !== N || L[34] !== U) {
            let e;
            ((r = N
              ? G
                ? Math.round(N.discountedAmount / 12)
                : N.discountedAmount
              : 0),
              L[38] !== d || L[39] !== N || L[40] !== U
                ? ((e = N ? U(f(Math.round(d), N.currency)) : ""),
                  (L[38] = d),
                  (L[39] = N),
                  (L[40] = U),
                  (L[41] = e))
                : (e = L[41]),
              (a = e),
              (n = N ? U(f(r, N.currency)) : ""),
              (L[31] = G),
              (L[32] = d),
              (L[33] = N),
              (L[34] = U),
              (L[35] = r),
              (L[36] = a),
              (L[37] = n));
          } else ((r = L[35]), (a = L[36]), (n = L[37]));
          let m = n,
            h = d > 0 ? Math.floor((1 - r / d) * 100) : 0;
          ((P = (0, t.jsx)(u.default, {
            isVisible: null !== N,
            onClose: Y,
            zIndexClass: "z-10000",
            backdropClassName: "px-4",
            contentClassName:
              "w-full max-w-sm md:max-w-3xl transition-all duration-300",
            children:
              N &&
              (0, t.jsxs)("div", {
                lang: M,
                translate: "no",
                className:
                  "w-full card bg-background border border-black/10 rounded-sm grid grid-cols-1 md:grid-cols-2 gap-3 p-3",
                role: "dialog",
                "aria-modal": "true",
                "aria-labelledby": "abandon-offer-title",
                children: [
                  (0, t.jsxs)("div", {
                    className: "flex flex-col justify-center gap-6 p-3 md:p-5",
                    children: [
                      (0, t.jsxs)("div", {
                        className: "flex items-center gap-2",
                        children: [
                          (0, t.jsx)("p", {
                            className: "text-sm font-medium text-black",
                            children: j.abandon.oneTimeOffer,
                          }),
                          (0, t.jsxs)("div", {
                            className:
                              "shrink-0 flex items-center gap-0.25 px-2 h-7 text-xs font-semibold text-blue card rounded-max-sm gradient-before-max-sm tabular-nums",
                            children: [
                              (0, t.jsx)("p", {
                                children: String(s.minutes).padStart(2, "0"),
                              }),
                              (0, t.jsx)("p", {
                                className: "text-blue",
                                children: ":",
                              }),
                              (0, t.jsx)("p", {
                                children: String(s.seconds).padStart(2, "0"),
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, t.jsx)("h2", {
                        id: "abandon-offer-title",
                        className:
                          "text-3xl leading-tight text-black font-semibold",
                        children: j.abandon.title(h, o),
                      }),
                      (0, t.jsxs)("div", {
                        className: "flex flex-col gap-3",
                        children: [
                          (0, t.jsxs)("div", {
                            className: "flex items-center gap-2",
                            children: [
                              (0, t.jsx)("p", {
                                className:
                                  "text-[calc(var(--text-xl)*1.2)] font-semibold leading-none tabular-nums text-pink line-through decoration-2 whitespace-nowrap",
                                children: a,
                              }),
                              (0, t.jsx)("p", {
                                className:
                                  "px-3 py-1.5 text-xs font-semibold text-black bg-[rgba(59,221,127,0.25)] rounded-full",
                                children: j.selector.savePercent(h),
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "flex items-baseline gap-1",
                            children: [
                              (0, t.jsx)("p", {
                                className:
                                  "text-[calc(var(--text-4xl)*1.3)] font-semibold text-black leading-none tabular-nums",
                                children: m,
                              }),
                              (0, t.jsx)("p", {
                                className: "text-sm text-black/55",
                                children: j.card.perMonthShort,
                              }),
                            ],
                          }),
                          (0, t.jsx)("p", {
                            className: "text-sm leading-snug text-black/55",
                            children: G
                              ? j.card.billedYearly
                              : j.abandon.firstMonth,
                          }),
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className: "flex flex-col items-center gap-3",
                        children: [
                          (0, t.jsx)(c.default, {
                            onClick: W,
                            styleClassName: "button-accent",
                            className:
                              "w-full text-base! font-semibold h-auto! py-[0.8rem]!",
                            isLoading: O,
                            children: j.abandon.claim(N.percentOff),
                          }),
                          (0, t.jsx)("button", {
                            type: "button",
                            onClick: Y,
                            className: "text-sm text-black/55",
                            children: j.abandon.noThanks,
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className:
                      "relative hidden md:block min-h-[28rem] rounded-sm overflow-hidden",
                    children: [
                      (0, t.jsx)(l.default, {
                        src: "https://storage.googleapis.com/webild/default/platform/images/background.webp",
                        alt: "webild-offer-background",
                        width: 2e3,
                        height: 900,
                        className: "size-full object-cover",
                      }),
                      (0, t.jsx)(i.default, {}),
                    ],
                  }),
                ],
              }),
          })),
            (L[19] = W),
            (L[20] = Y),
            (L[21] = j),
            (L[22] = O),
            (L[23] = G),
            (L[24] = M),
            (L[25] = N),
            (L[26] = F),
            (L[27] = U),
            (L[28] = P));
        } else P = L[28];
        return P;
      },
      "markCheckoutOpened",
      0,
      () => {
        try {
          sessionStorage.setItem(g, String(Date.now()));
        } catch {
          return;
        }
      },
    ]);
  },
]);
