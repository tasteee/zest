import '@tasteee/zest'

const PRICE_RANGE = [200, 750]
const HANDLES = [{ label: 'Minimum price' }, { label: 'Maximum price', tone: 'tertiary' }]

export const Example = () => (
  <z-field label="Price" style="width: min(24rem, 100%)">
    <z-range
      prop:value={PRICE_RANGE}
      prop:handles={HANDLES}
      min="0"
      max="1000"
      does-show-value=""
      value-prefix="$"
    />
  </z-field>
)
