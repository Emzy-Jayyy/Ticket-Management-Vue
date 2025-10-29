<template>
  <div 
    :class="[
      'fixed top-4 right-4 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in',
      bgClass
    ]"
  >
    {{ message }}
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'

const props = defineProps({
  message: String,
  type: {
    type: String,
    default: 'success'
  }
})

const emit = defineEmits(['close'])

const bgClass = computed(() => {
  switch (props.type) {
    case 'success': return 'bg-green-500'
    case 'error': return 'bg-red-500'
    default: return 'bg-blue-500'
  }
})

onMounted(() => {
  setTimeout(() => emit('close'), 3000)
})
</script>