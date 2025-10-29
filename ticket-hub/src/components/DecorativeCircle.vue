<template>
  <div 
    class="absolute rounded-full pointer-events-none"
    :style="circleStyle"
  />
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  size: String,
  top: String,
  left: String,
  right: String,
  bottom: String,
  opacity: {
    type: Number,
    default: 0.1
  },
  color: {
    type: String,
    default: '#6366f1'
  }
})

const circleStyle = computed(() => {
  const hexAlpha = Math.round(props.opacity * 255).toString(16).padStart(2, '0')
  return {
    width: props.size,
    height: props.size,
    top: props.top,
    left: props.left,
    right: props.right,
    bottom: props.bottom,
    background: `radial-gradient(circle, ${props.color}${hexAlpha} 0%, transparent 70%)`,
    border: `2px solid ${props.color}33`
  }
})
</script>