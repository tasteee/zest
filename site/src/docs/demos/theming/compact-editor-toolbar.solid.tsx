import '@tasteee/zest'
import { createSignal } from 'solid-js'

export const Example = () => {
  const [isPlaying, setIsPlaying] = createSignal(false)
  const [grid, setGrid] = createSignal('1/16')
  const togglePlayback = () => setIsPlaying(!isPlaying())
  const handleGridSelect = (event: CustomEvent<{ value: string }>) => setGrid(event.detail.value)

  return (
    <z-toolbar data-density="compact" aria-label="MIDI editor toolbar" overflow="wrap">
      <z-button size="xs" tone="secondary" is-icon="" aria-label={isPlaying() ? 'Pause' : 'Play'} onClick={togglePlayback}>
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="currentColor">
          <path d={isPlaying() ? 'M4 3h3v10H4zM9 3h3v10H9z' : 'M5 3v10l8-5z'} />
        </svg>
      </z-button>
      <z-toggle-button size="xs" kind="ghost">Loop</z-toggle-button>
      <z-number-input size="xs" value="120" min="20" max="300" is-borderless="" aria-label="Tempo">
        <span slot="suffix">BPM</span>
      </z-number-input>
      <z-separator is-vertical></z-separator>
      <z-menu onSelect={handleGridSelect} placement="bottom-start">
        <z-button slot="trigger" size="xs" kind="chip">
          <svg slot="leading-icon" aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round">
            <path d="M2.5 2.5h11v11h-11zM8 2.5v11m-5.5-5.5h11" />
          </svg>
          <span>Grid {grid()}</span>
        </z-button>
        <z-menu-item type="radio" value="1/8" prop:isChecked={grid() === '1/8'}>1/8</z-menu-item>
        <z-menu-item type="radio" value="1/16" prop:isChecked={grid() === '1/16'}>1/16</z-menu-item>
        <z-menu-item type="radio" value="1/32" prop:isChecked={grid() === '1/32'}>1/32</z-menu-item>
      </z-menu>
      <z-popover placement="bottom-end" label="Output settings">
        <z-button slot="trigger" size="xs" kind="chip" label="Output"></z-button>
        <z-column gap="2">
          <z-switch>Metronome</z-switch>
          <z-switch>Monitor input</z-switch>
        </z-column>
      </z-popover>
    </z-toolbar>
  )
}
