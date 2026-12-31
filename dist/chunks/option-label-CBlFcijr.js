import { u as m, f, k as i } from "./define-element-Cn3i3xWi.js";
import { u as h } from "./hooks-Bi6WwU8Q.js";
import { h as p } from "./slot-BEZITgh8.js";
const y = (t) => {
  const u = m(), o = f(), [a, c] = h(
    () => {
      var e;
      return [...((e = u.current) == null ? void 0 : e.childNodes) ?? []].some((n) => {
        var r;
        return !!((r = n.textContent) != null && r.trim()) || n.nodeType === 1;
      });
    }
  ), s = () => c(p(o.current));
  return i(s, [t]), { slotRef: o, syncSlot: s, hasLabel: !!(t != null && t.trim()) || a };
};
export {
  y as u
};
