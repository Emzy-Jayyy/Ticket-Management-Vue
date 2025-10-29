<template>
  <div class="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center py-12 px-4">
    <DecorativeCircle size="350px" top="-50px" left="-50px" :opacity="0.1" />
    <DecorativeCircle size="250px" bottom="-50px" right="-50px" :opacity="0.12" />

    <div class="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 relative z-10">
      <div class="text-center mb-8">
        <Ticket class="text-indigo-600 mx-auto mb-4" :size="48" />
        <h2 class="text-3xl font-bold text-gray-900">
          {{ isLogin ? 'Welcome Back' : 'Create Account' }}
        </h2>
        <p class="text-gray-600 mt-2">
          {{ isLogin ? 'Login to manage your tickets' : 'Sign up to get started' }}
        </p>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-6">
        <div v-if="!isLogin">
          <label class="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
          <input 
            v-model="formData.name"
            type="text"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            placeholder="John Doe"
          />
          <p v-if="errors.name" class="text-red-500 text-sm mt-1">{{ errors.name }}</p>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <input 
            v-model="formData.email"
            type="email"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            placeholder="you@example.com"
          />
          <p v-if="errors.email" class="text-red-500 text-sm mt-1">{{ errors.email }}</p>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Password</label>
          <input 
            v-model="formData.password"
            type="password"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            placeholder="••••••••"
          />
          <p v-if="errors.password" class="text-red-500 text-sm mt-1">{{ errors.password }}</p>
        </div>

        <button 
          type="submit"
          class="w-full py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition"
        >
          {{ isLogin ? 'Login' : 'Sign Up' }}
        </button>
      </form>

      <div class="mt-6 text-center">
        <router-link 
          :to="isLogin ? '/signup' : '/login'"
          class="text-indigo-600 hover:underline"
        >
          {{ isLogin ? "Don't have an account? Sign up" : 'Already have an account? Login' }}
        </router-link>
      </div>

      <div class="mt-4 text-center">
        <router-link to="/" class="text-gray-600 hover:underline text-sm">
          Back to Home
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import DecorativeCircle from '../components/DecorativeCircle.vue'
import { Ticket } from 'lucide-vue-next'
import { saveSession } from '../utils/storage'
import { useToast } from '../composables/useToast'

const props = defineProps({
  isLogin: Boolean
})

const emit = defineEmits(['login-success'])

const router = useRouter()
const route = useRoute()
const { showToast } = useToast()

const formData = ref({
  email: '',
  password: '',
  name: ''
})

const errors = ref({})

const validate = () => {
  const newErrors = {}
  if (!formData.value.email) newErrors.email = 'Email is required'
  else if (!/\S+@\S+\.\S+/.test(formData.value.email)) newErrors.email = 'Invalid email format'
  if (!formData.value.password) newErrors.password = 'Password is required'
  else if (formData.value.password.length < 6) newErrors.password = 'Password must be at least 6 characters'
  if (!props.isLogin && !formData.value.name) newErrors.name = 'Name is required'
  return newErrors
}

const handleSubmit = () => {
  const validationErrors = validate()
  if (Object.keys(validationErrors).length > 0) {
    errors.value = validationErrors
    showToast('Please fix the errors in the form', 'error')
    return
  }

  const userData = {
    email: formData.value.email,
    name: formData.value.name || formData.value.email.split('@')[0]
  }
  
  saveSession(userData)
  emit('login-success', userData)
  showToast(
    props.isLogin ? 'Login successful!' : 'Account created successfully!',
    'success'
  )
  
  const redirect = route.query.redirect || '/dashboard'
  router.push(redirect)
}
</script>