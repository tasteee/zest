// @ts-self-types="./z-timeline.d.ts"
import { c as r, a as l, j as e, d as n } from "../chunks/define-element-Cn3i3xWi.js";
import { i as a } from "../chunks/interaction-styles-DuizKgDH.js";
import { u as m } from "../chunks/accessible-Db6mPmsR.js";
import { e as c } from "../chunks/group-context-W2CmkHqc.js";
import { o as t } from "../chunks/prop-types-CXduLMJE.js";
import { u as d } from "../chunks/locale-DQ_PhFLX.js";
import "./z-timeline-item.js";
const p = r`
	:host {
		display: flex;
		flex-direction: column;
		width: 100%;
		min-width: 0;
	}

	:host([is-hidden]) {
		display: none;
	}

	::slotted(:last-child) {
		--z-timeline-line: none;
		--z-timeline-gap: 0px;
	}

	.list {
		display: flex;
		flex-direction: column;
		width: 100%;
		min-width: 0;
	}
`, f = l(
  (i) => {
    const s = d(), o = m();
    return c({
      size: i.size,
      tone: i.tone
    }), /* @__PURE__ */ e("host", { shadowDom: !0, children: /* @__PURE__ */ e("div", { class: "list", part: "base", role: "list", "aria-label": o || s("timeline"), children: /* @__PURE__ */ e("slot", {}) }) });
  },
  {
    props: {
      size: { type: t("sm", "md"), reflect: !0 },
      tone: { type: t("primary", "secondary", "tertiary", "success", "warning", "danger"), reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: [p, a]
  }
);
n("z-timeline", f);
export {
  f as ZTimeline
};
