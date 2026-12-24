<script setup lang="ts">
import '@tasteee/zest'

const SESSION = `$ pnpm add @tasteee/zest
Packages: +1
Progress: resolved 1, reused 0, downloaded 1, added 1
$ pnpm typecheck
tsc --noEmit -p tsconfig.json
$ pnpm build
vite v6.0.0 building for production...
transforming modules...
rendering chunks...
computing gzip size...
dist/zest.js   142.8 kB
dist/ink.css    18.4 kB
Built in 2.4s
$ pnpm test
Test Files  12 passed (12)
Tests  94 passed (94)
Duration  1.8s`
</script>

<template>
  <z-terminal width="min(100%, 36rem)" height="12rem" shell="zsh" cwd="~/my-app" does-animate does-loop :code="SESSION"></z-terminal>
</template>
