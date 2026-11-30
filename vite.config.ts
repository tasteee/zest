import { defineConfig } from 'vite'
import { resolve } from 'node:path'
import { copyFileSync } from 'node:fs'
import { buildThemes } from './scripts/build-themes.mjs'
import { getPublicElementEntries } from './scripts/public-element-entries.mjs'

const elementEntries = Object.fromEntries(
	getPublicElementEntries().map(({ tag, entryFile }) => [`elements/${tag}`, entryFile])
)

// Builds both package entry styles from the same public element inventory.
//
//   dist/zest.js: every z custom element, with atomico + highlight.js +
//                    lowlight bundled in. Importing it self-registers all
//                    public elements.
//   dist/elements/, one entry per element. Importing z-button.js registers
//                    z-button and no other custom element.
//   dist/ink.css  , the document-level design tokens (custom properties +
//                    fonts) extracted from src/ink.css. Consumers import this
//                    separately: `import '@tasteee/zest/ink.css'`.
const copyStylesheets = () => {
	const stylesheetNames = ['fonts.css', 'tokens.css', 'document.css', 'tailwind.css', 'ssr.css']

	return {
		name: 'copy-stylesheets',
		writeBundle: () => {
			for (const stylesheetName of stylesheetNames) {
				const sourcePath = resolve(__dirname, 'src', stylesheetName)
				const outputPath = resolve(__dirname, 'dist', stylesheetName)
				copyFileSync(sourcePath, outputPath)
			}
		}
	}
}

const isWatchBuild = process.argv.includes('--watch')

export default defineConfig({
	plugins: [copyStylesheets(), buildThemes()],
	// Set explicitly so the build never depends on finding tsconfig.json. Installed from git, pnpm
	// can build without it, and esbuild then falls back to React.createElement, which crashes.
	esbuild: { jsx: 'automatic', jsxImportSource: 'atomico' },
	build: {
		emptyOutDir: !isWatchBuild,
		lib: {
			entry: {
				zest: resolve(__dirname, 'src/index.ts'),
				languages: resolve(__dirname, 'src/languages.ts'),
				ssr: resolve(__dirname, 'src/ssr.ts'),
				...elementEntries
			},
			name: 'Zest',
			formats: ['es']
		},
		rollupOptions: {
			output: {
				entryFileNames: '[name].js',
				chunkFileNames: 'chunks/[name]-[hash].js',
				assetFileNames: 'ink.[ext]'
			}
		}
	}
})
