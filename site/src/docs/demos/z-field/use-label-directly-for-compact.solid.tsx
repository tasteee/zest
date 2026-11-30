import '@tasteee/zest'

const FRAMEWORKS = [
  { value: 'react', label: 'React' },
  { value: 'solid', label: 'Solid' },
  { value: 'svelte', label: 'Svelte' }
]

export const Example = () => <z-combobox aria-label="Filter framework" placeholder="Filter" prop:options={FRAMEWORKS} />
