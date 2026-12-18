import { f as l, k as p } from "./define-element-Cn3i3xWi.js";
import { u as h } from "./use-prop-BQfR5v1d.js";
import { c as m, r as b } from "./presence-XXZe3ZpA.js";
import { g, a as v } from "./focus-aE5y9_7D.js";
const O = (t) => {
  if (!t.isConnected) return !1;
  m(t);
  const s = t.open;
  return s || (delete t.dataset.state, t.showModal(), t.offsetWidth), t.dataset.state = "open", !s;
}, w = (t, s) => {
  !t.open || t.dataset.state === "closing" || b(t, () => {
    t.open && t.close();
  });
}, y = (t, s) => {
  if (t.key !== "Tab" || !s) return;
  const e = g(s);
  if (e.length === 0) return;
  const c = e.indexOf(v());
  t.shiftKey && c <= 0 ? (t.preventDefault(), e[e.length - 1].focus()) : !t.shiftKey && (c < 0 || c === e.length - 1) && (t.preventDefault(), e[0].focus());
}, k = (t, s, e) => {
  t.preventDefault(), e || s();
}, u = (t, s) => {
  const e = s.getBoundingClientRect();
  return e.width === 0 && e.height === 0 ? !1 : t.clientX < e.left || t.clientX > e.right || t.clientY < e.top || t.clientY > e.bottom;
}, Y = (t, s) => {
  const e = l(), c = l(!1), [r, a] = h("isOpen"), i = () => a(!1), f = s ?? i;
  return p(() => {
    const n = e.current;
    if (!n) return;
    c.current = !1;
    const o = () => {
      n.open || (r && i(), t.close());
    };
    return n.addEventListener("close", o), r ? O(n) && t.open() : w(n), () => n.removeEventListener("close", o);
  }, [r]), { dialogRef: e, setIsOpen: a, close: i, handlers: { onpointerdown: (n) => {
    const o = e.current;
    c.current = !!o && !t.isStatic && n.target === o && u(n, o);
  }, onclick: (n) => {
    const o = e.current, d = c.current;
    if (c.current = !1, !o || t.isStatic || n.target !== o || !r) return;
    (n.detail === 0 && n.clientX === 0 && n.clientY === 0 || d && u(n, o)) && f();
  }, oncancel: (n) => k(n, f, t.isStatic || !r), onkeydown: (n) => y(n, e.current) } };
};
export {
  w as c,
  k as i,
  O as o,
  y as t,
  Y as u
};
