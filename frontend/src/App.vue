<template>
  <div style="margin-bottom: 1rem">
    <button v-if="!isStartedChat" @click="startChat" :disabled="isLoading">
      {{ isLoading ? "接続中..." : "マイクON・会話開始" }}
    </button>
    <button v-else @click="openaiAgentStore.actions.stopChat">会話終了</button>
  </div>

  <div>
    <div v-for="chatHistory in openaiAgentStore.data.chatHistories">
      {{ chatHistory.role }}: {{ chatHistory.text }} <br>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onUnmounted } from "vue";
import { useOpenaiAgentStore } from "./openai-agent";

const openaiAgentStore = useOpenaiAgentStore()
const isLoading = computed(() => openaiAgentStore.data.isLoading)
const isStartedChat = computed(() => openaiAgentStore.data.isStartedChat)

const startChat = async() => {
  const clientSecretResponse = await openaiAgentStore.actions.getClientSecret()
  console.log(clientSecretResponse)
  if(!clientSecretResponse.data.success){
    console.error(clientSecretResponse.data.message)
    return;
  }

  await openaiAgentStore.actions.startChat({
    clientSecret: clientSecretResponse.data.data.value, 
  });  
}

onUnmounted(() => {
  openaiAgentStore.actions.stopChat()
})

</script>
