import { o as a, j as e, F as c } from "./define-element-Cn3i3xWi.js";
const h = {
  png: "image",
  jpg: "image",
  jpeg: "image",
  gif: "image",
  webp: "image",
  svg: "image",
  avif: "image",
  heic: "image",
  mp4: "video",
  mov: "video",
  webm: "video",
  mkv: "video",
  avi: "video",
  mp3: "audio",
  wav: "audio",
  flac: "audio",
  aac: "audio",
  ogg: "audio",
  m4a: "audio",
  zip: "archive",
  tar: "archive",
  gz: "archive",
  tgz: "archive",
  "7z": "archive",
  rar: "archive",
  csv: "sheet",
  xls: "sheet",
  xlsx: "sheet",
  numbers: "sheet",
  ods: "sheet",
  ts: "code",
  tsx: "code",
  js: "code",
  jsx: "code",
  json: "code",
  html: "code",
  css: "code",
  py: "code",
  rs: "code",
  go: "code",
  md: "code",
  yml: "code",
  yaml: "code",
  pdf: "pdf"
}, l = (i, r) => {
  const t = String(i ?? "").trim().toLowerCase();
  if (t) {
    if (t === "image" || t.startsWith("image/")) return "image";
    if (t === "video" || t.startsWith("video/")) return "video";
    if (t === "audio" || t.startsWith("audio/")) return "audio";
    if (t === "pdf" || t.includes("pdf")) return "pdf";
    if (t === "archive" || /zip|compressed|tar|gzip|7z|rar/.test(t)) return "archive";
    if (t === "sheet" || /sheet|csv|excel/.test(t)) return "sheet";
    if (t === "code" || /json|javascript|typescript|xml|html|css|code/.test(t)) return "code";
  }
  const d = String(r ?? "").trim().toLowerCase(), s = d.lastIndexOf(".");
  if (s > 0 && s < d.length - 1) {
    const o = d.slice(s + 1);
    if (h[o]) return h[o];
  }
  return "document";
}, u = (i) => {
  if (i == null || i === "") return "";
  const r = Number(i);
  return !Number.isFinite(r) || r < 0 ? String(i) : r < 1024 ? `${r} B` : r < 1024 * 1024 ? `${(r / 1024).toFixed(1).replace(/\.0$/, "")} KB` : r < 1024 * 1024 * 1024 ? `${(r / (1024 * 1024)).toFixed(1).replace(/\.0$/, "")} MB` : `${(r / (1024 * 1024 * 1024)).toFixed(2).replace(/\.?0+$/, "")} GB`;
}, m = (i) => {
  switch (i) {
    case "image":
      return /* @__PURE__ */ a(c, { children: [
        /* @__PURE__ */ e("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }),
        /* @__PURE__ */ e("circle", { cx: "9", cy: "9", r: "2" }),
        /* @__PURE__ */ e("path", { d: "M21 15l-5-5L5 21" })
      ] });
    case "video":
      return /* @__PURE__ */ a(c, { children: [
        /* @__PURE__ */ e("rect", { x: "2", y: "4", width: "15", height: "16", rx: "2" }),
        /* @__PURE__ */ e("path", { d: "M17 9l5-3v12l-5-3" })
      ] });
    case "audio":
      return /* @__PURE__ */ a(c, { children: [
        /* @__PURE__ */ e("path", { d: "M9 18V5l12-2v13" }),
        /* @__PURE__ */ e("circle", { cx: "6", cy: "18", r: "3" }),
        /* @__PURE__ */ e("circle", { cx: "18", cy: "16", r: "3" })
      ] });
    case "archive":
      return /* @__PURE__ */ a(c, { children: [
        /* @__PURE__ */ e("rect", { x: "3", y: "4", width: "18", height: "16", rx: "2" }),
        /* @__PURE__ */ e("path", { d: "M3 9h18" }),
        /* @__PURE__ */ e("path", { d: "M10 13h4" })
      ] });
    case "sheet":
      return /* @__PURE__ */ a(c, { children: [
        /* @__PURE__ */ e("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }),
        /* @__PURE__ */ e("path", { d: "M3 9h18M3 15h18M9 3v18" })
      ] });
    case "code":
      return /* @__PURE__ */ a(c, { children: [
        /* @__PURE__ */ e("path", { d: "M9 9l-3 3 3 3" }),
        /* @__PURE__ */ e("path", { d: "M15 9l3 3-3 3" }),
        /* @__PURE__ */ e("path", { d: "M13 7l-2 10" })
      ] });
    case "pdf":
    case "document":
    default:
      return /* @__PURE__ */ a(c, { children: [
        /* @__PURE__ */ e("path", { d: "M14 3v5h5" }),
        /* @__PURE__ */ e("path", { d: "M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
        /* @__PURE__ */ e("path", { d: "M8 13h8M8 17h5" })
      ] });
  }
};
export {
  m as a,
  u as f,
  l as r
};
