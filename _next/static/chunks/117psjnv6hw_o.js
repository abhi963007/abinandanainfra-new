(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  485203,
  (e) => {
    "use strict";
    var t = e.i(843476),
      l = e.i(500932),
      s = e.i(271645),
      i = e.i(975157);
    e.s([
      "default",
      0,
      (e) => {
        let r,
          c,
          a,
          n,
          o,
          d,
          u,
          f,
          m,
          x = (0, l.c)(16);
        x[0] !== e
          ? (({
              children: r,
              className: n,
              animationType: o,
              style: a,
              ...c
            } = e),
            (x[0] = e),
            (x[1] = r),
            (x[2] = c),
            (x[3] = a),
            (x[4] = n),
            (x[5] = o))
          : ((r = x[1]), (c = x[2]), (a = x[3]), (n = x[4]), (o = x[5]));
        let h = void 0 === n ? "flex flex-col gap-5 w-full h-fit" : n,
          p = void 0 === o ? "full" : o,
          [g, j] = (0, s.useState)(
            "full" === p ? "animation-container" : "animation-container-fade",
          );
        return (
          x[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((d = () => {
                let e = setTimeout(() => {
                  j("");
                }, 200);
                return () => clearTimeout(e);
              }),
              (u = []),
              (x[6] = d),
              (x[7] = u))
            : ((d = x[6]), (u = x[7])),
          (0, s.useEffect)(d, u),
          x[8] !== g || x[9] !== h
            ? ((f = (0, i.cls)(h, g)), (x[8] = g), (x[9] = h), (x[10] = f))
            : (f = x[10]),
          x[11] !== r || x[12] !== c || x[13] !== a || x[14] !== f
            ? ((m = (0, t.jsx)("div", {
                className: f,
                style: a,
                ...c,
                children: r,
              })),
              (x[11] = r),
              (x[12] = c),
              (x[13] = a),
              (x[14] = f),
              (x[15] = m))
            : (m = x[15]),
          m
        );
      },
    ]);
  },
  555436,
  (e) => {
    "use strict";
    let t = (0, e.i(475254).default)("search", [
      ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
      ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
    ]);
    e.s(["Search", 0, t], 555436);
  },
  230906,
  (e) => {
    "use strict";
    var t = e.i(843476),
      l = e.i(500932),
      s = e.i(657688),
      i = e.i(555436),
      r = e.i(821742),
      c = e.i(975157);
    e.s([
      "default",
      0,
      (e) => {
        let a,
          n,
          o,
          d,
          u,
          f,
          m,
          x,
          h = (0, l.c)(36),
          {
            icon: p,
            imageSrc: g,
            imageClassName: j,
            imageWrapperClassName: N,
            title: y,
            description: v,
            buttonLabel: S,
            onButtonClick: I,
            buttonDisabled: b,
            buttonStyleClassName: k,
            buttonIsLoading: T,
            buttonLoadingText: C,
            className: _,
            iconClassName: w,
            iconInnerClassName: R,
            titleClassName: U,
            descriptionClassName: A,
            removeBackground: G,
            children: B,
          } = e,
          P = void 0 === p ? i.Search : p,
          E = void 0 === j ? "h-20 w-auto" : j,
          q = void 0 !== b && b,
          H = void 0 === k ? "button-secondary" : k,
          K = void 0 !== T && T,
          L =
            !(void 0 !== G && G) && "card rounded-extra-sm p-10 px-10 md:px-20";
        return (
          h[0] !== _ || h[1] !== L
            ? ((a = (0, c.cls)(
                "relative flex flex-col gap-3 items-center justify-center mx-auto w-fit text-center",
                L,
                _,
              )),
              (h[0] = _),
              (h[1] = L),
              (h[2] = a))
            : (a = h[2]),
          h[3] !== P ||
          h[4] !== H ||
          h[5] !== w ||
          h[6] !== R ||
          h[7] !== E ||
          h[8] !== g ||
          h[9] !== N ||
          h[10] !== y
            ? ((n = g
                ? (0, t.jsx)("div", {
                    className: (0, c.cls)("flex justify-center", N),
                    children: (0, t.jsx)(s.default, {
                      src: g,
                      width: 500,
                      height: 500,
                      className: E,
                      alt: y,
                    }),
                  })
                : (0, t.jsx)("div", {
                    className: (0, c.cls)(
                      "relative flex items-center justify-center overflow-hidden h-15 aspect-square rounded-sm",
                      H?.includes("button-accent") ? "card" : H,
                      w,
                    ),
                    children: (0, t.jsx)(P, {
                      className: (0, c.cls)(
                        "relative z-10 h-4/10 w-auto text-black",
                        R,
                      ),
                      strokeWidth: 1.25,
                    }),
                  })),
              (h[3] = P),
              (h[4] = H),
              (h[5] = w),
              (h[6] = R),
              (h[7] = E),
              (h[8] = g),
              (h[9] = N),
              (h[10] = y),
              (h[11] = n))
            : (n = h[11]),
          h[12] !== U
            ? ((o = (0, c.cls)("text-lg leading-snug font-medium", U)),
              (h[12] = U),
              (h[13] = o))
            : (o = h[13]),
          h[14] !== o || h[15] !== y
            ? ((d = (0, t.jsx)("p", { className: o, children: y })),
              (h[14] = o),
              (h[15] = y),
              (h[16] = d))
            : (d = h[16]),
          h[17] !== v || h[18] !== A
            ? ((u =
                v &&
                (0, t.jsx)("p", {
                  className: (0, c.cls)(
                    "text-sm text-black/75 leading-snug",
                    A,
                  ),
                  children: v,
                })),
              (h[17] = v),
              (h[18] = A),
              (h[19] = u))
            : (u = h[19]),
          h[20] !== d || h[21] !== u
            ? ((f = (0, t.jsxs)("div", {
                className: "flex flex-col items-center gap-1 mb-0.5",
                children: [d, u],
              })),
              (h[20] = d),
              (h[21] = u),
              (h[22] = f))
            : (f = h[22]),
          h[23] !== q ||
          h[24] !== K ||
          h[25] !== S ||
          h[26] !== C ||
          h[27] !== H ||
          h[28] !== I
            ? ((m =
                S &&
                I &&
                (0, t.jsx)(r.default, {
                  styleClassName: H,
                  onClick: I,
                  disabled: q,
                  isLoading: K,
                  loadingText: C,
                  children: S,
                })),
              (h[23] = q),
              (h[24] = K),
              (h[25] = S),
              (h[26] = C),
              (h[27] = H),
              (h[28] = I),
              (h[29] = m))
            : (m = h[29]),
          h[30] !== B ||
          h[31] !== f ||
          h[32] !== m ||
          h[33] !== a ||
          h[34] !== n
            ? ((x = (0, t.jsxs)("div", {
                className: a,
                children: [n, f, m, B],
              })),
              (h[30] = B),
              (h[31] = f),
              (h[32] = m),
              (h[33] = a),
              (h[34] = n),
              (h[35] = x))
            : (x = h[35]),
          x
        );
      },
    ]);
  },
  361653,
  (e) => {
    "use strict";
    let t = (0, e.i(475254).default)("circle-alert", [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
      ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }],
    ]);
    e.s(["default", 0, t]);
  },
  63209,
  (e) => {
    "use strict";
    var t = e.i(361653);
    e.s(["AlertCircle", () => t.default]);
  },
  816508,
  (e) => {
    "use strict";
    var t = e.i(843476),
      l = e.i(500932),
      s = e.i(271645),
      i = e.i(618566),
      r = e.i(338703),
      c = e.i(63209),
      a = e.i(821742),
      n = e.i(485203),
      o = e.i(230906),
      d = e.i(975157),
      u = e.i(486098),
      f = e.i(75980);
    function m(e) {
      return e.setIsErrorPage;
    }
    function x() {
      window.location.reload();
    }
    e.s([
      "default",
      0,
      (e) => {
        let h,
          p,
          g,
          j,
          N,
          y,
          v,
          S = (0, l.c)(18),
          I = (0, i.useRouter)(),
          b = (0, i.usePathname)(),
          { isSignedIn: k } = (0, r.useAuth)(),
          T = (0, u.useUIStore)(m),
          C = b?.startsWith("/projects/") && b.split("/").length > 2;
        if (
          (S[0] !== T
            ? ((h = () => (T(!0), () => T(!1))),
              (p = [T]),
              (S[0] = T),
              (S[1] = h),
              (S[2] = p))
            : ((h = S[1]), (p = S[2])),
          (0, s.useEffect)(h, p),
          k && !C)
        ) {
          let e, l, s;
          return (
            S[3] !== I
              ? ((e = (0, t.jsx)(a.default, {
                  onClick: () => I.push("/"),
                  className: "px-8",
                  children: f.UI_STRINGS.errors.route.goHome,
                })),
                (S[3] = I),
                (S[4] = e))
              : (e = S[4]),
            S[5] === Symbol.for("react.memo_cache_sentinel")
              ? ((l = (0, t.jsx)(a.default, {
                  onClick: x,
                  styleClassName: "button-accent",
                  className: "px-8",
                  children: f.UI_STRINGS.errors.route.tryAgain,
                })),
                (S[5] = l))
              : (l = S[5]),
            S[6] !== e
              ? ((s = (0, t.jsx)(n.default, {
                  className:
                    "w-full min-h-full flex-1 flex flex-col items-center justify-center",
                  children: (0, t.jsx)(o.default, {
                    icon: c.AlertCircle,
                    title: f.UI_STRINGS.errors.route.title,
                    description: f.UI_STRINGS.errors.route.description,
                    removeBackground: !0,
                    children: (0, t.jsxs)("div", {
                      className: "flex items-center gap-3",
                      children: [e, l],
                    }),
                  }),
                })),
                (S[6] = e),
                (S[7] = s))
              : (s = S[7]),
            s
          );
        }
        let _ = k ? "pt-page-padding" : "pt-page-padding-logged-out";
        return (
          S[8] !== _
            ? ((g = (0, d.cls)(
                "w-full h-screen flex flex-col items-center justify-center p-5 transition-[padding] duration-300",
                _,
              )),
              (S[8] = _),
              (S[9] = g))
            : (g = S[9]),
          S[10] !== I
            ? ((j = (0, t.jsx)(a.default, {
                onClick: () => I.push("/"),
                className: "px-8",
                children: f.UI_STRINGS.errors.route.goHome,
              })),
              (S[10] = I),
              (S[11] = j))
            : (j = S[11]),
          S[12] === Symbol.for("react.memo_cache_sentinel")
            ? ((N = (0, t.jsx)(a.default, {
                onClick: x,
                styleClassName: "button-accent",
                className: "px-8",
                children: f.UI_STRINGS.errors.route.tryAgain,
              })),
              (S[12] = N))
            : (N = S[12]),
          S[13] !== j
            ? ((y = (0, t.jsx)("div", {
                className:
                  "w-full h-full card rounded flex items-center justify-center",
                children: (0, t.jsx)(o.default, {
                  icon: c.AlertCircle,
                  title: f.UI_STRINGS.errors.route.title,
                  description: f.UI_STRINGS.errors.route.description,
                  removeBackground: !0,
                  children: (0, t.jsxs)("div", {
                    className: "flex items-center gap-3",
                    children: [j, N],
                  }),
                }),
              })),
              (S[13] = j),
              (S[14] = y))
            : (y = S[14]),
          S[15] !== g || S[16] !== y
            ? ((v = (0, t.jsx)(n.default, { className: g, children: y })),
              (S[15] = g),
              (S[16] = y),
              (S[17] = v))
            : (v = S[17]),
          v
        );
      },
    ]);
  },
  626418,
  (e) => {
    "use strict";
    var t = e.i(843476),
      l = e.i(500932),
      s = e.i(816508);
    e.s([
      "default",
      0,
      function (e) {
        let i,
          r = (0, l.c)(2),
          { reset: c } = e;
        return (
          r[0] !== c
            ? ((i = (0, t.jsx)(s.default, { reset: c })),
              (r[0] = c),
              (r[1] = i))
            : (i = r[1]),
          i
        );
      },
    ]);
  },
]);
