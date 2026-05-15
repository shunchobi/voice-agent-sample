<template>
  <v-sheet
    v-for="(message, index) in openaiAgentStore.data.chatHistories"
    :key="index"
    class="my-2 d-flex"
    :style="{ position: 'relative' }"
    :class="message.role === 'user' ? 'justify-end' : 'justify-start'"
  >
    <!-- AI -->
    <template v-if="message.role !== 'user'">
      <v-avatar color="secondary" class="mr-2">
        <v-icon>mdi-robot</v-icon>
      </v-avatar>

      <v-card
        class="pa-4"
        color="secondary"
        :style="{ borderRadius: '10px', maxWidth: '70%' }"
      >
        AI: {{ message.text }}
      </v-card>
    </template>

    <!-- User -->
    <template v-else>
      <v-card
        class="pa-4"
        color="primary"
        :style="{ borderRadius: '10px', maxWidth: '70%' }"
      >
        私: {{ message.text }}
      </v-card>

      <v-avatar color="primary" class="ml-2">
        <v-icon>mdi-account</v-icon>
      </v-avatar>
    </template>
  </v-sheet>

  <v-btn
    v-if="!isStartedChat"
    :disabled="isLoading"
    class="bottom-button"
    block
    size="x-large"
    color="primary"
    @click="startChat"
  >
    {{ isLoading ? "接続中..." : "会話開始" }}
  </v-btn>
  <v-btn
    v-else
    class="bottom-button"
    block
    size="x-large"
    color="gray"
    @click="openaiAgentStore.actions.stopChat"
  >
    会話終了
  </v-btn>
</template>

<script setup lang="ts">
import { computed, onUnmounted } from "vue";
import { useOpenaiAgentStore } from "./openai-agent";

const openaiAgentStore = useOpenaiAgentStore();
const isLoading = computed(() => openaiAgentStore.data.isLoading);
const isStartedChat = computed(() => openaiAgentStore.data.isStartedChat);

const startChat = async () => {
  const clientSecretResponse = await openaiAgentStore.actions.getClientSecret();
  console.log(clientSecretResponse);
  if (!clientSecretResponse.data.success) {
    console.error(clientSecretResponse.data.message);
    return;
  }

  await openaiAgentStore.actions.startChat({
    clientSecret: clientSecretResponse.data.data.value,
  });
};

onUnmounted(() => {
  openaiAgentStore.actions.stopChat();
});
</script>

<style scoped>
.bottom-button {
  position: fixed !important;
  left: 0;
  right: 0;
  bottom: 0;

  width: 100%;
  border-radius: 0 !important;
}
</style>
