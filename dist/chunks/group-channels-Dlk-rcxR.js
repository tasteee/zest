import { c as o } from "./group-context-W2CmkHqc.js";
const a = (e) => JSON.stringify(e), n = (e, s) => {
  if (!e || e === "[]") return !1;
  try {
    const r = JSON.parse(e);
    return Array.isArray(r) && r.includes(s);
  } catch {
    return !1;
  }
}, i = o("radio-group", {
  inGroup: !1,
  value: void 0
}), p = o("checkbox-group", {
  inGroup: !1,
  valuesKey: "[]",
  groupHost: void 0
}), u = o("chip-group", {
  inGroup: !1,
  valuesKey: "[]"
}), c = o("toggle-button-group", {
  inGroup: !1,
  valuesKey: "[]"
}), l = o("stepper", {
  inGroup: !1,
  current: 0,
  isVertical: !1,
  isNavigable: !1,
  revision: 0
}), f = o("accordion", {
  inGroup: !1,
  openKey: "[]",
  accordionHost: void 0
});
export {
  f as A,
  p as C,
  i as R,
  l as S,
  c as T,
  u as a,
  n as h,
  a as s
};
