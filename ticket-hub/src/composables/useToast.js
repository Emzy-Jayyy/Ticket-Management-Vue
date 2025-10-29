import { ref } from 'vue'

const toast = ref(null)

export function useToast() {
  const showToast = (message, type = 'success') => {
    toast.value = { message, type }
  }

  const closeToast = () => {
    toast.value = null
  }

  return {
    toast,
    showToast,
    closeToast
  }
}