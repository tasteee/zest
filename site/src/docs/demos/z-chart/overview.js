const chart = document.querySelector('#demo-chart')
chart.labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
chart.series = [
  { name: 'Recurring', data: [4200, 4900, 5600, 6100, 7400, 8200] },
  { name: 'Expansion', data: [1200, 1600, 1950, 2300, 2800, 3400] }
]
chart.formatValue = (v) => `$${(v / 1000).toFixed(1)}k`
