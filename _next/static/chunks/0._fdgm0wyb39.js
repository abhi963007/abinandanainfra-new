(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  260062,
  (e) => {
    "use strict";
    var s = e.i(843476),
      t = e.i(271645),
      l = e.i(770703),
      i = e.i(486098);
    let a = (0, l.default)(() => e.A(635353), {
      loadableGenerated: { modules: [523174] },
      ssr: !1,
    });
    e.s([
      "default",
      0,
      function () {
        let e = (0, i.useUIStore)((e) => e.skipLoadingAnimation),
          l = (0, i.useUIStore)((e) => e.setSkipLoadingAnimation),
          u = (0, t.useRef)(e);
        return ((0, t.useEffect)(() => {
          u.current && l(!1);
        }, [l]),
        u.current)
          ? (0, s.jsx)("div", { className: "w-full h-full" })
          : (0, s.jsx)("div", {
              className: "w-full h-full flex items-center justify-center",
              children: (0, s.jsx)(a, { className: "w-50 md:w-20" }),
            });
      },
    ]);
  },
  635353,
  (e) => {
    e.v((s) =>
      Promise.all(
        [
          "static/chunks/0qa1m3f_uh0v_.js",
          "static/chunks/0kaywe6_0szae.js",
        ].map((s) => e.l(s)),
      ).then(() => s(523174)),
    );
  },
]);
