import { c as l } from "./group-context-W2CmkHqc.js";
const f = l("option-list", {
  inList: !1,
  selectedValuesKey: "[]",
  activeValue: void 0,
  query: "",
  isFiltering: !1,
  isDisabled: !1
}), b = l("option-group", {
  inGroup: !1,
  isDisabled: !1
}), m = (e) => JSON.stringify(e), A = (e, r) => {
  if (!r || !e || e === "[]") return !1;
  try {
    const t = JSON.parse(e);
    return Array.isArray(t) && t.includes(r);
  } catch {
    return !1;
  }
}, d = (e) => {
  var s;
  const r = (s = e.getAttribute("label")) == null ? void 0 : s.trim();
  if (r) return r;
  let t = "";
  for (const o of Array.from(e.childNodes)) {
    if (o.nodeType === Node.ELEMENT_NODE) {
      const n = o.getAttribute("slot");
      if (n === "start" || n === "end") continue;
    }
    t += o.textContent ?? "";
  }
  return t.replace(/\s+/g, " ").trim() || e.getAttribute("value") || "";
}, y = (e) => Array.from(e.querySelectorAll("z-option")).filter((t) => !t.hasAttribute("is-hidden")).map((t) => {
  var a, c;
  const i = t.getAttribute("value") ?? "", s = d(t), o = ((a = t.getAttribute("description")) == null ? void 0 : a.trim()) ?? "", n = ((c = t.getAttribute("keywords")) == null ? void 0 : c.trim()) ?? "", u = t.hasAttribute("is-disabled") || !!t.closest("z-option-group[is-disabled]");
  return { el: t, value: i, label: s, description: o, keywords: n, isDisabled: u };
}), g = (e, r, t = "", i = "") => {
  const s = r.trim().toLowerCase();
  return s ? e.toLowerCase().includes(s) || t.toLowerCase().includes(s) || i.toLowerCase().includes(s) : !0;
};
export {
  f as O,
  b as a,
  y as c,
  A as h,
  g as m,
  d as r,
  m as s
};
