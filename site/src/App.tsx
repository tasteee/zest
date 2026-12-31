import { Redirect, Route, Router, Switch } from 'wouter'
import { Docs } from '@app/docs/Docs'
import { Home } from '@app/site/Home'
import { Roll } from '@app/site/Roll'
import { ThemeStudioPage } from '@app/studio/ThemeStudioPage'
import { BlocksHubPage } from '@app/blocks/BlocksHubPage'
import { BlocksCategoryPage } from '@app/blocks/BlocksCategoryPage'
import { BlockPreviewPage } from '@app/blocks/BlockPreviewPage'

// Vite's BASE_URL is "/" by default and "/<repo>/" on GitHub Pages. wouter
// wants the base without its trailing slash.
const ROUTER_BASE = import.meta.env.BASE_URL.replace(/\/$/, '')

const DocsHome = () => <Redirect to="/docs" replace />

export const App = () => (
	<Router base={ROUTER_BASE}>
		<Switch>
			<Route path="/" component={Home} />
			{/* Full-screen standalone Theme Studio (skips docs chrome & sidebar) */}
			<Route path="/studio" component={ThemeStudioPage} />
			<Route path="/docs/guide/theme-studio" component={ThemeStudioPage} />
			{/* Full-width standalone Blocks Gallery */}
			<Route path="/blocks" component={BlocksHubPage} />
			<Route path="/blocks/preview/:id" component={BlockPreviewPage} />
			<Route path="/blocks/:domain/:category" component={BlocksCategoryPage} />
			<Route path="/blocks/:domain" component={BlocksHubPage} />
			{/* before the docs nest: the player skips the docs chrome */}
			<Route path="/docs/x" component={Roll} />
			<Route path="/docs" nest>
				<Docs />
			</Route>
			<Route path="/docs/:rest*" component={DocsHome} />
			<Route component={DocsHome} />
		</Switch>
	</Router>
)
