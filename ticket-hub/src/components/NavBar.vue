<template>
  <nav class="bg-white shadow-sm sticky top-0 z-40">
    <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <div class="flex items-center space-x-2">
          <Ticket class="text-indigo-600" :size="28" />
          <router-link to="/" class="text-xl font-bold">TicketHub</router-link>
        </div>

        <div class="hidden md:flex items-center space-x-4">
          <template v-if="!isAuthenticated">
            <router-link
              to="/login"
              class="px-4 py-2 text-gray-700 hover:text-indigo-600 transition"
            >
              Login
            </router-link>
            <router-link
              to="/signup"
              class="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              Get Started
            </router-link>
          </template>
          <template v-else>
            <span class="text-gray-700">Hi, {{ user?.name }}!</span>
            <button
                @click="$router.push('/dashboard')"
                class="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
            >
                Dashboard
            </button>
            <button
              @click="$emit('logout')"
              class="flex items-center space-x-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
            >
              <LogOut :size="18" />
              <span>Logout</span>
            </button>
          </template>
        </div>

        <button class="md:hidden" @click="mobileOpen = !mobileOpen">
          <component :is="mobileOpen ? X : Menu" :size="24" />
        </button>
      </div>

      <div v-if="mobileOpen" class="md:hidden py-4 space-y-2">
        <template v-if="!isAuthenticated">
          <router-link
            to="/login"
            class="block w-full text-left px-4 py-2 hover:bg-gray-50"
            @click="mobileOpen = false"
          >
            Login
          </router-link>
          <router-link
            to="/signup"
            class="block w-full text-left px-4 py-2 hover:bg-gray-50"
            @click="mobileOpen = false"
          >
            Get Started
          </router-link>
        </template>
        <template v-else>
          <button
            @click="
              $emit('logout');
              mobileOpen = false;
            "
            class="block w-full text-left px-4 py-2 hover:bg-gray-50"
          >
            Logout
          </button>
        </template>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from "vue";
import { Menu, X, Ticket, LogOut } from "lucide-vue-next";

defineProps({
  isAuthenticated: Boolean,
  user: Object,
});

defineEmits(["logout"]);

const mobileOpen = ref(false);
</script>
