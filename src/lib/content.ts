export const SECTIONS = [
  { id: "intro", label: "مقدمه: LLM چیست؟" },
  { id: "tokens", label: "۱. توکن چیست؟" },
  { id: "ids", label: "۲. چرا ID کافی نیست؟" },
  { id: "embedding", label: "۳. Embedding و Vector" },
  { id: "distributional", label: "۴. معنا از کجا می‌آید؟" },
  { id: "contextual", label: "۵. Embedding وابسته به Context" },
  { id: "attention", label: "۶. Attention چیست؟" },
  { id: "qkv", label: "۷. Query، Key و Value" },
  { id: "position", label: "۸. اطلاعات موقعیت" },
  { id: "mlp", label: "۹. Feed-Forward Network" },
  { id: "transformer", label: "۱۰. معماری Transformer" },
  { id: "training", label: "۱۱. Training" },
  { id: "learns", label: "۱۲. مدل چه چیزی یاد می‌گیرد؟" },
  { id: "parameters", label: "۱۳. Parameters" },
  { id: "pipeline", label: "۱۴. تصویر کامل" },
  { id: "knowledge", label: "۱۵. دانش کجاست؟" },
  { id: "context-window", label: "۱۶. Context Window" },
  { id: "understanding", label: "۱۷. مدل معنی را می‌فهمد؟" },
  { id: "summary", label: "خلاصه در ۶ مفهوم" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

export const TOKENIZER_PRESETS = [
  { label: "فارسی ساده", text: "سلام، حال شما چطور است؟" },
  { label: "انگلیسی ساده", text: "Tokenization is how language models read text." },
  { label: "کلمات بلند فارسی", text: "یادگیری ماشین و پردازش زبان طبیعی" },
  {
    label: "کلمات بلند انگلیسی",
    text: "unbelievable responsibility internationalization",
  },
] as const;

export const COMPARE_PAIRS = [
  { fa: "سلام، حال شما چطور است؟", en: "Hello, how are you?" },
  {
    fa: "یادگیری ماشین در حال تغییر دنیای فناوری است.",
    en: "Machine learning is changing the world of technology.",
  },
  {
    fa: "این یک متن آزمایشی برای یادگیری توکن هاست.",
    en: "This is a sample text for learning about tokens.",
  },
] as const;

export type PredictOption = { text: string; pct: number };
export type PredictChain = {
  dir: "rtl" | "ltr";
  start: string;
  steps: PredictOption[][];
};

export const PREDICT_CHAINS: Record<"fa" | "en", PredictChain> = {
  fa: {
    dir: "rtl",
    start: "هوای امروز",
    steps: [
      [
        { text: " خیلی", pct: 62 },
        { text: " کمی", pct: 23 },
        { text: " نسبتاً", pct: 15 },
      ],
      [
        { text: " خوب", pct: 48 },
        { text: " سرد", pct: 30 },
        { text: " گرم", pct: 22 },
      ],
      [
        { text: " و", pct: 70 },
        { text: " است", pct: 30 },
      ],
      [
        { text: " آفتابی", pct: 55 },
        { text: " خنک", pct: 25 },
        { text: " دلپذیر", pct: 20 },
      ],
      [{ text: " است.", pct: 100 }],
    ],
  },
  en: {
    dir: "ltr",
    start: "The weather today is",
    steps: [
      [
        { text: " very", pct: 58 },
        { text: " quite", pct: 24 },
        { text: " a bit", pct: 18 },
      ],
      [
        { text: " sunny", pct: 50 },
        { text: " cold", pct: 28 },
        { text: " warm", pct: 22 },
      ],
      [
        { text: " and", pct: 72 },
        { text: " today.", pct: 28 },
      ],
      [
        { text: " pleasant", pct: 54 },
        { text: " breezy", pct: 26 },
        { text: " mild", pct: 20 },
      ],
      [{ text: ".", pct: 100 }],
    ],
  },
};

export const EMBED_WORDS: Record<string, number[]> = {
  cat: [0.8, 0.2, 0.7, 0.1, 0.9],
  dog: [0.75, 0.25, 0.65, 0.15, 0.85],
  car: [0.3, 0.6, 0.3, 0.6, 0.4],
  banana: [0.1, 0.9, 0.2, 0.8, 0.1],
};

export const BANK_SENTENCES = [
  { text: "I went to the bank to deposit money.", meaning: "💰 نهاد مالی (بانک)" },
  { text: "I sat on the bank of the river.", meaning: "🏞️ کنار رودخانه" },
] as const;

export const ATTN_WEIGHTS = [
  { word: "animal", pct: 72 },
  { word: "tired", pct: 10 },
  { word: "street", pct: 8 },
  { word: "cross", pct: 3 },
  { word: "because", pct: 3 },
  { word: "didn't", pct: 2 },
  { word: "the (1)", pct: 1 },
  { word: "the (2)", pct: 1 },
] as const;

export const QKV_ROWS = [
  { word: "animal", key: "یه موجود جاندار", pct: 72 },
  { word: "tired", key: "یه حالت (خستگی)", pct: 10 },
  { word: "street", key: "یه مکان", pct: 8 },
  { word: "cross", key: "یه فعل (عبور کردن)", pct: 3 },
  { word: "because", key: "یه حرف ربط", pct: 3 },
  { word: "didn't", key: "یه نفی", pct: 2 },
  { word: "the (1)", key: "یه حرف تعریف", pct: 1 },
  { word: "the (2)", key: "یه حرف تعریف", pct: 1 },
] as const;

export const ORDER_A = ["dog", "bites", "man"] as const;
export const ORDER_B = ["man", "bites", "dog"] as const;

export const CTX_WORDS = [
  "سلام",
  "،",
  "من",
  "سارا",
  "هستم",
  ".",
  "امروز",
  "هوا",
  "خیلی",
  "خوبه",
  ".",
  "یه",
  "فیلم",
  "خوب",
  "پیشنهاد",
  "بده",
  "؟",
  "راستی",
  "اسم",
  "من",
  "چی",
  "بود",
  "؟",
] as const;

export const CTX_NAME_INDEX = 3;
