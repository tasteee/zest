import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZTerminalDoc = () => (
	<ComponentDoc
		tag="z-terminal"
		category="Specialized"
		description="Present a command and its output as a transcript. Use z-code-block for source files."
	>
		<DocExample
			demo="z-terminal/overview"
			title="Separate commands from output"
			description="Lines starting with the prompt are commands. Copying a command omits the prompt."
		/>
		<DocExample
			demo="z-terminal/copy"
			title="Choose which lines to copy"
			description="Set copy-lines to control which lines offer a copy button."
		/>
		<DocExample
			demo="z-terminal/animate"
			title="Replay a session"
			description="Enable does-animate to type commands. Use play(), pause() and restart() to control playback."
		/>
		<DocExample
			demo="z-terminal/timing"
			title="Time individual lines"
			description="Set delay, typeSpeed and fade on a line to control when it appears."
		/>
		<DocExample
			demo="z-terminal/height"
			title="Pin the height and auto-scroll"
			description="Set height to keep the terminal a fixed box so animated output scrolls to follow the newest line."
		/>
	</ComponentDoc>
)
