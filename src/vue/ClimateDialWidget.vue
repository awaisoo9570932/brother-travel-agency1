<script setup>
import { computed } from 'vue'
import { ArrowUpRight, Snowflake, CloudSun, Flame } from 'lucide-vue-next'
import { CLIMATE_PRESETS } from '../data/agencyData.js'

const props = defineProps({
  activePreset: {
    type: String,
    default: 'cold'
  }
})

const emit = defineEmits(['select-preset', 'open-planner'])

const current = computed(() => CLIMATE_PRESETS[props.activePreset] || CLIMATE_PRESETS.cold)

const dotAngle = computed(() => {
  if (props.activePreset === 'cold') return -125
  if (props.activePreset === 'mild') return -20
  return 45
})

const dotStyle = computed(() => {
  const rad = (dotAngle.value * Math.PI) / 180
  const radius = 58
  const x = Math.cos(rad) * radius
  const y = Math.sin(rad) * radius
  return {
    transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`
  }
})

const modes = [
  { id: 'cold', label: 'Cold', icon: Snowflake },
  { id: 'mild', label: 'Mild', icon: CloudSun },
  { id: 'hot', label: 'Hot', icon: Flame }
]

function cyclePreset() {
  const order = ['cold', 'mild', 'hot']
  const next = order[(order.indexOf(props.activePreset) + 1) % order.length]
  emit('select-preset', next)
}
</script>

<template>
  <div class="climate-card">
    <div class="climate-card__header">
      <div>
        <span class="climate-card__title">SEE TEMPERATURE</span>
        <span class="climate-card__place">{{ current.destination }}</span>
      </div>
      <button
        type="button"
        class="climate-card__expand"
        title="Open Custom Trip Planner"
        aria-label="Open Custom Trip Planner"
        @click="$emit('open-planner', current)"
      >
        <ArrowUpRight :size="15" />
      </button>
    </div>

    <div class="climate-dial-wrap">
      <button
        type="button"
        class="climate-dial"
        :title="`Click to cycle climate (${current.destination})`"
        @click="cyclePreset"
      >
        <span class="climate-dial__track" aria-hidden="true"></span>
        <span class="climate-dial__dot" :style="dotStyle" aria-hidden="true"></span>
        <span class="climate-dial__core">
          <strong class="climate-dial__temp">{{ current.temp }}°C</strong>
          <small class="climate-dial__tag">{{ current.statusTag }}</small>
        </span>
      </button>
    </div>

    <div class="climate-card__modes" role="tablist" aria-label="Destination climate filter">
      <button
        v-for="mode in modes"
        :key="mode.id"
        type="button"
        role="tab"
        :aria-selected="activePreset === mode.id"
        class="climate-pill"
        :class="{ 'is-active': activePreset === mode.id }"
        @click="$emit('select-preset', mode.id)"
      >
        <component :is="mode.icon" :size="13" />
        <span>{{ mode.label }}</span>
      </button>
    </div>
  </div>
</template>
