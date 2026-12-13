(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  65856,
  (e, t, i) => {
    "use strict";
    (Object.defineProperty(i, "__esModule", { value: !0 }),
      Object.defineProperty(i, "RouterContext", {
        enumerable: !0,
        get: function () {
          return r;
        },
      }));
    let r = e.r(555682)._(e.r(271645)).default.createContext(null);
  },
  679474,
  (e, t, i) => {
    "use strict";
    var r =
      e.r(
        271645,
      ).__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    i.c = function (e) {
      return r.H.useMemoCache(e);
    };
  },
  500932,
  (e, t, i) => {
    "use strict";
    t.exports = e.r(679474);
  },
  475254,
  (e) => {
    "use strict";
    var t = e.i(271645);
    let i = (e) => {
        let t = e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, i) =>
          i ? i.toUpperCase() : t.toLowerCase(),
        );
        return t.charAt(0).toUpperCase() + t.slice(1);
      },
      r = (...e) =>
        e
          .filter((e, t, i) => !!e && "" !== e.trim() && i.indexOf(e) === t)
          .join(" ")
          .trim();
    var a = {
      xmlns: "http://www.w3.org/2000/svg",
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
    };
    let o = (0, t.forwardRef)(
      (
        {
          color: e = "currentColor",
          size: i = 24,
          strokeWidth: o = 2,
          absoluteStrokeWidth: s,
          className: n = "",
          children: l,
          iconNode: d,
          ...c
        },
        u,
      ) =>
        (0, t.createElement)(
          "svg",
          {
            ref: u,
            ...a,
            width: i,
            height: i,
            stroke: e,
            strokeWidth: s ? (24 * Number(o)) / Number(i) : o,
            className: r("lucide", n),
            ...(!l &&
              !((e) => {
                for (let t in e)
                  if (t.startsWith("aria-") || "role" === t || "title" === t)
                    return !0;
              })(c) && { "aria-hidden": "true" }),
            ...c,
          },
          [
            ...d.map(([e, i]) => (0, t.createElement)(e, i)),
            ...(Array.isArray(l) ? l : [l]),
          ],
        ),
    );
    e.s(
      [
        "default",
        0,
        (e, a) => {
          let s = (0, t.forwardRef)(({ className: s, ...n }, l) =>
            (0, t.createElement)(o, {
              ref: l,
              iconNode: a,
              className: r(
                `lucide-${i(e)
                  .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
                  .toLowerCase()}`,
                `lucide-${e}`,
                s,
              ),
              ...n,
            }),
          );
          return ((s.displayName = i(e)), s);
        },
      ],
      475254,
    );
  },
  531278,
  717521,
  (e) => {
    "use strict";
    let t = (0, e.i(475254).default)("loader-circle", [
      ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }],
    ]);
    (e.s(["default", 0, t], 717521), e.s(["Loader2", 0, t], 531278));
  },
  821742,
  (e) => {
    "use strict";
    var t = e.i(843476),
      i = e.i(271645),
      r = e.i(531278),
      a = e.i(975157);
    let o = (0, i.forwardRef)(
      (
        {
          children: e,
          className: i,
          styleClassName: o = "button-secondary",
          gradientRoundedClassName: s,
          type: n = "button",
          onClick: l,
          onMouseEnter: d,
          disabled: c = !1,
          isLoading: u = !1,
          loadingText: p,
          ariaLabel: g,
        },
        f,
      ) =>
        (0, t.jsx)("button", {
          ref: f,
          type: n,
          "aria-label": g,
          disabled: c || u,
          onMouseEnter: d,
          className: (0, a.cls)(
            "button text-sm font-medium outline-none focus:outline-none focus-visible:outline-none transition-all duration-200",
            s,
            o,
            i,
            (c || u) && "opacity-50 select-none pointer-events-none",
          ),
          onClick: l,
          children: u
            ? (0, t.jsxs)("span", {
                className: "flex items-center justify-center gap-2",
                children: [
                  (0, t.jsx)(r.Loader2, {
                    className: "h-[1em] w-auto animate-spin",
                  }),
                  p ?? e,
                ],
              })
            : e,
        }),
    );
    ((o.displayName = "Button"), e.s(["default", 0, o]));
  },
  818581,
  (e, t, i) => {
    "use strict";
    (Object.defineProperty(i, "__esModule", { value: !0 }),
      Object.defineProperty(i, "useMergedRef", {
        enumerable: !0,
        get: function () {
          return a;
        },
      }));
    let r = e.r(271645);
    function a(e, t) {
      let i = (0, r.useRef)(null),
        a = (0, r.useRef)(null);
      return (0, r.useCallback)(
        (r) => {
          if (null === r) {
            let e = i.current;
            e && ((i.current = null), e());
            let t = a.current;
            t && ((a.current = null), t());
          } else (e && (i.current = o(e, r)), t && (a.current = o(t, r)));
        },
        [e, t],
      );
    }
    function o(e, t) {
      if ("function" != typeof e)
        return (
          (e.current = t),
          () => {
            e.current = null;
          }
        );
      {
        let i = e(t);
        return "function" == typeof i ? i : () => e(null);
      }
    }
    ("function" == typeof i.default ||
      ("object" == typeof i.default && null !== i.default)) &&
      void 0 === i.default.__esModule &&
      (Object.defineProperty(i.default, "__esModule", { value: !0 }),
      Object.assign(i.default, i),
      (t.exports = i.default));
  },
  488143,
  (e, t, i) => {
    "use strict";
    function r({
      widthInt: e,
      heightInt: t,
      blurWidth: i,
      blurHeight: a,
      blurDataURL: o,
      objectFit: s,
    }) {
      let n = i ? 40 * i : e,
        l = a ? 40 * a : t,
        d = n && l ? `viewBox='0 0 ${n} ${l}'` : "";
      return `%3Csvg xmlns='http://www.w3.org/2000/svg' ${d}%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='${d ? "none" : "contain" === s ? "xMidYMid" : "cover" === s ? "xMidYMid slice" : "none"}' style='filter: url(%23b);' href='${o}'/%3E%3C/svg%3E`;
    }
    (Object.defineProperty(i, "__esModule", { value: !0 }),
      Object.defineProperty(i, "getImageBlurSvg", {
        enumerable: !0,
        get: function () {
          return r;
        },
      }));
  },
  987690,
  (e, t, i) => {
    "use strict";
    Object.defineProperty(i, "__esModule", { value: !0 });
    var r = {
      VALID_LOADERS: function () {
        return o;
      },
      imageConfigDefault: function () {
        return s;
      },
    };
    for (var a in r) Object.defineProperty(i, a, { enumerable: !0, get: r[a] });
    let o = ["default", "imgix", "cloudinary", "akamai", "custom"],
      s = {
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [32, 48, 64, 96, 128, 256, 384],
        path: "/_next/image",
        loader: "default",
        loaderFile: "",
        domains: [],
        disableStaticImages: !1,
        minimumCacheTTL: 14400,
        formats: ["image/webp"],
        maximumDiskCacheSize: void 0,
        maximumRedirects: 3,
        maximumResponseBody: 5e7,
        dangerouslyAllowLocalIP: !1,
        dangerouslyAllowSVG: !1,
        contentSecurityPolicy: "script-src 'none'; frame-src 'none'; sandbox;",
        contentDispositionType: "attachment",
        localPatterns: void 0,
        remotePatterns: [],
        qualities: [75],
        unoptimized: !1,
        customCacheHandler: !1,
      };
  },
  908927,
  (e, t, i) => {
    "use strict";
    (Object.defineProperty(i, "__esModule", { value: !0 }),
      Object.defineProperty(i, "getImgProps", {
        enumerable: !0,
        get: function () {
          return d;
        },
      }),
      e.r(233525));
    let r = e.r(543369),
      a = e.r(488143),
      o = e.r(987690),
      s = ["-moz-initial", "fill", "none", "scale-down", void 0];
    function n(e) {
      return void 0 !== e.default;
    }
    function l(e) {
      return void 0 === e
        ? e
        : "number" == typeof e
          ? Number.isFinite(e)
            ? e
            : NaN
          : "string" == typeof e && /^[0-9]+$/.test(e)
            ? parseInt(e, 10)
            : NaN;
    }
    function d(
      {
        src: e,
        sizes: t,
        unoptimized: i = !1,
        priority: c = !1,
        preload: u = !1,
        loading: p,
        className: g,
        quality: f,
        width: m,
        height: h,
        fill: b = !1,
        style: S,
        overrideSrc: y,
        onLoad: v,
        onLoadingComplete: w,
        placeholder: P = "empty",
        blurDataURL: C,
        fetchPriority: _,
        decoding: M = "async",
        layout: j,
        objectFit: x,
        objectPosition: O,
        lazyBoundary: E,
        lazyRoot: k,
        ...R
      },
      I,
    ) {
      var A;
      let N,
        T,
        D,
        { imgConf: L, showAltText: B, blurComplete: U, defaultLoader: $ } = I,
        z = L || o.imageConfigDefault;
      if ("allSizes" in z) N = z;
      else {
        let e = [...z.deviceSizes, ...z.imageSizes].sort((e, t) => e - t),
          t = z.deviceSizes.sort((e, t) => e - t),
          i = z.qualities?.sort((e, t) => e - t);
        N = { ...z, allSizes: e, deviceSizes: t, qualities: i };
      }
      if (void 0 === $)
        throw Object.defineProperty(
          Error(
            "images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config",
          ),
          "__NEXT_ERROR_CODE",
          { value: "E163", enumerable: !1, configurable: !0 },
        );
      let G = R.loader || $;
      (delete R.loader, delete R.srcSet);
      let F = "__next_img_default" in G;
      if (F) {
        if ("custom" === N.loader)
          throw Object.defineProperty(
            Error(`Image with src "${e}" is missing "loader" prop.
Read more: https://nextjs.org/docs/messages/next-image-missing-loader`),
            "__NEXT_ERROR_CODE",
            { value: "E252", enumerable: !1, configurable: !0 },
          );
      } else {
        let e = G;
        G = (t) => {
          let { config: i, ...r } = t;
          return e(r);
        };
      }
      if (j) {
        "fill" === j && (b = !0);
        let e = {
          intrinsic: { maxWidth: "100%", height: "auto" },
          responsive: { width: "100%", height: "auto" },
        }[j];
        e && (S = { ...S, ...e });
        let i = { responsive: "100vw", fill: "100vw" }[j];
        i && !t && (t = i);
      }
      let W = "",
        Y = l(m),
        q = l(h);
      if ((A = e) && "object" == typeof A && (n(A) || void 0 !== A.src)) {
        let t = n(e) ? e.default : e;
        if (!t.src)
          throw Object.defineProperty(
            Error(
              `An object should only be passed to the image component src parameter if it comes from a static image import. It must include src. Received ${JSON.stringify(t)}`,
            ),
            "__NEXT_ERROR_CODE",
            { value: "E460", enumerable: !1, configurable: !0 },
          );
        if (!t.height || !t.width)
          throw Object.defineProperty(
            Error(
              `An object should only be passed to the image component src parameter if it comes from a static image import. It must include height and width. Received ${JSON.stringify(t)}`,
            ),
            "__NEXT_ERROR_CODE",
            { value: "E48", enumerable: !1, configurable: !0 },
          );
        if (
          ((T = t.blurWidth),
          (D = t.blurHeight),
          (C = C || t.blurDataURL),
          (W = t.src),
          !b)
        )
          if (Y || q) {
            if (Y && !q) {
              let e = Y / t.width;
              q = Math.round(t.height * e);
            } else if (!Y && q) {
              let e = q / t.height;
              Y = Math.round(t.width * e);
            }
          } else ((Y = t.width), (q = t.height));
      }
      let H = !c && !u && ("lazy" === p || void 0 === p);
      ((!(e = "string" == typeof e ? e : W) ||
        e.startsWith("data:") ||
        e.startsWith("blob:")) &&
        ((i = !0), (H = !1)),
        N.unoptimized && (i = !0),
        F &&
          !N.dangerouslyAllowSVG &&
          e.split("?", 1)[0].endsWith(".svg") &&
          (i = !0));
      let V = l(f),
        J = Object.assign(
          b
            ? {
                position: "absolute",
                height: "100%",
                width: "100%",
                left: 0,
                top: 0,
                right: 0,
                bottom: 0,
                objectFit: x,
                objectPosition: O,
              }
            : {},
          B ? {} : { color: "transparent" },
          S,
        ),
        X =
          U || "empty" === P
            ? null
            : "blur" === P
              ? `url("data:image/svg+xml;charset=utf-8,${(0, a.getImageBlurSvg)({ widthInt: Y, heightInt: q, blurWidth: T, blurHeight: D, blurDataURL: C || "", objectFit: J.objectFit })}")`
              : `url("${P}")`,
        K = s.includes(J.objectFit)
          ? "fill" === J.objectFit
            ? "100% 100%"
            : "cover"
          : J.objectFit,
        Q = X
          ? {
              backgroundSize: K,
              backgroundPosition: J.objectPosition || "50% 50%",
              backgroundRepeat: "no-repeat",
              backgroundImage: X,
            }
          : {},
        Z = (function ({
          config: e,
          src: t,
          unoptimized: i,
          width: a,
          quality: o,
          sizes: s,
          loader: n,
        }) {
          if (i) {
            if (t.startsWith("/") && !t.startsWith("//")) {
              let e = (0, r.getDeploymentId)();
              if (e) {
                let i = t.indexOf("?");
                if (-1 !== i) {
                  let r = new URLSearchParams(t.slice(i + 1));
                  r.get("dpl") ||
                    (r.append("dpl", e),
                    (t = t.slice(0, i) + "?" + r.toString()));
                } else t += `?dpl=${e}`;
              }
            }
            return { src: t, srcSet: void 0, sizes: void 0 };
          }
          let { widths: l, kind: d } = (function (
              { deviceSizes: e, allSizes: t },
              i,
              r,
            ) {
              if (r) {
                let i = /(^|\s)(1?\d?\d)vw/g,
                  a = [];
                for (let e; (e = i.exec(r));) a.push(parseInt(e[2]));
                if (a.length) {
                  let i = 0.01 * Math.min(...a);
                  return { widths: t.filter((t) => t >= e[0] * i), kind: "w" };
                }
                return { widths: t, kind: "w" };
              }
              return "number" != typeof i
                ? { widths: e, kind: "w" }
                : {
                    widths: [
                      ...new Set(
                        [i, 2 * i].map(
                          (e) => t.find((t) => t >= e) || t[t.length - 1],
                        ),
                      ),
                    ],
                    kind: "x",
                  };
            })(e, a, s),
            c = l.length - 1;
          return {
            sizes: s || "w" !== d ? s : "100vw",
            srcSet: l
              .map(
                (i, r) =>
                  `${n({ config: e, src: t, quality: o, width: i })} ${"w" === d ? i : r + 1}${d}`,
              )
              .join(", "),
            src: n({ config: e, src: t, quality: o, width: l[c] }),
          };
        })({
          config: N,
          src: e,
          unoptimized: i,
          width: Y,
          quality: V,
          sizes: t,
          loader: G,
        }),
        ee = H ? "lazy" : p;
      return {
        props: {
          ...R,
          loading: ee,
          fetchPriority: _,
          width: Y,
          height: q,
          decoding: M,
          className: g,
          style: { ...J, ...Q },
          sizes: Z.sizes,
          srcSet: Z.srcSet,
          src: y || Z.src,
        },
        meta: { unoptimized: i, preload: u || c, placeholder: P, fill: b },
      };
    }
  },
  898879,
  (e, t, i) => {
    "use strict";
    (Object.defineProperty(i, "__esModule", { value: !0 }),
      Object.defineProperty(i, "default", {
        enumerable: !0,
        get: function () {
          return n;
        },
      }));
    let r = e.r(271645),
      a = "u" < typeof window,
      o = a ? () => {} : r.useLayoutEffect,
      s = a ? () => {} : r.useEffect;
    function n(e) {
      let { headManager: t, reduceComponentsToState: i } = e;
      function n() {
        if (t && t.mountedInstances) {
          let e = r.Children.toArray(
            Array.from(t.mountedInstances).filter(Boolean),
          );
          t.updateHead(i(e));
        }
      }
      return (
        a && (t?.mountedInstances?.add(e.children), n()),
        o(
          () => (
            t?.mountedInstances?.add(e.children),
            () => {
              t?.mountedInstances?.delete(e.children);
            }
          ),
        ),
        o(
          () => (
            t && (t._pendingUpdate = n),
            () => {
              t && (t._pendingUpdate = n);
            }
          ),
        ),
        s(
          () => (
            t &&
              t._pendingUpdate &&
              (t._pendingUpdate(), (t._pendingUpdate = null)),
            () => {
              t &&
                t._pendingUpdate &&
                (t._pendingUpdate(), (t._pendingUpdate = null));
            }
          ),
        ),
        null
      );
    }
  },
  325633,
  (e, t, i) => {
    "use strict";
    Object.defineProperty(i, "__esModule", { value: !0 });
    var r = {
      default: function () {
        return m;
      },
      defaultHead: function () {
        return u;
      },
    };
    for (var a in r) Object.defineProperty(i, a, { enumerable: !0, get: r[a] });
    let o = e.r(555682),
      s = e.r(190809),
      n = e.r(843476),
      l = s._(e.r(271645)),
      d = o._(e.r(898879)),
      c = e.r(742732);
    function u() {
      return [
        (0, n.jsx)("meta", { charSet: "utf-8" }, "charset"),
        (0, n.jsx)(
          "meta",
          { name: "viewport", content: "width=device-width" },
          "viewport",
        ),
      ];
    }
    function p(e, t) {
      return "string" == typeof t || "number" == typeof t
        ? e
        : t.type === l.default.Fragment
          ? e.concat(
              l.default.Children.toArray(t.props.children).reduce(
                (e, t) =>
                  "string" == typeof t || "number" == typeof t
                    ? e
                    : e.concat(t),
                [],
              ),
            )
          : e.concat(t);
    }
    e.r(233525);
    let g = ["name", "httpEquiv", "charSet", "itemProp"];
    function f(e) {
      let t, i, r, a;
      return e
        .reduce(p, [])
        .reverse()
        .concat(u().reverse())
        .filter(
          ((t = new Set()),
          (i = new Set()),
          (r = new Set()),
          (a = {}),
          (e) => {
            let o = !0,
              s = !1;
            if (e.key && "number" != typeof e.key && e.key.indexOf("$") > 0) {
              s = !0;
              let i = e.key.slice(e.key.indexOf("$") + 1);
              t.has(i) ? (o = !1) : t.add(i);
            }
            switch (e.type) {
              case "title":
              case "base":
                i.has(e.type) ? (o = !1) : i.add(e.type);
                break;
              case "meta":
                for (let t = 0, i = g.length; t < i; t++) {
                  let i = g[t];
                  if (e.props.hasOwnProperty(i))
                    if ("charSet" === i) r.has(i) ? (o = !1) : r.add(i);
                    else {
                      let t = e.props[i],
                        r = a[i] || new Set();
                      ("name" !== i || !s) && r.has(t)
                        ? (o = !1)
                        : (r.add(t), (a[i] = r));
                    }
                }
            }
            return o;
          }),
        )
        .reverse()
        .map((e, t) => {
          let i = e.key || t;
          return l.default.cloneElement(e, { key: i });
        });
    }
    let m = function ({ children: e }) {
      let t = (0, l.useContext)(c.HeadManagerContext);
      return (0, n.jsx)(d.default, {
        reduceComponentsToState: f,
        headManager: t,
        children: e,
      });
    };
    ("function" == typeof i.default ||
      ("object" == typeof i.default && null !== i.default)) &&
      void 0 === i.default.__esModule &&
      (Object.defineProperty(i.default, "__esModule", { value: !0 }),
      Object.assign(i.default, i),
      (t.exports = i.default));
  },
  918556,
  (e, t, i) => {
    "use strict";
    (Object.defineProperty(i, "__esModule", { value: !0 }),
      Object.defineProperty(i, "ImageConfigContext", {
        enumerable: !0,
        get: function () {
          return o;
        },
      }));
    let r = e.r(555682)._(e.r(271645)),
      a = e.r(987690),
      o = r.default.createContext(a.imageConfigDefault);
  },
  670965,
  (e, t, i) => {
    "use strict";
    function r(e, t) {
      let i = e || 75;
      return t?.qualities?.length
        ? t.qualities.reduce(
            (e, t) => (Math.abs(t - i) < Math.abs(e - i) ? t : e),
            t.qualities[0],
          )
        : i;
    }
    (Object.defineProperty(i, "__esModule", { value: !0 }),
      Object.defineProperty(i, "findClosestQuality", {
        enumerable: !0,
        get: function () {
          return r;
        },
      }));
  },
  1948,
  (e, t, i) => {
    "use strict";
    (Object.defineProperty(i, "__esModule", { value: !0 }),
      Object.defineProperty(i, "default", {
        enumerable: !0,
        get: function () {
          return s;
        },
      }));
    let r = e.r(670965),
      a = e.r(543369);
    function o({ config: e, src: t, width: i, quality: s }) {
      let n = (0, a.getDeploymentId)();
      if (t.startsWith("/") && !t.startsWith("//")) {
        let e = t.indexOf("?");
        if (-1 !== e) {
          let i = new URLSearchParams(t.slice(e + 1)),
            r = i.get("dpl");
          if (r) {
            ((n = r), i.delete("dpl"));
            let a = i.toString();
            t = t.slice(0, e) + (a ? "?" + a : "");
          }
        }
      }
      if (
        t.startsWith("/") &&
        t.includes("?") &&
        e.localPatterns?.length === 1 &&
        "**" === e.localPatterns[0].pathname &&
        "" === e.localPatterns[0].search
      )
        throw Object.defineProperty(
          Error(`Image with src "${t}" is using a query string which is not configured in images.localPatterns.
Read more: https://nextjs.org/docs/messages/next-image-unconfigured-localpatterns`),
          "__NEXT_ERROR_CODE",
          { value: "E871", enumerable: !1, configurable: !0 },
        );
      let l = (0, r.findClosestQuality)(s, e);
      if (t.startsWith("https://storage.googleapis.com/webild/")) return "/images/webild/" + decodeURIComponent(t.slice(38).split("?")[0]); return `${e.path}?url=${encodeURIComponent(t)}&w=${i}&q=${l}${t.startsWith("/") && n ? `&dpl=${n}` : ""}`;
    }
    o.__next_img_default = !0;
    let s = o;
  },
  605500,
  (e, t, i) => {
    "use strict";
    (Object.defineProperty(i, "__esModule", { value: !0 }),
      Object.defineProperty(i, "Image", {
        enumerable: !0,
        get: function () {
          return v;
        },
      }));
    let r = e.r(555682),
      a = e.r(190809),
      o = e.r(843476),
      s = a._(e.r(271645)),
      n = r._(e.r(174080)),
      l = r._(e.r(325633)),
      d = e.r(908927),
      c = e.r(987690),
      u = e.r(918556);
    e.r(233525);
    let p = e.r(65856),
      g = r._(e.r(1948)),
      f = e.r(818581),
      m = {
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [32, 48, 64, 96, 128, 256, 384],
        qualities: [75],
        path: "/_next/image",
        loader: "default",
        dangerouslyAllowSVG: !0,
        unoptimized: !1,
      };
    function h(e, t, i, r, a, o, s) {
      let n = e?.src;
      e &&
        e["data-loaded-src"] !== n &&
        ((e["data-loaded-src"] = n),
        ("decode" in e ? e.decode() : Promise.resolve())
          .catch(() => {})
          .then(() => {
            if (e.parentElement && e.isConnected) {
              if (("empty" !== t && a(!0), i?.current)) {
                let t = new Event("load");
                Object.defineProperty(t, "target", { writable: !1, value: e });
                let r = !1,
                  a = !1;
                i.current({
                  ...t,
                  nativeEvent: t,
                  currentTarget: e,
                  target: e,
                  isDefaultPrevented: () => r,
                  isPropagationStopped: () => a,
                  persist: () => {},
                  preventDefault: () => {
                    ((r = !0), t.preventDefault());
                  },
                  stopPropagation: () => {
                    ((a = !0), t.stopPropagation());
                  },
                });
              }
              r?.current && r.current(e);
            }
          }));
    }
    function b(e) {
      return s.use ? { fetchPriority: e } : { fetchpriority: e };
    }
    "u" < typeof window && (globalThis.__NEXT_IMAGE_IMPORTED = !0);
    let S = (0, s.forwardRef)(
      (
        {
          src: e,
          srcSet: t,
          sizes: i,
          height: r,
          width: a,
          decoding: n,
          className: l,
          style: d,
          fetchPriority: c,
          placeholder: u,
          loading: p,
          unoptimized: g,
          fill: m,
          onLoadRef: S,
          onLoadingCompleteRef: y,
          setBlurComplete: v,
          setShowAltText: w,
          sizesInput: P,
          onLoad: C,
          onError: _,
          ...M
        },
        j,
      ) => {
        let x = (0, s.useCallback)(
            (e) => {
              e && (_ && (e.src = e.src), e.complete && h(e, u, S, y, v, g, P));
            },
            [e, u, S, y, v, _, g, P],
          ),
          O = (0, f.useMergedRef)(j, x);
        return (0, o.jsx)("img", {
          ...M,
          ...b(c),
          loading: p,
          width: a,
          height: r,
          decoding: n,
          "data-nimg": m ? "fill" : "1",
          className: l,
          style: d,
          sizes: i,
          srcSet: t,
          src: e,
          ref: O,
          onLoad: (e) => {
            h(e.currentTarget, u, S, y, v, g, P);
          },
          onError: (e) => {
            (w(!0), "empty" !== u && v(!0), _ && _(e));
          },
        });
      },
    );
    function y({ isAppRouter: e, imgAttributes: t }) {
      let i = {
        as: "image",
        imageSrcSet: t.srcSet,
        imageSizes: t.sizes,
        crossOrigin: t.crossOrigin,
        referrerPolicy: t.referrerPolicy,
        ...b(t.fetchPriority),
      };
      return e && n.default.preload
        ? (n.default.preload(t.src, i), null)
        : (0, o.jsx)(l.default, {
            children: (0, o.jsx)(
              "link",
              { rel: "preload", href: t.srcSet ? void 0 : t.src, ...i },
              "__nimg-" + t.src + t.srcSet + t.sizes,
            ),
          });
    }
    let v = (0, s.forwardRef)((e, t) => {
      let i = (0, s.useContext)(p.RouterContext),
        r = (0, s.useContext)(u.ImageConfigContext),
        a = (0, s.useMemo)(() => {
          let e = m || r || c.imageConfigDefault,
            t = [...e.deviceSizes, ...e.imageSizes].sort((e, t) => e - t),
            i = e.deviceSizes.sort((e, t) => e - t),
            a = e.qualities?.sort((e, t) => e - t);
          return {
            ...e,
            allSizes: t,
            deviceSizes: i,
            qualities: a,
            localPatterns:
              "u" < typeof window ? r?.localPatterns : e.localPatterns,
          };
        }, [r]),
        { onLoad: n, onLoadingComplete: l } = e,
        f = (0, s.useRef)(n);
      (0, s.useEffect)(() => {
        f.current = n;
      }, [n]);
      let h = (0, s.useRef)(l);
      (0, s.useEffect)(() => {
        h.current = l;
      }, [l]);
      let [b, v] = (0, s.useState)(!1),
        [w, P] = (0, s.useState)(!1),
        { props: C, meta: _ } = (0, d.getImgProps)(e, {
          defaultLoader: g.default,
          imgConf: a,
          blurComplete: b,
          showAltText: w,
        });
      return (0, o.jsxs)(o.Fragment, {
        children: [
          (0, o.jsx)(S, {
            ...C,
            unoptimized: _.unoptimized,
            placeholder: _.placeholder,
            fill: _.fill,
            onLoadRef: f,
            onLoadingCompleteRef: h,
            setBlurComplete: v,
            setShowAltText: P,
            sizesInput: e.sizes,
            ref: t,
          }),
          _.preload
            ? (0, o.jsx)(y, { isAppRouter: !i, imgAttributes: C })
            : null,
        ],
      });
    });
    ("function" == typeof i.default ||
      ("object" == typeof i.default && null !== i.default)) &&
      void 0 === i.default.__esModule &&
      (Object.defineProperty(i.default, "__esModule", { value: !0 }),
      Object.assign(i.default, i),
      (t.exports = i.default));
  },
  794909,
  (e, t, i) => {
    "use strict";
    Object.defineProperty(i, "__esModule", { value: !0 });
    var r = {
      default: function () {
        return c;
      },
      getImageProps: function () {
        return d;
      },
    };
    for (var a in r) Object.defineProperty(i, a, { enumerable: !0, get: r[a] });
    let o = e.r(555682),
      s = e.r(908927),
      n = e.r(605500),
      l = o._(e.r(1948));
    function d(e) {
      let { props: t } = (0, s.getImgProps)(e, {
        defaultLoader: l.default,
        imgConf: {
          deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
          imageSizes: [32, 48, 64, 96, 128, 256, 384],
          qualities: [75],
          path: "/_next/image",
          loader: "default",
          dangerouslyAllowSVG: !0,
          unoptimized: !1,
        },
      });
      for (let [e, i] of Object.entries(t)) void 0 === i && delete t[e];
      return { props: t };
    }
    let c = n.Image;
  },
  657688,
  (e, t, i) => {
    t.exports = e.r(794909);
  },
  662788,
  (e) => {
    "use strict";
    e.s([
      "COMMON_STRINGS",
      0,
      {
        buttons: {
          SAVE: "Save",
          DELETE: "Delete",
          EDIT: "Edit",
          CLOSE: "Close",
          UPGRADE_PLAN: "Upgrade Plan",
          SETTINGS: "Settings",
          SIGN_OUT: "Sign out",
          JOIN_COMMUNITY: "Join community",
        },
        labels: { DOCUMENTATION: "Documentation", PRICING: "Pricing" },
        placeholders: { SEARCH: "Search" },
        images: { LOGO_ALT: "Logo" },
        defaults: { PROJECT_NAME: "Webild Project" },
      },
    ]);
  },
  75980,
  (e) => {
    "use strict";
    var t = e.i(662788);
    let i = {
      modals: {
        maintenance: {
          title: "We're making a quick adjustment on our end.",
          description:
            "One of our partners is temporarily unavailable. Please try again in a moment.",
          imageAlt: "Maintenance",
        },
        paymentSuccess: {
          subscription: {
            title: "Subscription Activated!",
            description:
              "Your subscription has been successfully activated. You can now enjoy all the benefits of your plan.",
          },
          credits: {
            title: "Credits Purchased!",
            description:
              "Your credits have been successfully added to your account. Start creating amazing projects!",
          },
          continueButton: "Continue",
        },
        insufficientCredits: {
          title: "Insufficient Credits",
          subtitle: (e) => `You need more credits to ${e}`,
          required: "Required",
          available: "Available",
        },
        confirmation: { cancelButton: "Cancel", confirmButton: "Confirm" },
        dragDrop: {
          title: "Add files",
          description: "Drop any files here to add them to your message",
        },
      },
      errors: {
        route: {
          title: "Oops. Something went wrong",
          description: "Looks like that didn't go through. Please try again.",
          tryAgain: "Try Again",
          goHome: "Go Home",
        },
        screenshot: {
          unpublished: "Publish to view preview",
          noPreview: "No Preview available",
        },
      },
      notifications: {
        cookie: {
          title: "Cookie preferences",
          description:
            "We use cookies to analyze how you use our site and improve your experience.",
          learnMore: "Learn more about our cookie policy",
          decline: "Decline",
          accept: "Accept",
        },
        creditWarning: {
          outOfCredits: "Out of Credits",
          lowOnCredits: "Low on Credits",
          left: "left",
          clickToUpgrade: "Click to upgrade your plan",
          featuresDisabled: "Some features are disabled",
          cantUse: (e) => `Can't use: ${e}`,
        },
        maintenance: {
          title: "Maintenance Mode",
          description: "Some features are temporarily unavailable",
          learnMore: "Learn More",
        },
      },
      input: {
        outOfCredits: "Out of credits. Upgrade to continue.",
        freeCredits: {
          usedTitle: "You've used today's free credits",
          resetsAt: (e) => `They reset at ${e}`,
          upgrade: "Upgrade",
          left: (e) => `${e} free ${1 === e ? "credit" : "credits"} left today`,
        },
        enhanceButton: "Enhance prompt",
        placeholders: {
          enhancing: "Enhancing your prompt",
          listening: "Listening...",
          projectPage: "Ask Webild...",
          homePage: "Make me a clean apple like website for my ai startup",
        },
        errors: {
          enhanceFailed: "Failed to enhance prompt. Please try again.",
          requestProcessing:
            "Please wait — your previous request is still processing.",
          minCharacters: "Please enter at least 5 characters",
          maxCharacters: (e, t) =>
            `Your message is ${e.toLocaleString()} characters. The limit is ${t.toLocaleString()}, please shorten it.`,
          maxFileCount: (e) => `You can upload a maximum of ${e} files.`,
          duplicateFile: (e) => `File "${e}" is already added.`,
          fileTooLarge: (e, t) =>
            `File "${e}" is too large. Maximum size is ${t / 1024 / 1024} MB.`,
          unsupportedFormat: (e) =>
            `File "${e}" has an unsupported format. Please upload PNG, JPG, WebP images or a PDF.`,
          oneModel: "You can attach one 3D model per message.",
          modelTooLarge:
            "This model is over 25 MB. Please compress it and try again.",
          modelUploadFailed:
            "We couldn't upload your 3D model. Please try again.",
          photosNotUploaded:
            "Some photos didn't upload. You can add them in the chat later.",
          messageNotSent: "Your message wasn't sent yet.",
          sendAgain: "Send again",
        },
        model: { label: "3D model", remove: "Remove 3D model" },
        tooltips: {
          add: "Add files",
          voice: "Speech to text",
          send: "Send",
          visualEdit: "Select elements on your site to edit them directly",
          enhance: "Improve your prompt with AI",
        },
      },
      dividers: { or: "or" },
      buttons: {
        close: t.COMMON_STRINGS.buttons.CLOSE,
        upgradePlan: t.COMMON_STRINGS.buttons.UPGRADE_PLAN,
      },
      select: {
        province: {
          placeholder: "Select a province/state",
          selectCountryFirst: "Select a country first",
          noProvincesAvailable: "No provinces available",
          searchPlaceholder: "Search province/state",
          notFound: "Province/state not found.",
        },
        country: {
          placeholder: "Select a country",
          searchPlaceholder: "Search country",
          notFound: "Country not found.",
        },
      },
      dataStates: {
        error: {
          title: "Failed to load data",
          description: "Something went wrong while loading the data.",
          chartDescription:
            "Something went wrong while loading the chart data.",
        },
        empty: {
          title: "No data available",
          tableDescription: "There are no items to display.",
          chartDescription:
            "There is no data to display for the selected period.",
        },
      },
      chat: {
        imageMessage: {
          generatingImage: "Generating Image",
          generationImageAlt: "Generation Image",
        },
      },
      preview: {
        editMode: {
          title: "Visual edit",
          selectPrompt: "Click on any element on your site to edit it.",
          describeChanges: (e) => `Describe your changes to this ${e}.`,
          text: {
            title: "You selected Text",
            description:
              "Use the prompt box below for more advanced text edits like colors, fonts, and sizing.",
          },
          image: {
            title: "You selected Image",
            description:
              "Use the prompt box below to describe the image you want, or use the toolbar to replace it.",
          },
          button: {
            title: "You selected Button",
            description:
              "Use the prompt box below to modify the button text, link, or style.",
          },
          section: {
            title: "You selected Section",
            description:
              "Use the prompt box below to modify this section's layout or content.",
          },
          generic: {
            title: "You selected an Element",
            description: "Use the prompt box below to describe your changes.",
          },
          selectImage: {
            title: "Select an image",
            description: "Click an image on your site to replace it",
          },
          noSelection: "Click on any element on your site to edit it.",
          imageHint:
            "Use the left panel to upload, generate, or browse images.",
          otherElementHint:
            "Use the prompt box on the left to describe changes to this element.",
          inputPlaceholder: "Ask Webild how to modify the selected element...",
          modes: {
            freeform: "Edit anything",
            text: "Edit text",
            image: "Edit images",
          },
          selectedLabel: (e) =>
            `Describe changes to this ${e.toLowerCase()} in the prompt box`,
          cancel: "Cancel",
          showToolbar: "Show edit tools",
          changeCount: (e, t) =>
            `${e}${t ? ` ${t}` : ""} change${1 === e ? "" : "s"}`,
          freeformMode: { selectPrompt: "Select any element to edit" },
          textMode: { selectPrompt: "Select text to edit" },
          imageMode: {
            selectPrompt: "Select an image to edit",
            selectedHint: "Use the left panel to edit this image",
          },
          buttonEditor: {
            linkType: "Link type",
            label: "Label",
            section: "Section",
            sectionHelper: "Select a section on this page",
            page: "Page",
            url: "URL",
            phone: "Phone",
            email: "Email",
            placeholders: {
              url: "https://...",
              phone: "tel:+1234567890",
              email: "mailto:example@email.com",
              page: "Select a page",
            },
          },
        },
        block: {
          selectedBlock: "Selected block",
          selectedPage: "Selected page",
        },
        item: { defaultSubtitle: "New page" },
      },
    };
    e.s(["UI_STRINGS", 0, i]);
  },
  618566,
  (e, t, i) => {
    t.exports = e.r(976562);
  },
  486098,
  (e) => {
    "use strict";
    var t = e.i(768834),
      i = e.i(579473);
    let r = (0, t.create)()(
      (0, i.devtools)(
        (e, t) => ({
          activeView: "bilder",
          previewDevice: "desktop",
          isSidebarOpen: !1,
          isSidebarHovered: !1,
          isSidebarExpanded: !0,
          isPreviewExpanded: !1,
          allTasksCompleted: !1,
          previewStage: 0,
          lastCompletedMessageId: null,
          isChatCollapsed: !1,
          dashboardCategory: "website",
          isSettingsModalOpen: !1,
          settingsModalTab: null,
          currentProject: null,
          selectedBlocks: [],
          selectedPages: [],
          removingBlockId: null,
          projectStates: new Map(),
          loadingMessages: [],
          projectMessageCallbacks: new Map(),
          currentPrompt: null,
          skipLoadingAnimation: !1,
          getProjectState: (e) =>
            t().projectStates.get(e) || {
              isGenerating: null,
              hasReceivedApiResponse: !1,
              isSubmittingMessage: !1,
              versionStatus: void 0,
            },
          setProjectIsGenerating: (t, i) =>
            e((e) => {
              let r = new Map(e.projectStates),
                a = r.get(t) || {
                  isGenerating: null,
                  hasReceivedApiResponse: !1,
                  isSubmittingMessage: !1,
                  versionStatus: void 0,
                };
              return (
                r.set(t, { ...a, isGenerating: i }),
                { projectStates: r }
              );
            }),
          setProjectHasReceivedApiResponse: (t, i) =>
            e((e) => {
              let r = new Map(e.projectStates),
                a = r.get(t) || {
                  isGenerating: null,
                  hasReceivedApiResponse: !1,
                  isSubmittingMessage: !1,
                  versionStatus: void 0,
                };
              return (
                r.set(t, { ...a, hasReceivedApiResponse: i }),
                { projectStates: r }
              );
            }),
          setProjectIsSubmittingMessage: (t, i) =>
            e((e) => {
              let r = new Map(e.projectStates),
                a = r.get(t) || {
                  isGenerating: null,
                  hasReceivedApiResponse: !1,
                  isSubmittingMessage: !1,
                  versionStatus: void 0,
                };
              return (
                r.set(t, { ...a, isSubmittingMessage: i }),
                { projectStates: r }
              );
            }),
          setProjectVersionStatus: (t, i) =>
            e((e) => {
              let r = new Map(e.projectStates),
                a = r.get(t) || {
                  isGenerating: null,
                  hasReceivedApiResponse: !1,
                  isSubmittingMessage: !1,
                  versionStatus: void 0,
                };
              return (
                r.set(t, { ...a, versionStatus: i }),
                { projectStates: r }
              );
            }),
          clearProjectState: (t) =>
            e((e) => {
              let i = new Map(e.projectStates);
              return (i.delete(t), { projectStates: i });
            }),
          setActiveView: (t) => e({ activeView: t }),
          setPreviewDevice: (t) => e({ previewDevice: t }),
          toggleSidebar: () => e((e) => ({ isSidebarOpen: !e.isSidebarOpen })),
          setSidebarOpen: (t) => e({ isSidebarOpen: t }),
          toggleSidebarExpanded: () =>
            e((e) => ({ isSidebarExpanded: !e.isSidebarExpanded })),
          setSidebarExpanded: (t) => e({ isSidebarExpanded: t }),
          togglePreviewExpanded: () =>
            e((e) => ({ isPreviewExpanded: !e.isPreviewExpanded })),
          setPreviewExpanded: (t) => e({ isPreviewExpanded: t }),
          handleAllTasksCompleted: (i) => {
            let { lastCompletedMessageId: r } = t();
            (i && i === r) ||
              e((e) => ({
                allTasksCompleted: !0,
                previewStage: e.previewStage + 1,
                lastCompletedMessageId: i || null,
              }));
          },
          handleResetPreview: () => e({ allTasksCompleted: !1 }),
          setChatCollapsed: (t) => e({ isChatCollapsed: t }),
          setDashboardCategory: (t) => e({ dashboardCategory: t }),
          setSettingsModalOpen: (t) => e({ isSettingsModalOpen: t }),
          setSettingsModalTab: (t) => e({ settingsModalTab: t }),
          setCurrentProject: (t) => e({ currentProject: t }),
          toggleSelectedBlock: (t) =>
            e((e) =>
              e.selectedBlocks.some((e) => e.id === t.id)
                ? {
                    selectedBlocks: e.selectedBlocks.filter(
                      (e) => e.id !== t.id,
                    ),
                  }
                : { selectedBlocks: [...e.selectedBlocks, t] },
            ),
          removeSelectedBlock: (t) =>
            e((e) => ({
              selectedBlocks: e.selectedBlocks.filter((e) => e.id !== t),
            })),
          animateAndRemoveBlock: (t) => {
            (e({ removingBlockId: t }),
              setTimeout(() => {
                e((e) => ({
                  selectedBlocks: e.selectedBlocks.filter((e) => e.id !== t),
                  removingBlockId: null,
                }));
              }, 300));
          },
          clearSelectedBlocks: () => e({ selectedBlocks: [] }),
          addPreviewItem: (t) =>
            e((e) =>
              e.selectedPages.some((e) => e.id === t.id)
                ? e
                : { selectedPages: [...e.selectedPages, t] },
            ),
          removePreviewItem: (t) =>
            e((e) => ({
              selectedPages: e.selectedPages.filter((e) => e.id !== t),
            })),
          clearPreviewItems: () => e({ selectedPages: [] }),
          setLoadingMessages: (t) => e({ loadingMessages: t }),
          setCurrentPrompt: (t) => e({ currentPrompt: t }),
          setSkipLoadingAnimation: (t) => e({ skipLoadingAnimation: t }),
          hasSandboxLoadedOnce: !1,
          setHasSandboxLoadedOnce: (t) => e({ hasSandboxLoadedOnce: t }),
          currentPageRoute: null,
          setCurrentPageRoute: (t) => e({ currentPageRoute: t }),
          totalProjectCount: null,
          setTotalProjectCount: (t) => e({ totalProjectCount: t }),
          isBobSuggestionsExpanded: !1,
          setBobSuggestionsExpanded: (t) => e({ isBobSuggestionsExpanded: t }),
          bobSuggestionsShine: !1,
          setBobSuggestionsShine: (t) => e({ bobSuggestionsShine: t }),
          shouldOpenImageGeneration: !1,
          setShouldOpenImageGeneration: (t) =>
            e({ shouldOpenImageGeneration: t }),
          isErrorPage: !1,
          setIsErrorPage: (t) => e({ isErrorPage: t }),
          mobileBuildView: "preview",
          setMobileBuildView: (t) => e({ mobileBuildView: t }),
          generationStatus: null,
          setGenerationStatus: (t) => e({ generationStatus: t }),
          isScrollPaywalled: !1,
          setIsScrollPaywalled: (t) => e({ isScrollPaywalled: t }),
          setProjectMessageCallbacks: (t, i) =>
            e((e) => {
              let r = new Map(e.projectMessageCallbacks);
              return (r.set(t, i), { projectMessageCallbacks: r });
            }),
          getProjectMessageCallbacks: (e) =>
            t().projectMessageCallbacks.get(e) || {},
          clearProjectMessageCallbacks: (t) =>
            e((e) => {
              let i = new Map(e.projectMessageCallbacks);
              return (i.delete(t), { projectMessageCallbacks: i });
            }),
          isSandboxSleeping: !1,
          setIsSandboxSleeping: (t) => e({ isSandboxSleeping: t }),
          isSandboxReady: !1,
          setIsSandboxReady: (t) => e({ isSandboxReady: t }),
          projectMutateCallbacks: new Map(),
          setProjectMutateCallback: (t, i) =>
            e((e) => {
              let r = new Map(e.projectMutateCallbacks);
              return (r.set(t, i), { projectMutateCallbacks: r });
            }),
          getProjectMutateCallback: (e) => t().projectMutateCallbacks.get(e),
          clearProjectMutateCallback: (t) =>
            e((e) => {
              let i = new Map(e.projectMutateCallbacks);
              return (i.delete(t), { projectMutateCallbacks: i });
            }),
        }),
        { name: "ui-store" },
      ),
    );
    e.s(["useUIStore", 0, r]);
  },
  355269,
  (e) => {
    "use strict";
    var t = e.i(726288),
      i = e.i(711519);
    let r = ["executed", "failed", "stopped", "published"],
      a = ["drafted", "processing"],
      o = ["stopped", "executed", "published", "failed", "contextNeeded"],
      s = ["executed", "published"],
      n = (e) => "awaitingPayment" === e,
      l = () => t.sessionStorageUtils.getLimits()?.needs_upgrade === !0,
      d = (e) => "drafted" === e,
      c = (e, t = Date.now()) => {
        if (!e || !d(e.version_status) || e.job_id) return null;
        let i = Date.parse(e.updatedAt);
        return Number.isNaN(i) ? null : Math.max(0, i + 12e4 - t);
      };
    e.s([
      "effectiveVersionStatus",
      0,
      (e, t = Date.now()) =>
        ((e, t = Date.now()) => 0 === c(e, t))(e, t)
          ? "failed"
          : e?.version_status,
      "isAwaitingPaymentStatus",
      0,
      n,
      "isCompletedStatus",
      0,
      (e) => !!e && r.includes(e),
      "isContextNeededStatus",
      0,
      (e) => "contextNeeded" === e && !r.includes(e),
      "isDraftedStatus",
      0,
      d,
      "isFailedStatus",
      0,
      (e) => "failed" === e,
      "isGeneratingStatus",
      0,
      (e) => !!e && a.includes(e),
      "isInputEnabledStatus",
      0,
      (e) => !!e && o.includes(e),
      "isPaywallBlocked",
      0,
      (e) => n(e) || l(),
      "isProcessingStatus",
      0,
      (e) => "processing" === e,
      "isSuccessStatus",
      0,
      (e) => !!e && s.includes(e),
      "openOutOfCreditsPricing",
      0,
      () => {
        let e = t.sessionStorageUtils.getLimits()?.free_credits_reset_at;
        i.useModalStore.getState().openModal(
          "pricing",
          e
            ? {
                source: "credits_out",
                outOfCredits: !0,
                freeCreditsResetAt: e,
              }
            : { source: "credits", outOfCredits: !0 },
        );
      },
      "openPricingIfUpgradeNeeded",
      0,
      (e = !1) =>
        e && !l()
          ? t.sessionStorageUtils.getLimits()?.new_site_locked === !0 &&
            (i.useModalStore
              .getState()
              .openModal("pricing", { source: "second_site" }),
            !0)
          : !!l() &&
            (i.useModalStore
              .getState()
              .openModal("pricing", { source: "credits", outOfCredits: !0 }),
            !0),
      "staleDraftRemainingMs",
      0,
      c,
    ]);
  },
]);
