<template>
  <v-sheet
    v-for="(message, index) in chatHistories"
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

<div class="bottom-actions">
  <v-btn
    v-if="!isStartedChat"
    :disabled="isLoading"
    class="chat-btn"
    size="x-large"
    color="primary"
    @click="startChat"
  >
    {{ isLoading ? "接続中..." : "会話開始" }}
  </v-btn>

  <v-btn
    v-else
    class="chat-btn"
    size="x-large"
    color="grey"
    @click="openaiAgentStore.actions.stopChat"
  >
    会話終了
  </v-btn>

  <v-btn
    class="summary-btn"
    size="x-large"
    :color="chatHistories.length > 0 ? 'primary' : 'grey'"
    @click="summarize"
  >
    要約
  </v-btn>
</div>

<template>
  <div class="pa-4 text-center">
    <v-dialog v-model="isOpenSummary" max-width="800">
      <template v-slot:activator="{ props: activatorProps }">
        <v-btn
          v-bind="activatorProps"
          text="Open Dialog"
        ></v-btn>
      </template>

      <template v-slot:default="{ isActive }">
        <v-card title="要約結果">
          <template v-slot:text>
             {{ summary }}
          </template>

          <v-card-actions>
            <v-spacer></v-spacer>

            <v-btn
              text="閉じる"
              variant="text"
              @click="isActive.value = false"
            ></v-btn>

            <v-btn
              color="surface-variant"
              text="コピー"
              variant="flat"
              @click="copyToClipboard"
            ></v-btn>
          </v-card-actions>
        </v-card>
      </template>
    </v-dialog>
  </div>
</template>

</template>

<script setup lang="ts">
import { computed, onUnmounted, ref } from "vue";
import { useOpenaiAgentStore } from "./openai-agent";

const openaiAgentStore = useOpenaiAgentStore();
const isLoading = computed(() => openaiAgentStore.data.isLoading);
const isStartedChat = computed(() => openaiAgentStore.data.isStartedChat);
const chatHistories = computed(() => openaiAgentStore.data.chatHistories)

const startChat = async () => {
  const clientSecretResponse = await openaiAgentStore.actions.getClientSecret();
  console.log(clientSecretResponse);
  if (!clientSecretResponse.data.success) {
    alert(clientSecretResponse.data.message);
    return;
  }

  await openaiAgentStore.actions.startChat({
    clientSecret: clientSecretResponse.data.data.value,
  });
};

const summary = ref<string|null>(null)
const isOpenSummary = ref(false)
const summarize = async() => {
  const response = await openaiAgentStore.actions.summarize();
  if(!response.success){
    alert(response.message);
    return;
  }

  summary.value = response.text
  isOpenSummary.value = true
}

const copyToClipboard = async () => {
  try{
    await navigator.clipboard.writeText(summary.value ?? "");
    alert("クリップボードへのコピーしました。")
  }catch(error){
    alert("クリップボードへのコピーに失敗しました。")
  }
}

onUnmounted(() => {
  openaiAgentStore.actions.stopChat();
});
</script>

<style scoped>
.bottom-actions {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;

  display: flex;
  gap: 8px;

  padding: 10px;
  background: white;
  z-index: 1000;
}

.chat-btn {
  flex: 1;
  border-radius: 20px !important;
}

.summary-btn {
  width: 80px;
  min-width: 80px;
  border-radius: 20px !important;
}
</style>
