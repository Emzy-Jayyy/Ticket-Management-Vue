<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="mb-8">
        <h1 class="text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p class="text-gray-600">Overview of your ticket management system</p>
      </div>

      <div class="grid md:grid-cols-4 gap-6 mb-8">
        <div
          v-for="(card, i) in cards"
          :key="i"
          class="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
        >
          <div :class="`mb-3 ${card.colorClass}`">
            <component :is="card.icon" :size="32" />
          </div>
          <p class="text-3xl font-bold text-gray-900 mb-1">{{ card.value }}</p>
          <p class="text-gray-600 text-sm">{{ card.label }}</p>
        </div>
      </div>

      <div class="bg-white p-8 rounded-2xl shadow-lg">
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div class="space-y-3">
          <router-link
            to="/tickets"
            class="w-full flex items-center justify-between px-6 py-4 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition"
          >
            <span class="flex items-center space-x-3">
              <Ticket class="text-indigo-600" />
              <span class="font-semibold text-gray-900">Manage Tickets</span>
            </span>
            <span class="text-indigo-600">→</span>
          </router-link>
        </div>
      </div>
    </div>

    <footer class="bg-gray-900 text-white py-8 mt-12">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p>&copy; 2025 TicketHub. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { CheckCircle, Clock, Ticket, XCircle } from "lucide-vue-next";

const props = defineProps({
  tickets: Array,
});

const stats = computed(() => ({
  total: props.tickets?.length || 0,
  open: props.tickets?.filter((t) => t.status === "open").length || 0,
  inProgress:
    props.tickets?.filter((t) => t.status === "in_progress").length || 0,
  closed: props.tickets?.filter((t) => t.status === "closed").length || 0,
}));

const cards = computed(() => [
  {
    label: "Total Tickets",
    value: stats.value.total,
    icon: Ticket,
    colorClass: "text-indigo-600",
  },
  {
    label: "Open",
    value: stats.value.open,
    icon: XCircle,
    colorClass: "text-green-600",
  },
  {
    label: "In Progress",
    value: stats.value.inProgress,
    icon: Clock,
    colorClass: "text-amber-600",
  },
  {
    label: "Closed",
    value: stats.value.closed,
    icon: CheckCircle,
    colorClass: "text-gray-600",
  },
]);
</script>
