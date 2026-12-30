import { existsSync } from 'node:fs'
import { defineConfig } from 'vitest/config'
import { playwright } from '@vitest/browser-playwright'

// Two projects share one config:
//
//   unit     — happy-dom. Fast registration, mount and event-contract checks.
//              happy-dom has no ElementInternals, so anything about forms is
//              a no-op there and belongs in the browser project.
//   browser  — a real Chromium through Playwright. Form participation,
//              constraint validation, focus and anything else that needs the
//              platform rather than a simulation.
//
// `npm test` runs both. `npm run test:unit` / `npm run test:browser` pick one.

// Which browser drives the browser project. CI runs Chromium, Firefox, and
// WebKit (`ZEST_BROWSER=chromium|firefox|webkit`). On Windows developer
// machines Chromium defaults to installed Edge so a fresh clone needs no
// 200 MB download; ZEST_BROWSER_CHANNEL=chromium|chrome|msedge overrides it.
const edgePaths = [
	'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
	'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
]
const hasEdge = process.platform === 'win32' && edgePaths.some((path) => existsSync(path))
const requestedBrowser = (process.env.ZEST_BROWSER ?? 'chromium') as 'chromium' | 'firefox' | 'webkit'
const browserChannel = process.env.ZEST_BROWSER_CHANNEL ?? (hasEdge ? 'msedge' : 'chromium')
const launchOptions =
	requestedBrowser === 'chromium'
		? { channel: browserChannel, executablePath: process.env.ZEST_BROWSER_PATH || undefined }
		: { executablePath: process.env.ZEST_BROWSER_PATH || undefined }

export default defineConfig({
	test: {
		projects: [
			{
				test: {
					name: 'unit',
					environment: 'happy-dom',
					include: ['src/_tests/**/*.test.ts'],
					exclude: ['src/_tests/browser/**']
				}
			},
			{
				// Pre-bundle Atomico up front: discovering it mid-run makes Vite
				// reload the page and drop whichever files were importing.
				optimizeDeps: { include: ['atomico', 'atomico/jsx-runtime', 'atomico/jsx-dev-runtime', 'axe-core', 'marked', 'lowlight', 'highlight.js', 'react', 'react-dom/client'] },
				test: {
					name: 'browser',
					include: ['src/_tests/browser/**/*.test.ts'],
					browser: {
						enabled: true,
						headless: true,
						provider: playwright({ launchOptions }),
						instances: [{ browser: requestedBrowser }]
					}
				}
			}
		],
		coverage: {
			provider: 'v8',
			include: ['src/components/**/*.tsx'],
			reporter: ['text', 'html'],
			// Two bars. The catalog-wide one only stops a slide; the core-set one
			// is the line behaviour tests have to hold — a change to a core
			// element that removes its tests fails here, not in review.
			thresholds: {
				statements: 50,
				branches: 40,
				functions: 40,
				lines: 50,
				'src/components/{z-button,z-button-group,z-input,z-textarea,z-number-input,z-checkbox,z-switch,z-radio,z-radio-group,z-select,z-combobox,z-field,z-dialog,z-popover,z-tooltip,z-menu,z-tabs,z-table,z-toaster,z-alert}.tsx': {
					statements: 80,
					branches: 65,
					functions: 70,
					lines: 85
				}
			}
		}
	}
})
