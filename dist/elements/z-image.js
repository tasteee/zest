// @ts-self-types="./z-image.d.ts"
import { c as R, a as F, e as h, f as H, k as P, j as i, o as m, d as W } from "../chunks/define-element-Cn3i3xWi.js";
import { i as $ } from "../chunks/interaction-styles-DuizKgDH.js";
import { s as A } from "../chunks/accessible-Db6mPmsR.js";
import { u as b } from "../chunks/hooks-Bi6WwU8Q.js";
import { o as v } from "../chunks/prop-types-CXduLMJE.js";
import { u as I } from "../chunks/locale-DQ_PhFLX.js";
const O = R`
	:host {
		display: block;
		min-width: 0;
	}

	:host([is-hidden]) {
		display: none;
	}

	figure {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
		margin: 0;
	}

	.frame {
		position: relative;
		width: 100%;
		overflow: hidden;
		border-radius: var(--z-image-radius, var(--radius-md));
		background: var(--z-image-bg, var(--surface-subtle));
	}

	:host([radius='none']) .frame { border-radius: var(--z-image-radius, 0); }
	:host([radius='sm']) .frame { border-radius: var(--z-image-radius, var(--radius-sm)); }
	:host([radius='lg']) .frame { border-radius: var(--z-image-radius, var(--radius-lg)); }
	:host([radius='xl']) .frame { border-radius: var(--z-image-radius, var(--radius-xl)); }
	:host([radius='full']) .frame { border-radius: var(--z-image-radius, var(--radius-full)); }

	.frame.is-waiting {
		aspect-ratio: 16 / 9;
	}

	.frame.is-loaded {
		background: transparent;
	}

	img {
		display: block;
		width: 100%;
		height: auto;
		opacity: 0;
		transition: opacity var(--motion-slow) var(--ease-enter);
	}

	.frame.has-ratio img,
	.frame.is-waiting img {
		position: absolute;
		inset: 0;
		height: 100%;
	}

	.frame.is-loaded img {
		opacity: 1;
	}

	.frame.is-failed img {
		display: none;
	}

	.shimmer {
		position: absolute;
		inset: 0;
		background: linear-gradient(
			100deg,
			transparent 30%,
			color-mix(in oklch, var(--text-primary) 6%, transparent) 50%,
			transparent 70%
		);
		background-size: 200% 100%;
		animation: z-image-shimmer 1.6s linear infinite;
	}

	@keyframes z-image-shimmer {
		from { background-position: 150% 0; }
		to { background-position: -50% 0; }
	}

	.fallback {
		position: absolute;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--text-tertiary);
	}

	.fallback svg {
		width: 1.5rem;
		height: 1.5rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.5;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.frame.is-failed.is-waiting {
		aspect-ratio: 16 / 9;
	}

	figcaption {
		color: var(--text-secondary);
		font-size: var(--font-size-sm);
		line-height: var(--line-height-snug);
	}

	figcaption[hidden] {
		display: none;
	}

	@media (prefers-reduced-motion: reduce) {
		.shimmer {
			animation: none;
		}
	}
`, U = () => /* @__PURE__ */ m("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
  /* @__PURE__ */ i("rect", { x: "3", y: "4", width: "18", height: "16", rx: "2.5" }),
  /* @__PURE__ */ i("circle", { cx: "9", cy: "10", r: "1.75" }),
  /* @__PURE__ */ i("path", { d: "M21 16l-5-5-9 9" })
] }), V = (a) => {
  if (!a) return;
  const t = a.replace(":", "/").trim();
  if (/^\d+(\.\d+)?(\s*\/\s*\d+(\.\d+)?)?$/.test(t))
    return t;
}, D = F(
  (a) => {
    const t = I(), r = H(), [u, s] = b("loading"), [y, p] = b(!1);
    P(() => {
      const e = r.current, c = !!(e != null && e.complete) && ((e == null ? void 0 : e.naturalWidth) ?? 0) > 0;
      s(c ? "loaded" : "loading");
    }, [a.src, a.srcset]);
    const k = () => {
      s("loaded");
      const e = r.current;
      a.load({ width: (e == null ? void 0 : e.naturalWidth) ?? 0, height: (e == null ? void 0 : e.naturalHeight) ?? 0 });
    }, x = () => {
      s("failed"), a.error({ src: a.src ?? "" });
    }, z = (e) => {
      const c = e.target;
      p(c.assignedNodes().length > 0);
    }, f = V(a.ratio), o = !!f, g = !!a.src || !!a.srcset, n = u === "loaded", l = u === "failed" || !g, S = !n && !l, w = !o && !n, j = ["frame"].concat(o ? ["has-ratio"] : []).concat(w ? ["is-waiting"] : []).concat(n ? ["is-loaded"] : []).concat(l ? ["is-failed"] : []).join(" "), B = o ? { aspectRatio: f } : {}, C = { objectFit: a.fit ?? "cover", objectPosition: a.focalPoint ?? "center" }, L = !!a.caption || y, d = a.alt ?? "", E = d ? `${d}. ${t("imageUnavailable")}` : t("imageUnavailable");
    return /* @__PURE__ */ i("host", { shadowDom: !0, children: /* @__PURE__ */ m("figure", { children: [
      /* @__PURE__ */ m("div", { class: j, part: "base frame", style: B, children: [
        g && /* @__PURE__ */ i(
          "img",
          {
            ref: r,
            part: "image",
            src: a.src,
            srcset: a.srcset,
            sizes: a.sizes,
            alt: d,
            loading: a.isEager ? "eager" : "lazy",
            decoding: "async",
            style: C,
            onload: k,
            onerror: x
          }
        ),
        S && /* @__PURE__ */ i("span", { class: "shimmer", "aria-hidden": "true" }),
        l && /* @__PURE__ */ i("div", { class: "fallback", role: "img", "aria-label": E, children: /* @__PURE__ */ i("slot", { name: "fallback", children: /* @__PURE__ */ i(U, {}) }) })
      ] }),
      /* @__PURE__ */ i("figcaption", { part: "caption", hidden: !L, children: /* @__PURE__ */ i("slot", { name: "caption", onslotchange: z, children: a.caption }) })
    ] }) });
  },
  {
    props: {
      src: String,
      srcset: String,
      sizes: String,
      alt: String,
      ratio: String,
      caption: String,
      focalPoint: String,
      fit: { type: v("cover", "contain", "fill", "none", "scale-down"), reflect: !0 },
      radius: { type: v("none", "sm", "md", "lg", "xl", "full"), reflect: !0 },
      isEager: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      load: h({ bubbles: !0, composed: !0 }),
      error: h({ bubbles: !0, composed: !0 })
    },
    styles: [O, $, A]
  }
);
W("z-image", D);
export {
  D as ZImage
};
