const m = (s) => String(s).padStart(2, "0"), c = (s) => {
  if (!s) return null;
  const e = s.trim().toLowerCase();
  if (!e) return null;
  const n = e.match(/^(\d{1,2})(?::?(\d{2}))?(?::\d{2})?\s*(am|pm)?$/);
  if (!n) return null;
  let t = Number(n[1]);
  const i = n[2] !== void 0 ? Number(n[2]) : 0, r = n[3];
  if (!Number.isFinite(t) || !Number.isFinite(i) || i < 0 || i > 59) return null;
  if (r) {
    if (t < 1 || t > 12) return null;
    r === "pm" && t < 12 && (t += 12), r === "am" && t === 12 && (t = 0);
  } else if (t < 0 || t > 23)
    return null;
  return t * 60 + i;
}, a = (s) => {
  const e = (Math.round(s) % 1440 + 1440) % 1440, n = Math.floor(e / 60), t = e % 60;
  return `${m(n)}:${m(t)}`;
}, l = (s, e = "24") => {
  const n = c(s);
  if (n === null) return s;
  const t = Math.floor(n / 60), i = n % 60;
  if (e === "24") return `${m(t)}:${m(i)}`;
  const r = t >= 12 ? "PM" : "AM", u = t % 12 === 0 ? 12 : t % 12;
  return `${m(u)}:${m(i)} ${r}`;
}, f = (s, e, n, t) => {
  let r = (((c(s) ?? 540) + e) % 1440 + 1440) % 1440;
  const u = c(n), o = c(t);
  return u !== null && r < u && (r = u), o !== null && r > o && (r = o), a(r);
}, p = (s = 30, e, n) => {
  const t = Math.max(1, Math.min(240, Math.round(s) || 30)), i = c(e) ?? 0, r = c(n) ?? 1439, u = [];
  for (let o = 0; o < 1440; o += t)
    o >= i && o <= r && u.push(a(o));
  return u;
}, d = (s) => {
  if (!s) return { date: "", time: "" };
  const [e = "", n = ""] = s.trim().split(/[T ]/);
  return { date: e, time: n.slice(0, 5) };
};
export {
  f as a,
  p as b,
  l as f,
  a as m,
  c as p,
  d as s
};
