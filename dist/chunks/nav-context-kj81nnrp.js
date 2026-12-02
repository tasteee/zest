import { c as s } from "./group-context-W2CmkHqc.js";
const r = s("breadcrumbs", {
  inBreadcrumbs: !1
}), o = s("sidebar", {
  inSidebar: !1,
  value: void 0,
  isCollapsed: !1
}), l = s("nav-menu", {
  inNavMenu: !1,
  value: void 0,
  openKey: null,
  isCompact: !1
}), c = s("tree", {
  inTree: !1,
  selectionMode: "single",
  selectedIdsKey: "[]",
  expandedIdsKey: "[]",
  doesShowGuides: !1
}), d = (e, a) => {
  if (!a || !e || e === "[]") return !1;
  try {
    const n = JSON.parse(e);
    return Array.isArray(n) && n.includes(a);
  } catch {
    return !1;
  }
}, i = (e) => !!e.querySelector(":scope > a, :scope > z-link");
export {
  r as B,
  l as N,
  o as S,
  c as T,
  d as a,
  i as h
};
