const list = document.querySelector('#demo-virtual-list')
const rows = Array.from({ length: 10000 }, (_, i) => ({
  id: i + 1,
  name: `Event #${String(i + 1).padStart(5, '0')}`,
  status: i % 5 === 0 ? 'Warning' : 'OK'
}))

list.items = rows
list.keyFn = (item) => item.id
list.renderItem = (item) => {
  const row = document.createElement('div')
  row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;height:100%;padding:0 12px;border-radius:var(--radius-sm);background:var(--surface-subtle);font-size:var(--font-size-sm);'
  row.innerHTML = `<span>${item.name}</span><span style="color:var(--text-secondary);font-size:var(--font-size-xs);">${item.status}</span>`
  return row
}
