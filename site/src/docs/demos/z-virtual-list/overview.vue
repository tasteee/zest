<script setup lang="ts">
import '@tasteee/zest'

const ROWS = Array.from({ length: 10000 }, (_, i) => ({
  id: i + 1,
  name: `Event #${String(i + 1).padStart(5, '0')}`,
  status: i % 5 === 0 ? 'Warning' : 'OK'
}))

type Row = (typeof ROWS)[number]

const keyFn = (item: Row) => item.id

const renderItem = (item: Row) => {
  const row = document.createElement('div')
  row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;height:100%;padding:0 12px;border-radius:var(--radius-sm);background:var(--surface-subtle);font-size:var(--font-size-sm);'

  const name = document.createElement('span')
  name.textContent = item.name

  const status = document.createElement('span')
  status.style.cssText = 'color:var(--text-secondary);font-size:var(--font-size-xs);'
  status.textContent = item.status

  row.append(name, status)
  return row
}
</script>

<template>
  <z-virtual-list
    role="region"
    aria-label="Event list"
    tabindex="0"
    item-height="44"
    gap="4"
    overscan="4"
    :items.prop="ROWS"
    :keyFn.prop="keyFn"
    :renderItem.prop="renderItem"
    style="height: 240px; border: 1px solid var(--border-default); border-radius: var(--radius-md); padding: 4px;"
  >
    <z-empty-state slot="empty" heading="No items"></z-empty-state>
  </z-virtual-list>
</template>
