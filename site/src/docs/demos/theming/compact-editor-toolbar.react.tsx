import '@tasteee/zest'
import { useState } from 'react'

export const Example = () => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [grid, setGrid] = useState('1/16')
  const togglePlayback = () => setIsPlaying(!isPlaying)
  const handleGridSelect = (event: CustomEvent<{ value: string }>) => setGrid(event.detail.value)

  return (
    <z-toolbar data-density="compact" aria-label="MIDI editor toolbar" overflow="wrap">
      <z-button size="xs" tone="secondary" isIcon aria-label={isPlaying ? 'Pause' : 'Play'} onClick={togglePlayback}>
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="currentColor">
          <path d={isPlaying ? 'M4 3h3v10H4zM9 3h3v10H9z' : 'M5 3v10l8-5z'} />
        </svg>
      </z-button>
      <z-toggle-button size="xs" kind="ghost">Loop</z-toggle-button>
      <z-number-input size="xs" value={120} min={20} max={300} isBorderless aria-label="Tempo">
        <span slot="end">BPM</span>
      </z-number-input>
      <z-separator is-vertical></z-separator>
      <z-menu onselect={handleGridSelect}>
        <z-button slot="trigger" size="xs" kind="outline">
          <svg slot="start" aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
            <path d="M2.5 2.5h11v11h-11zM8 2.5v11m-5.5-5.5h11" />
          </svg>
          <span>Grid {grid}</span>
          <svg slot="end" aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.5 6.5 8 10l3.5-3.5" />
          </svg>
        </z-button>
        <z-menu-item type="radio" value="1/8" isChecked={grid === '1/8'}>1/8</z-menu-item>
        <z-menu-item type="radio" value="1/16" isChecked={grid === '1/16'}>1/16</z-menu-item>
        <z-menu-item type="radio" value="1/32" isChecked={grid === '1/32'}>1/32</z-menu-item>
      </z-menu>
      <z-popover placement="bottom-end" aria-label="Output settings">
        <z-button slot="trigger" size="xs" kind="outline" label="Output">
          <svg slot="end" aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.5 6.5 8 10l3.5-3.5" />
          </svg>
        </z-button>
        <z-column gap="2">
          <z-switch>Metronome</z-switch>
          <z-switch>Monitor input</z-switch>
        </z-column>
      </z-popover>
    </z-toolbar>
  )
}
