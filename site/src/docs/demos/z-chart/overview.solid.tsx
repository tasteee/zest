import '@tasteee/zest'

const LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
const SERIES = [
  { name: 'Recurring', data: [4200, 4900, 5600, 6100, 7400, 8200] },
  { name: 'Expansion', data: [1200, 1600, 1950, 2300, 2800, 3400] }
]
const formatValue = (value: number) => `$${(value / 1000).toFixed(1)}k`

export const Example = () => (
  <z-chart
    type="area"
    curve="smooth"
    does-show-grid=""
    does-show-y-axis=""
    does-show-legend=""
    prop:labels={LABELS}
    prop:series={SERIES}
    prop:formatValue={formatValue}
    aria-label="Monthly revenue and expansion"
  />
)
