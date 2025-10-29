<template>
  <div class="relative">
    <NavBar 
      :isAuthenticated="isAuthenticated"
      :user="user"
      @logout="handleLogout"
    />
    
    <router-view 
      :user="user"
      :tickets="tickets"
      @login-success="handleLoginSuccess"
      @save-tickets="handleSaveTickets"
    />

    <Toast 
      v-if="toast"
      :message="toast.message"
      :type="toast.type"
      @close="closeToast"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import NavBar from './components/NavBar.vue'
import Toast from './components/Toast.vue'
import { loadSession, clearSession, loadTickets, saveTickets as persistTickets } from './utils/storage'
import { useToast } from './composables/useToast'

const { toast, showToast, closeToast } = useToast()

const isAuthenticated = ref(false)
const user = ref(null)
const tickets = ref([])

onMounted(() => {
  const session = loadSession()
  const loadedTickets = loadTickets()
  
  if (session) {
    user.value = session
    isAuthenticated.value = true
  }
  
  if (loadedTickets) {
    tickets.value = loadedTickets
  }
})

const handleLoginSuccess = (userData) => {
  user.value = userData
  isAuthenticated.value = true
}

const handleLogout = () => {
  clearSession()
  isAuthenticated.value = false
  user.value = null
  showToast('Logged out successfully', 'success')
}

const handleSaveTickets = (newTickets) => {
  tickets.value = newTickets
  persistTickets(newTickets)
}
</script>

<style>
@keyframes fade-in {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fade-in 0.3s ease-out;
}
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>