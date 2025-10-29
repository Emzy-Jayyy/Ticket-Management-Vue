<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="flex justify-between items-center mb-8">
        <div>
          <h1 class="text-4xl font-bold text-gray-900 mb-2">
            Ticket Management
          </h1>
          <p class="text-gray-600">
            Create, view, edit, and manage your tickets
          </p>
        </div>
        <button
          @click="openNewTicketForm"
          class="flex items-center space-x-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition shadow-lg"
        >
          <Plus :size="20" />
          <span>New Ticket</span>
        </button>
      </div>

      <div
        v-if="showForm"
        class="bg-white p-8 rounded-2xl shadow-lg mb-8 border-2 border-indigo-200"
      >
        <h2 class="text-2xl font-bold text-gray-900 mb-6">
          {{ editingTicket ? "Edit Ticket" : "Create New Ticket" }}
        </h2>
        <form @submit.prevent="handleSubmit" class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2"
              >Title *</label
            >
            <input
              v-model="formData.title"
              type="text"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <p v-if="errors.title" class="text-red-500 text-sm mt-1">
              {{ errors.title }}
            </p>
          </div>

          <div class="flex space-x-4">
            <button
              type="submit"
              class="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              {{ editingTicket ? "Update Ticket" : "Create Ticket" }}
            </button>
            <button
              type="button"
              @click="cancelForm"
              class="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-if="tickets.length === 0"
          class="col-span-full text-center py-12 bg-white rounded-2xl shadow"
        >
          <Ticket class="mx-auto text-gray-400 mb-4" :size="48" />
          <p class="text-gray-600">
            No tickets yet. Create your first ticket to get started!
          </p>
        </div>

        <div
          v-for="ticket in tickets"
          :key="ticket.id"
          class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition border border-gray-100"
        >
          <div class="flex justify-between items-start mb-3">
            <span
              :class="`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(ticket.status)}`"
            >
              {{ ticket.status.replace("_", " ").toUpperCase() }}
            </span>
            <span class="text-xs text-gray-500">{{
              ticket.priority.toUpperCase()
            }}</span>
          </div>
          <h3 class="text-lg font-bold text-gray-900 mb-2">
            {{ ticket.title }}
          </h3>
          <p class="text-gray-600 text-sm mb-4 line-clamp-2">
            {{ ticket.description || "No description provided" }}
          </p>
          <div class="flex space-x-2">
            <button
              @click="handleEdit(ticket)"
              class="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition"
            >
              <Edit2 :size="16" />
              <span>Edit</span>
            </button>
            <button
              @click="showDeleteConfirm = ticket.id"
              class="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition"
            >
              <Trash2 :size="16" />
              <span>Delete</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="showDeleteConfirm"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
    >
      <div class="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
        <h3 class="text-2xl font-bold text-gray-900 mb-4">Confirm Deletion</h3>
        <p class="text-gray-600 mb-6">
          Are you sure you want to delete this ticket? This action cannot be
          undone.
        </p>
        <div class="flex space-x-4">
          <button
            @click="handleDelete(showDeleteConfirm)"
            class="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
          >
            Delete
          </button>
          <button
            @click="showDeleteConfirm = null"
            class="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
          >
            Cancel
          </button>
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
import { ref } from "vue";
import { Plus, Edit2, Trash2, Ticket } from "lucide-vue-next";
import { useToast } from "../composables/useToast";

const props = defineProps({
  tickets: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits(["save-tickets"]);

const { showToast } = useToast();

const showForm = ref(false);
const editingTicket = ref(null);
const formData = ref({
  title: "",
  description: "",
  status: "open",
  priority: "medium",
});
const errors = ref({});
const showDeleteConfirm = ref(null);

const validateForm = () => {
  const newErrors = {};
  if (!formData.value.title.trim()) newErrors.title = "Title is required";
  if (!formData.value.status) newErrors.status = "Status is required";
  if (!["open", "in_progress", "closed"].includes(formData.value.status)) {
    newErrors.status = "Status must be open, in_progress, or closed";
  }
  return newErrors;
};

const handleSubmit = () => {
  const validationErrors = validateForm();
  if (Object.keys(validationErrors).length > 0) {
    errors.value = validationErrors;
    showToast("Please fix validation errors", "error");
    return;
  }

  if (editingTicket.value) {
    const updated = props.tickets.map((t) =>
      t.id === editingTicket.value.id ? { ...formData.value, id: t.id } : t
    );
    emit("save-tickets", updated);
    showToast("Ticket updated successfully", "success");
  } else {
    const newTicket = { ...formData.value, id: Date.now() };
    emit("save-tickets", [...props.tickets, newTicket]);
    showToast("Ticket created successfully", "success");
  }

  resetForm();
};

const handleEdit = (ticket) => {
  editingTicket.value = ticket;
  formData.value = { ...ticket };
  showForm.value = true;
  errors.value = {};
};

const handleDelete = (id) => {
  const updated = props.tickets.filter((t) => t.id !== id);
  emit("save-tickets", updated);
  showToast("Ticket deleted successfully", "success");
  showDeleteConfirm.value = null;
};

const openNewTicketForm = () => {
  showForm.value = true;
  editingTicket.value = null;
  formData.value = {
    title: "",
    description: "",
    status: "open",
    priority: "medium",
  };
  errors.value = {};
};

const cancelForm = () => {
  showForm.value = false;
  editingTicket.value = null;
  errors.value = {};
};

const resetForm = () => {
  showForm.value = false;
  editingTicket.value = null;
  formData.value = {
    title: "",
    description: "",
    status: "open",
    priority: "medium",
  };
  errors.value = {};
};

const getStatusColor = (status) => {
  switch (status) {
    case "open":
      return "bg-green-100 text-green-800";
    case "in_progress":
      return "bg-amber-100 text-amber-800";
    case "closed":
      return "bg-gray-100 text-gray-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};
</script>
