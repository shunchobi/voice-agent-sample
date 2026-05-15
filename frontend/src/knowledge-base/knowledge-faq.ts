import { tool } from "@openai/agents";
import z from "zod"

const faqData = [
    {
        category: "営業時間",
        question: "銀行の営業時間を教えてください",
        answer: "営業時間は平日9:00～15:00です。土日祝日は休業となります。",
        keywords: ["営業時間", "開店", "閉店", "時間", "平日", "土日", "祝日", "朝", "夜"],
    },
    {
        category: "手数料",
        question: "ATM引き出し手数料はいくらですか？",
        answer:
            "ATM引き出し手数料は、平日8:00～18:00は無料、その他の時間帯は200円となります。",
        keywords: ["手数料", "ATM", "引き出し", "料金"],
    },
    {
        category: "口座開設",
        question: "口座開設には何が必要ですか？",
        answer:
            "本人確認書類（運転免許証やマイナンバーカードなど）と印鑑が必要です。",
        keywords: ["口座開設", "口座", "開設"],
    },
];

const searchFAQ = tool({
    name: "search_faq",
    description:
        "金融機関に関する質問をFAQリソースデータから検索します。営業時間や手数料、口座開設についての質問に答える時に使用してください。",
    parameters: z.object({
        keywards: z.array(z.string()).describe('検索キーワードの配列（例：["金利", "普通預金"]）'),
        category: z.array(z.string()).describe('カテゴリ（例：["営業時間"、"手数料"、"口座開設など"]）'),
    }),
    execute: async ({ keywards, category }) => {
        const faqs = faqData.filter((data) => {
            const isMachedCategory = category.some(c => data.category.includes(c));
            const isMachedKeywards = keywards.some(k => data.keywords.includes(k));
            return isMachedCategory && isMachedKeywards;
        });

        if (faqs.length === 0) {
            return {
                found: false,
                message: "該当するFAQ情報が見つかりませんでした。",
                results: [],
            };
        }

        return {
            found: true,
            message: `${faqs.length}件のFAQ情報が見つかりました。`,
            results: faqs.map((r) => ({
                category: r.category,
                question: r.question,
                answer: r.answer,
                keywards: r.keywords,
            })),
        };
    }
})

export default searchFAQ;
