import '@tasteee/zest'

const RELEASE_NOTES = `# Release notes

The editor now supports **tables** in release notes.

- Lists
- Tables
- ~~Strikethrough~~

| Element | Kind |
| --- | --- |
| z-button | Control |

\`\`\`ts
const count: number = 3
\`\`\``

export const Example = () => <z-markdown prop:content={RELEASE_NOTES} />
