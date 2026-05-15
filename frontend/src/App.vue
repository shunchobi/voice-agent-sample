<template>
  <button @click="fetchTest">call api test</button>
</template>

<script setup lang="ts">
import axios, { AxiosError } from "axios";

const fetchTest = async () => {
  try {
    const response = await axios.get("/api/client-secrets");
    console.log('api call result: ',response)
  } catch (error) {
    if (error instanceof AxiosError) {

    }
  }
};
</script>
