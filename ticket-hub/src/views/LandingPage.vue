<template>
  <div
    class="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50"
  >
    <section class="relative overflow-hidden py-20 md:py-32">
      <DecorativeCircle
        size="400px"
        top="-100px"
        right="-100px"
        :opacity="0.15"
      />
      <DecorativeCircle
        size="300px"
        bottom="50px"
        left="-50px"
        :opacity="0.1"
      />

      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="text-center max-w-3xl mx-auto">
          <h1 class="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Manage Your Tickets
            <span class="text-indigo-600">Effortlessly</span>
          </h1>
          <p class="text-lg md:text-xl text-gray-600 mb-8">
            Streamline your workflow with our powerful ticket management system.
            Create, track, and resolve tickets with ease.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <router-link
              to="/signup"
              class="px-8 py-4 bg-indigo-600 text-white rounded-lg text-lg font-semibold hover:bg-indigo-700 transition shadow-lg"
            >
              Get Started Free
            </router-link>
            <router-link
              to="/login"
              class="px-8 py-4 bg-white text-indigo-600 rounded-lg text-lg font-semibold hover:bg-gray-50 transition shadow"
            >
              Login
            </router-link>
          </div>
        </div>
      </div>
      <WavyBackground />
    </section>

    <section class="py-20 bg-white relative">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          class="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12"
        >
          Why Choose TicketHub?
        </h2>
        <div class="grid md:grid-cols-3 gap-8">
          <div
            v-for="(feature, i) in features"
            :key="i"
            class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition border border-gray-100"
          >
            <component
              :is="feature.icon"
              class="text-indigo-600 mb-4"
              :size="40"
            />
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              {{ feature.title }}
            </h3>
            <p class="text-gray-600">{{ feature.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <footer class="bg-gray-900 text-white py-8">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p>
          &copy; {{ new Date().getFullYear() }} TicketHub. All rights reserved.
        </p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import DecorativeCircle from "../components/DecorativeCircle.vue";
import WavyBackground from "../components/WavyBackground.vue";
import { Ticket, Clock, CheckCircle } from "lucide-vue-next";

const features = [
  {
    icon: Ticket,
    title: "Easy Ticket Creation",
    desc: "Create and organize tickets in seconds with our intuitive interface",
  },
  {
    icon: Clock,
    title: "Real-time Tracking",
    desc: "Monitor ticket status and progress with live updates",
  },
  {
    icon: CheckCircle,
    title: "Quick Resolution",
    desc: "Resolve issues faster with streamlined workflows",
  },
];
</script>
