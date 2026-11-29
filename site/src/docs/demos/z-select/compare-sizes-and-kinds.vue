<script setup lang="ts">
import '@tasteee/zest'

const FORMATS = [
  { value: 'wav', label: 'WAV' },
  { value: 'aiff', label: 'AIFF' },
  { value: 'flac', label: 'FLAC' }
]
</script>

<template>
  <z-column gap="5">
    <z-row gap="3" does-wrap>
      <z-field label="Extra small" style="width: min(8rem, 100%)">
        <z-select size="xs" value="wav" :options="FORMATS"></z-select>
      </z-field>
      <z-field label="Small" style="width: min(8rem, 100%)">
        <z-select size="sm" value="wav" :options="FORMATS"></z-select>
      </z-field>
      <z-field label="Medium" style="width: min(8rem, 100%)">
        <z-select size="md" value="wav" :options="FORMATS"></z-select>
      </z-field>
      <z-field label="Large" style="width: min(8rem, 100%)">
        <z-select size="lg" value="wav" :options="FORMATS"></z-select>
      </z-field>
    </z-row>
    <z-row gap="3" does-wrap>
      <z-field label="Outline" style="width: min(8rem, 100%)">
        <z-select kind="outline" value="wav" :options="FORMATS"></z-select>
      </z-field>
      <z-field label="Soft" style="width: min(8rem, 100%)">
        <z-select kind="soft" value="wav" :options="FORMATS"></z-select>
      </z-field>
      <z-field label="Ghost" style="width: min(8rem, 100%)">
        <z-select kind="ghost" value="wav" :options="FORMATS"></z-select>
      </z-field>
    </z-row>
  </z-column>
</template>
