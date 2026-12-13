import { a as e } from "./chunk-BEqpzyXh.js";
import { t } from "./react-CFRkDy7n.js";
import { n } from "./chunk-QFMPRPBF-DR7tCLsz.js";
import { t as r } from "./jsx-runtime-BAjjBXwY.js";
import { i, n as a, r as o } from "./libraryData-DKZ1th25.js";
var s = e(t(), 1),
  c = r();
function l({ decisions: e }) {
  let [t, n] = (0, s.useState)(!1);
  return (0, c.jsx)(`button`, {
    onClick: async () => {
      let t = JSON.stringify(e, null, 2);
      try {
        await navigator.clipboard.writeText(t);
      } catch {
        window.prompt(`Copy the decisions`, t);
      }
      (n(!0), setTimeout(() => n(!1), 2e3));
    },
    className: `rounded-full bg-emerald-600 px-4 py-1 text-sm text-white`,
    children: t ? `Copied` : `Export decisions (${Object.keys(e).length})`,
  });
}
function u({ home: e, existing: t = [], group: r }) {
  let { tiles: l, cards: u } = (0, s.useMemo)(() => {
    let n = new Map(a.map((e) => [i(e.name), e])),
      s = t.map((e) => ({ ...e, item: n.get(i(e.title)) })),
      c =
        r === void 0
          ? s
          : s.filter((e) => (e.item ? e.item.group === r : r === ``)),
      l = new Set(s.flatMap((e) => (e.item ? [e.item.id] : [])));
    return {
      tiles: c,
      cards: a
        .filter(
          (t) =>
            (r === void 0 ? t.home === e : r !== `` && t.group === r && o(t)) &&
            !l.has(t.id),
        )
        .sort((e, t) => e.title.localeCompare(t.title)),
    };
  }, [t, e, r]);
  return !l.length && !u.length
    ? null
    : (0, c.jsxs)(`div`, {
        className: `grid grid-cols-2 gap-4 lg:grid-cols-4`,
        children: [
          l.map((e) =>
            (0, c.jsx)(
              n,
              {
                to: e.href,
                children: (0, c.jsx)(`div`, {
                  className: `relative flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-lg p-6 text-center card transition-opacity hover:opacity-80`,
                  children: (0, c.jsx)(`h3`, {
                    className: `text-xl font-normal`,
                    children: e.title,
                  }),
                }),
              },
              e.href,
            ),
          ),
          u.map((e) =>
            (0, c.jsx)(
              n,
              {
                to: `/library/item/${e.id}`,
                children: (0, c.jsx)(`div`, {
                  className: `relative flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-lg p-6 text-center card transition-opacity hover:opacity-80`,
                  children: (0, c.jsx)(`h3`, {
                    className: `text-xl font-normal`,
                    children: e.title,
                  }),
                }),
              },
              e.id,
            ),
          ),
        ],
      });
}
export { u as n, l as t };
