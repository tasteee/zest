const FORMATS = [
  { value: 'wav', label: 'WAV' },
  { value: 'aiff', label: 'AIFF' },
  { value: 'flac', label: 'FLAC' }
]

for (const select of document.querySelectorAll('z-select')) {
  select.options = FORMATS
}
