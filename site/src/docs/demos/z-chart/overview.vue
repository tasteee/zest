<script setup lang="ts">
import '@tasteee/zest'

const LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
const SERIES = [
  { name: 'Recurring', data: [4200, 4900, 5600, 6100, 7400, 8200] },
  { name: 'Expansion', data: [1200, 1600, 1950, 2300, 2800, 3400] }
]
const formatValue = (value: number) => `$${(value / 1000).toFixed(1)}k`
</script>

<template>
  <z-chart
    type="area"
    curve="smooth"
    does-show-grid
    does-show-y-axis
    does-show-legend
    :labels.prop="LABELS"
    :series.prop="SERIES"
    :formatValue.prop="formatValue"
    aria-label="Monthly revenue and expansion"
  ></z-chart>
</template>
