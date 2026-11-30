import '@tasteee/zest'
import type { TerminalLineT } from '@tasteee/zest'

const LINES: TerminalLineT[] = [
  { text: 'pnpm install', type: 'command' },
  { text: 'Resolving packages…', type: 'output', delay: 200 },
  { text: 'Done in 4.8s', type: 'output', delay: 1400 },
  { text: 'pnpm test', type: 'command', typeSpeed: 25, delay: 600 },
  { text: 'All tests passed', type: 'output', delay: 900 }
]

export const Example = () => <z-terminal width="min(100%, 36rem)" maxHeight="16rem" shell="zsh" lines={LINES} doesAnimate />
