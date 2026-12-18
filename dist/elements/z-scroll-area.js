import { c, a as d, j as a, d as b } from "../chunks/define-element-Cn3i3xWi.js";
import { b as w, p as u, r as p, a as m, d as v } from "../chunks/layout-schema-BbqZvdsh.js";
import { t as g } from "../chunks/scrollbar-styles-BNo6_BrM.js";
import { o as l } from "../chunks/prop-types-CXduLMJE.js";
const f = c`
	:host {
		display: block;
		min-height: 0;
		/* A scroll container must not widen the grid or flex parent that holds it. */
		min-width: 0;
	}

	:host([is-hidden]) {
		display: none;
	}

	.viewport {
		box-sizing: border-box;
		/* Without a max-height the viewport grows with its content and never
		   scrolls inside a height-constrained parent (a flex or grid item).
		   100% resolves against the host: it caps a constrained host, and is
		   ignored (treated as none) when the host's height is auto. */
		height: var(--z-scroll-area-height, auto);
		max-height: var(--z-scroll-area-max-height, 100%);
		max-width: var(--z-scroll-area-max-width, none);
		padding-top: var(--z-scroll-area-pad-top, 0);
		padding-bottom: var(--z-scroll-area-pad-bottom, 0);
		padding-inline-start: var(--z-scroll-area-pad-left, 0);
		padding-inline-end: var(--z-scroll-area-pad-right, 0);
		overflow-x: hidden;
		overflow-y: auto;
	}

	/* Firefox only (no ::-webkit-scrollbar). Chromium must not get scrollbar-width
	   or it falls back to the OS bar with its stepper arrows; it uses the custom
	   ::-webkit-scrollbar rules below instead. */
	@supports not selector(::-webkit-scrollbar) {
		.viewport {
			scrollbar-width: thin;
			scrollbar-color: var(--z-scroll-area-thumb-color, var(--border-default)) transparent;
		}
	}

	:host([direction='horizontal']) .viewport {
		overflow-x: auto;
		overflow-y: hidden;
	}
	:host([direction='both']) .viewport {
		overflow: auto;
	}

	:host([scrollbar='auto']) .viewport {
		scrollbar-width: auto;
	}
	:host([scrollbar='hidden']) .viewport {
		scrollbar-width: none;
	}
	:host([scrollbar='hidden']) .viewport::-webkit-scrollbar {
		display: none;
	}

	:host([overscroll='auto']) .viewport {
		overscroll-behavior: auto;
	}
	:host([overscroll='contain']) .viewport {
		overscroll-behavior: contain;
	}
	:host([overscroll='none']) .viewport {
		overscroll-behavior: none;
	}

	/* WebKit / Chromium */
	.viewport::-webkit-scrollbar {
		width: 8px;
		height: 8px;
	}
	.viewport::-webkit-scrollbar-track {
		background: transparent;
	}
	.viewport::-webkit-scrollbar-thumb {
		background: var(--z-scroll-area-thumb-color, var(--border-default));
		border-radius: var(--radius-full);
	}
	.viewport::-webkit-scrollbar-thumb:hover {
		background: var(--z-scroll-area-thumb-hover-color, var(--border-strong));
	}
	.viewport::-webkit-scrollbar-button {
		display: none;
		width: 0;
		height: 0;
	}
	.viewport::-webkit-scrollbar-corner {
		background: transparent;
	}
`, x = (t) => {
  const e = { ...v(t, "--z-scroll-area") };
  return t.height && (e["--z-scroll-area-height"] = t.height), t.maxHeight && (e["--z-scroll-area-max-height"] = t.maxHeight), t.maxWidth && (e["--z-scroll-area-max-width"] = t.maxWidth), e;
}, y = (t) => {
  if (!t.cancelable || t.defaultPrevented || t.ctrlKey || t.metaKey || t.shiftKey || t.altKey) return;
  const e = t.deltaMode;
  if (t.deltaX || !t.deltaY) return;
  const r = t.currentTarget;
  if (r.scrollWidth <= r.clientWidth) return;
  for (const o of t.composedPath()) {
    if (o === r) break;
    if (!(!(o instanceof HTMLElement) || o.scrollHeight <= o.clientHeight) && /^(auto|scroll)$/.test(getComputedStyle(o).overflowY))
      return;
  }
  const i = getComputedStyle(r), s = e === WheelEvent.DOM_DELTA_PAGE ? r.clientWidth : e === WheelEvent.DOM_DELTA_LINE ? parseFloat(i.lineHeight) || 16 : 1, n = r.scrollLeft, h = t.deltaY * s * (i.direction === "rtl" ? -1 : 1);
  r.scrollBy({ left: h, behavior: "instant" }), r.scrollLeft !== n && t.preventDefault();
}, z = d(
  (t) => /* @__PURE__ */ a("host", { shadowDom: !0, style: x(t), children: /* @__PURE__ */ a(
    "div",
    {
      class: "viewport",
      part: "base viewport",
      tabindex: "0",
      onwheel: t.direction === "horizontal" && t.isWheelHorizontal ? y : void 0,
      children: /* @__PURE__ */ a("slot", {})
    }
  ) }),
  {
    props: {
      direction: { type: l("vertical", "horizontal", "both"), reflect: !0 },
      isWheelHorizontal: { type: Boolean, reflect: !0 },
      maxHeight: String,
      height: String,
      isHidden: { type: Boolean, reflect: !0 },
      maxWidth: String,
      overscroll: { type: l("auto", "contain", "none"), reflect: !0 },
      scrollbar: { type: l("auto", "thin", "hidden"), reflect: !0 },
      ...u
    },
    styles: [
      w,
      p([...m("--z-scroll-area"), "--z-scroll-area-max-height", "--z-scroll-area-max-width", "--z-scroll-area-height"]),
      g,
      f
    ]
  }
);
b("z-scroll-area", z);
export {
  z as ZScrollArea
};
