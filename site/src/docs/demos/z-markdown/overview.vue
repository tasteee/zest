<script setup lang="ts">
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
</script>

<template>
  <z-markdown :content="RELEASE_NOTES"></z-markdown>
</template>
