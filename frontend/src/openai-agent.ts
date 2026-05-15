import { RealtimeAgent, RealtimeSession, type RealtimeItem } from '@openai/agents/realtime';
import axios from 'axios';
import { defineStore } from 'pinia';
import { ref } from 'vue';
import searchFAQ from './knowledge-base/knowledge-faq';

export const useOpenaiAgentStore = defineStore('openai-agent', () => {
    let session: RealtimeSession | null = null
    const chatHistories = ref<{ role: string, text: string }[]>([])
    const isStartingChat = ref(false)
    const isStartedChat = ref(false)
    const isSummarizing = ref(false)

    type StartChatResult = { success: boolean, message: string }
    const startChat = async (): Promise<StartChatResult> => {
        try {
            resetChat()
            isStartingChat.value = true
            isStartedChat.value = false

            const clientSecretResponse = await axios.get("/api/client-secrets");
            if (!clientSecretResponse.data.success) {
                isStartingChat.value = false
                alert(clientSecretResponse.data.message);
                return { success: false, message: clientSecretResponse.data.message || "クライアントシークレットの取得に失敗しました。 " };
            }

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
                apiKey: clientSecretResponse.data.data.value,
            });
            isStartingChat.value = false;
            isStartedChat.value = true
            return { success: true, message: "チャットを開始しました。" }
        } catch (error: any) {
            resetChat()
            return {success: false, message: error?.message || "チャットの開始時にエラーが発生しました。"}
        }
    };

    const resetChat = () => {
        isStartingChat.value = false;
        isStartedChat.value = false
        session?.close();
        session = null;
    };

    type SummarizeResult = { success: boolean, message: string, text: string | null }
    const summarize = async (): Promise<SummarizeResult> => {
        try {
            isSummarizing.value = true
            const message = chatHistories.value.map((t) => `${t.role === "user" ? "あなた" : "AI"}: ${t.text}`).join("\n");
            const response = await axios.post("/api/summarize", { message });
            isSummarizing.value = false
            return {
                success: true,
                message: response.data.message,
                text: response.data.data.value,
            }
        } catch (error: any) {
            isSummarizing.value = false
            return {
                success: true,
                message: error?.message || "要約に失敗しました。",
                text: null,
            }
        }
    };

    return {
        actions: {
            startChat,
            resetChat,
            summarize,
        },
        data: {
            chatHistories,
            isStartedChat,
            isStartingChat,
            isSummarizing,
        }
    }
});
