import '@tasteee/zest'

const FORMATS = [
  { value: 'wav', label: 'WAV' },
  { value: 'aiff', label: 'AIFF' },
  { value: 'flac', label: 'FLAC' }
]

export const Example = () => (
  <z-column gap="5">
    <z-row gap="3" does-wrap="">
      <z-field label="Extra small" style="width: min(8rem, 100%)">
        <z-select size="xs" value="wav" prop:options={FORMATS} />
      </z-field>
      <z-field label="Small" style="width: min(8rem, 100%)">
        <z-select size="sm" value="wav" prop:options={FORMATS} />
      </z-field>
      <z-field label="Medium" style="width: min(8rem, 100%)">
        <z-select size="md" value="wav" prop:options={FORMATS} />
      </z-field>
      <z-field label="Large" style="width: min(8rem, 100%)">
        <z-select size="lg" value="wav" prop:options={FORMATS} />
      </z-field>
    </z-row>
    <z-row gap="3" does-wrap="">
      <z-field label="Outline" style="width: min(8rem, 100%)">
        <z-select kind="outline" value="wav" prop:options={FORMATS} />
      </z-field>
      <z-field label="Soft" style="width: min(8rem, 100%)">
        <z-select kind="soft" value="wav" prop:options={FORMATS} />
      </z-field>
      <z-field label="Ghost" style="width: min(8rem, 100%)">
        <z-select kind="ghost" value="wav" prop:options={FORMATS} />
      </z-field>
    </z-row>
  </z-column>
)
