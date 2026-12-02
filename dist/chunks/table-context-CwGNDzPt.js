import { c as i } from "./group-context-W2CmkHqc.js";
const d = i("table", {
  inTable: !1,
  sortBy: void 0,
  sortDirection: void 0,
  selectionMode: "none",
  selectedRowsKey: "[]",
  expandedRowsKey: "[]",
  hiddenColumnsKey: "[]",
  isStickyHeader: !1,
  isStriped: !1,
  isClickable: !1,
  isExpandable: !1,
  isLoading: !1,
  allSelected: !1,
  someSelected: !1,
  hasGridRole: !1
}), f = i("table-head", {
  inHead: !1
}), m = (e) => JSON.stringify(e), u = (e, t) => {
  if (!t || !e || e === "[]") return !1;
  try {
    const r = JSON.parse(e);
    return Array.isArray(r) && r.includes(t);
  } catch {
    return !1;
  }
}, c = new Intl.Collator(void 0, { numeric: !0, sensitivity: "base" }), s = (e) => {
  if (typeof e == "number") return e;
  const t = String(e ?? "").replace(/[^0-9eE.+-]/g, ""), r = Number(t);
  return Number.isFinite(r) ? r : Number.NEGATIVE_INFINITY;
}, a = (e) => {
  if (e instanceof Date) return e.getTime();
  if (typeof e == "number") return e;
  const t = Date.parse(String(e ?? ""));
  return Number.isFinite(t) ? t : Number.NEGATIVE_INFINITY;
}, b = (e, t, r = "text", o = "ascending") => {
  const n = o === "ascending" ? 1 : -1;
  return r === "number" ? n * (s(e) - s(t)) : r === "date" ? n * (a(e) - a(t)) : n * c.compare(String(e ?? "").trim(), String(t ?? "").trim());
};
export {
  d as T,
  f as a,
  b as c,
  u as h,
  m as s
};
