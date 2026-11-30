import '@tasteee/zest'
import type { RangeValueT } from '@tasteee/zest'

const PRICE_RANGE: RangeValueT = [200, 750]
const HANDLES = [{ label: 'Minimum price' }, { label: 'Maximum price', tone: 'tertiary' }]

export const Example = () => (
  <z-field label="Price" style={{ width: 'min(24rem, 100%)' }}>
    <z-range
      value={PRICE_RANGE}
      handles={HANDLES}
      min={0}
      max={1000}
      doesShowValue
      valuePrefix="$"
    />
  </z-field>
)
