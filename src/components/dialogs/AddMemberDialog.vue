<template>
  <v-dialog :value="value" @input="$emit('input', $event)" max-width="450">
    <v-card class="pa-8 rounded-2xl">
      <h2 class="text-2xl font-black mb-6">Add Member</h2>
      <p class="text-slate-500 mb-6">Select a user to add to this project.</p>

      <v-autocomplete
        v-model="selectedUserToAdd"
        :items="availableUsers"
        item-text="name"
        item-value="id"
        label="Search Users"
        placeholder="Start typing a name..."
        outlined
        hide-details
        class="mb-6"
      >
        <template v-slot:item="{ item }">
          <v-list-item-avatar color="indigo lighten-5">
            <span class="indigo--text font-bold">{{ item.name[0] }}</span>
          </v-list-item-avatar>
          <v-list-item-content>
            <v-list-item-title class="font-bold">{{
              item.name
            }}</v-list-item-title>
            <v-list-item-subtitle class="text-xs">{{
              item.email
            }}</v-list-item-subtitle>
          </v-list-item-content>
        </template>
      </v-autocomplete>

      <div class="flex justify-end gap-3 pt-4">
        <v-btn text @click="$emit('input', false)" class="font-bold"
          >Cancel</v-btn
        >
        <v-btn
          color="primary"
          class="bg-accent-gradient white--text px-8"
          elevation="0"
          large
          :loading="loading"
          :disabled="!selectedUserToAdd"
          @click="addMember"
        >
          Add Member
        </v-btn>
      </div>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: "AddMemberDialog",
  props: {
    value: {
      type: Boolean,
      default: false,
    },
    availableUsers: {
      type: Array,
      default: () => [],
    },
    loading: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      selectedUserToAdd: null,
    };
  },
  methods: {
    addMember() {
      if (this.selectedUserToAdd) {
        this.$emit("add-member", this.selectedUserToAdd);
        this.selectedUserToAdd = null; // Reset selection
      }
    },
  },
};
</script>
