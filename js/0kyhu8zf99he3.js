(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  297455,
  (e) => {
    "use strict";
    var t = e.i(843476),
      l = e.i(500932),
      s = e.i(219599);
    let a = (0, e.i(770703).default)(() => e.A(34604), {
      loadableGenerated: { modules: [819668] },
      ssr: !1,
      loading: () =>
        (0, t.jsx)("div", {
          className: "w-full h-screen flex items-center justify-center",
          children: (0, t.jsx)(s.default, {}),
        }),
    });
    e.s([
      "default",
      0,
      () => {
        let e,
          s = (0, l.c)(1);
        return (
          s[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, t.jsx)(a, {})), (s[0] = e))
            : (e = s[0]),
          e
        );
      },
    ]);
  },
  34604,
  (e) => {
    e.v((t) =>
      Promise.all(["static/chunks/0u0.bwymyrvj~.js"].map((t) => e.l(t))).then(
        () => t(819668),
      ),
    );
  },
]);
