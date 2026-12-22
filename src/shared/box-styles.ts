import { css } from 'atomico'

/*
 * Shared box-model stylesheet consumed by z-box, z-row, z-column, and z-grid
 * (Rule 30). Only spacing and sizing live here; each primitive supplies its own
 * display mode (`block`, `flex`, or `grid`).
 */
export const boxModelStyles = (prefix: string) => css`
	:host {
		margin-top: var(${prefix}-margin-top, 0);
		margin-inline-end: var(${prefix}-margin-right, 0);
		margin-bottom: var(${prefix}-margin-bottom, 0);
		margin-inline-start: var(${prefix}-margin-left, 0);
		padding-top: var(${prefix}-pad-top, 0);
		padding-inline-end: var(${prefix}-pad-right, 0);
		padding-bottom: var(${prefix}-pad-bottom, 0);
		padding-inline-start: var(${prefix}-pad-left, 0);
		width: var(${prefix}-width);
		min-width: var(${prefix}-min-width, 0);
		max-width: var(${prefix}-max-width);
		height: var(${prefix}-height);
		min-height: var(${prefix}-min-height);
		max-height: var(${prefix}-max-height);
	}

	:host([does-wrap-text]) {
		white-space: normal;
	}

	:host([is-full-width]) {
		width: 100%;
	}

	:host([is-full-height]) {
		height: 100%;
	}

	:host([is-hidden]) {
		display: none !important;
	}
`
