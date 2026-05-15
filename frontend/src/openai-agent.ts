import { RealtimeAgent, RealtimeSession, type RealtimeItem } from '@openai/agents/realtime';
import axios, { AxiosError } from 'axios';
import { defineStore } from 'pinia';
import { ref } from 'vue';
import searchFAQ from './knowledge-base/knowledge-faq';

export const useOpenaiAgentStore = defineStore('openai-agent', () => {
    let session: RealtimeSession | null = null;
    const isLoading = ref(false);
    const chatHistories = ref<{ role: string, text: string }[]>([])
    const isStartedChat = ref(false)

    const startChat = async ({ clientSecret }: { clientSecret: string }) => {
        console.log("clientSecret: ", clientSecret)
        const agent = new RealtimeAgent({
            name: "Assistant",
            instructions: "You are a helpful voice assistant.",
            tools: [searchFAQ],
        });

        session = new RealtimeSession(agent, {
            model: "gpt-realtime-mini",
        });

        session.on("history_updated", (history: RealtimeItem[]) => {
            chatHistories.value = history.flatMap((item) => {
                if (item.type === "message") {
                    const text = item.content?.map((c: any) => c.text ?? c.transcript ?? "").join("") ?? "";
                    if (text) {
                        return [{ role: item.role, text }];
                    }
                }
                return [];
            });
        });

        session.on("error", (err: any) => {
            console.error("Session error:", err);
        });

        await session.connect({
            apiKey: clientSecret,
        });
        isStartedChat.value = true;
    };

    const stopChat = () => {
        session?.close();
        session = null;
        isStartedChat.value = false;
    };

    const getClientSecret = async () => {
        isLoading.value = true;
        const response = await axios.get("/api/client-secrets");
        isLoading.value = false;
        return response;
    }

    type SummarizeResult = { success: boolean, message: string, text: string | null }
    const summarize = async (): Promise<SummarizeResult> => {
        try {
            const message = chatHistories.value.map((t) => `${t.role === "user" ? "あなた" : "AI"}: ${t.text}`).join("\n");
            const response = await axios.post("/api/summarize", {message});
            console.log("response: ", response, response.data.data.value)
            return {
                success: true,
                message: response.data.message,
                text: response.data.data.value,
            }
        } catch (error: any) {
            return {
                success: true,
                message: error.message || "要約に失敗しました。",
                text: null,
            }
        }
    };

    return {
        actions: {
            getClientSecret,
            startChat,
            stopChat,
            summarize,
        },
        data: {
            isLoading,
            chatHistories,
            isStartedChat,
        }
    }
});
