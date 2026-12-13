import { a as e } from "./chunk-BEqpzyXh.js";
import { t } from "./react-CFRkDy7n.js";
import { D as n, i as r, rt as i } from "./react-azkLsmaj.js";
var a = e(t(), 1);
function o(e) {
  let t = i(() => n(e)),
    { isStatic: o } = (0, a.useContext)(r);
  if (o) {
    let [, n] = (0, a.useState)(e);
    (0, a.useEffect)(() => t.on(`change`, n), []);
  }
  return t;
}
export { o as t };
