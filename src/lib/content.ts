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

export const SECTION_LABELS = Object.fromEntries(
  SECTIONS.map((section) => [section.id, section.label]),
) as Record<SectionId, string>;

export type Part = {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  time: string;
  sectionIds: readonly SectionId[];
};

export const PARTS: readonly Part[] = [
  {
    id: "part-1",
    number: "۱",
    title: "از توکن تا توجه",
    shortTitle: "بخش ۱: از توکن تا توجه",
    description:
      "اول می‌بینیم متن چطور تکه‌تکه می‌شه، بعد چطور معنی‌ش تو فضای عددی پیدا می‌شه و آخرش می‌رسیم به Attention.",
    time: "حدود ۸ تا ۱۰ دقیقه",
    sectionIds: [
      "tokens",
      "ids",
      "embedding",
      "distributional",
      "contextual",
      "attention",
    ],
  },
  {
    id: "part-2",
    number: "۲",
    title: "بریم داخل ترنسفورمر",
    shortTitle: "بخش ۲: داخل ترنسفورمر",
    description:
      "اینجا سنگین‌ترین بخش ماجراست؛ ولی قدم‌به‌قدم می‌بینیم Attention از کجا وزن‌هاش رو می‌آره، ترتیب کلمه‌ها چطور حفظ می‌شه و MLP چیکار می‌کنه.",
    time: "حدود ۸ تا ۱۰ دقیقه",
    sectionIds: ["qkv", "position", "mlp", "transformer"],
  },
  {
    id: "part-3",
    number: "۳",
    title: "آموزش، پارامترها و استفاده",
    shortTitle: "بخش ۳: آموزش و استفاده",
    description:
      "حالا می‌بینیم مدل چطور یاد می‌گیره، دانش‌ش کجا ذخیره می‌شه، چرا حافظه نداره و چطور یه توکن رو یکی‌یکی می‌سازه.",
    time: "حدود ۶ تا ۸ دقیقه",
    sectionIds: [
      "training",
      "learns",
      "parameters",
      "pipeline",
      "knowledge",
      "context-window",
      "understanding",
    ],
  },
];

export const GLOSSARY = [
  {
    title: "متن، توکن و معنی",
    terms: [
      {
        term: "توکن (Token)",
        def: "کوچیک‌ترین تیکه‌ای که مدل می‌خونه یا می‌سازه؛ می‌تونه یه کلمهٔ کامل باشه، بخشی از یه کلمه، یا حتی یه علامت.",
      },
      {
        term: "توکنایزر (Tokenizer)",
        def: "ابزاری که متن رو به توکن تبدیل می‌کنه و به هر توکن یه ID می‌ده.",
      },
      {
        term: "Embedding",
        def: "ردیفِ مربوط به هر توکن تو یه جدول بزرگ؛ یه لیست از عددها که بهش می‌گیم Vector.",
      },
      {
        term: "Representation (بازنمایی)",
        def: "Vector ای که مدل تو هر مرحله از پردازش برای یه توکن داره؛ اولش همون embedding ه، ولی بعد از Attention و MLP اطلاعات بیشتری توش جمع می‌شه.",
      },
    ],
  },
  {
    title: "داخل ترنسفورمر",
    terms: [
      {
        term: "Attention",
        def: "مکانیزمی که به هر توکن اجازه می‌ده بسته به context از اطلاعات توکن‌های مرتبط استفاده کنه.",
      },
      {
        term: "Query / Key / Value",
        def: "سه نقشی که مدل از بازنمایی هر توکن می‌سازه: Query می‌پرسه چی لازم دارم، Key می‌گه چی دارم، Value محتواییه که اگه انتخاب بشه منتقل می‌شه.",
      },
      {
        term: "Multi-head Attention",
        def: "چند Attention موازی که هر کدوم یه جور به جمله نگاه می‌کنه؛ نتیجه‌شون آخرش با هم ترکیب می‌شه.",
      },
      {
        term: "Positional Encoding",
        def: "اطلاعاتی که به مدل می‌گه هر توکن کجای جمله اومده؛ چون Attention به‌تنهایی ترتیب رو نمی‌فهمه.",
      },
      {
        term: "RoPE",
        def: "یه روش مدرن برای دادن اطلاعات موقعیت که به جای جمع کردن یه Vector، Query و Key رو بسته به جایگاه توکن می‌چرخونه.",
      },
      {
        term: "Residual Connection",
        def: "یه مسیر میان‌بر که ورودی هر لایه رو با خروجی‌ش جمع می‌کنه؛ کمک می‌کنه شبکه‌های خیلی عمیق راحت‌تر train بشن و اطلاعات قدیمی گم نشن.",
      },
      {
        term: "Normalization",
        def: "یه تنظیم که مقیاس عددها رو تو هر لایه متعادل نگه می‌داره تا training پایدارتر و سریع‌تر بشه.",
      },
      {
        term: "MLP / Feed-Forward",
        def: "یه شبکهٔ عصبی کوچیک که بعد از Attention، روی بازنمایی هر توکن جداگانه کار می‌کنه و الگوها و ویژگی‌های مفیدتر رو بیرون می‌کشه.",
      },
    ],
  },
  {
    title: "آموزش",
    terms: [
      {
        term: "Loss",
        def: "یه عدد که می‌گه مدل چقدر از جواب درست فاصله داره؛ training یعنی کم کردن همین عدد.",
      },
      {
        term: "Gradient",
        def: "جهت و مقدار تغییر هر وزن که به مدل می‌گه برای کمتر شدن loss، پارامترها رو به کدوم سمت ببره.",
      },
      {
        term: "Learning Rate",
        def: "اندازهٔ قدمی که موقع به‌روز کردن وزن‌ها برداشته می‌شه؛ خیلی کوچیک = کند، خیلی بزرگ = پرت و پلا.",
      },
      {
        term: "Parameters",
        def: "همون وزن‌ها و بایاس‌های یادگرفته‌شدهٔ مدل؛ تعدادشون اندازه و ظرفیت مدل رو مشخص می‌کنه.",
      },
      {
        term: "RLHF",
        def: "یه مرحلهٔ آموزش بعد از pretraining که با بازخورد انسانی به مدل یاد می‌دن جواب‌های مفیدتر و مطابق‌تر با خواستهٔ کاربر بده.",
      },
    ],
  },
  {
    title: "استفاده و تولید",
    terms: [
      {
        term: "Logits",
        def: "امتیازهای خام مدل برای همهٔ توکن‌های ممکن، قبل از این که به احتمال تبدیل بشن.",
      },
      {
        term: "Softmax",
        def: "یه تابع که امتیازهای خام (logits) رو به احتمال‌هایی تبدیل می‌کنه که همه بین ۰ و ۱ان و جمعشون ۱ می‌شه.",
      },
      {
        term: "Context Window",
        def: "حداکثر تعداد توکن‌هایی که مدل تو یه لحظه می‌تونه ببینه؛ شامل system prompt، تاریخچهٔ مکالمه، سندها و خروجی ابزارها هم می‌شه.",
      },
      {
        term: "Temperature",
        def: "یه تنظیم موقع تولید متن که توزیع احتمال رو تیزتر یا پهن‌تر می‌کنه؛ پایین = قابل‌پیش‌بینی‌تر، بالا = متنوع‌تر و خلاق‌تر (و ریسکی‌تر).",
      },
      {
        term: "Quantization (کوانتیزیشن)",
        def: "ذخیرهٔ وزن‌ها با بیت کمتر (مثل INT8 یا INT4) تا حجم و مصرف حافظه کم بشه؛ معمولاً با کمی افت دقت همراهه.",
      },
      {
        term: "Hallucination (توهم‌زنی)",
        def: "وقتی مدل با اطمینان چیزی می‌گه که غلطه یا پشتوانهٔ کافی نداره؛ معمولاً نتیجهٔ ترکیب اشتباه الگوها یا نبود اطلاعات درست تو پارامترها یا context ه.",
      },
    ],
  },
] as const;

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

export type BankContextWord = { word: string; weight: number };
export type BankSentence = {
  id: "finance" | "river";
  text: string;
  meaning: string;
  pole: "finance" | "river";
  context: BankContextWord[];
};

export const BANK_SENTENCES: BankSentence[] = [
  {
    id: "finance",
    text: "I went to the bank to deposit money.",
    meaning: "💰 نهاد مالی (بانک)",
    pole: "finance",
    context: [
      { word: "deposit", weight: 60 },
      { word: "money", weight: 40 },
    ],
  },
  {
    id: "river",
    text: "I sat on the bank of the river.",
    meaning: "🏞️ کنار رودخانه",
    pole: "river",
    context: [
      { word: "river", weight: 65 },
      { word: "sat", weight: 35 },
    ],
  },
];

export const ATTN_TOKENS = [
  {
    id: "the1",
    text: "The",
    label: "The (1)",
    key: "یه حرف تعریف",
    query:
      "من یه حرف تعریفم و دنبال اینم که بفهمم به کدوم اسم اشاره می‌کنم؛ برای همین بیشتر به اسم‌ها توجه می‌کنم.",
  },
  {
    id: "animal",
    text: "animal",
    label: "animal",
    key: "یه موجود جاندار",
    query:
      "من یه اسمم و دنبال اینم که بفهمم چه اتفاقی برام افتاده یا چه ویژگی‌ای دارم؛ دنبال فعل‌ها و صفت‌های مرتبط با خودم می‌گردم.",
  },
  {
    id: "didnt",
    text: "didn't",
    label: "didn't",
    key: "یه نفی",
    query:
      "من یه نفیم و دنبال اینم که بفهمم چه فعلی نفی شده و چه کسی اون کار رو انجام نداده.",
  },
  {
    id: "cross",
    text: "cross",
    label: "cross",
    key: "یه فعل (عبور کردن)",
    query:
      "من یه فعلم و دنبال اینم که بفهمم کی این کار رو انجام داده و کجا اتفاق افتاده.",
  },
  {
    id: "the2",
    text: "the",
    label: "the (2)",
    key: "یه حرف تعریف",
    query:
      "من یه حرف تعریفم و دنبال اینم که بفهمم به کدوم اسم اشاره می‌کنم؛ برای همین بیشتر به اسم‌ها توجه می‌کنم.",
  },
  {
    id: "street",
    text: "street",
    label: "street",
    key: "یه مکان",
    query:
      "من یه اسم مکانه‌م و دنبال اینم که بفهمم چه اتفاقی تو این مکان افتاده یا چه چیزی بهش مربوطه.",
  },
  {
    id: "because",
    text: "because",
    label: "because",
    key: "یه حرف ربط",
    query:
      "من یه حرف ربطم و دنبال اینم که دو بخش جمله رو به هم وصل کنم؛ دنبال علت و نتیجه می‌گردم.",
  },
  {
    id: "it",
    text: "it",
    label: "it",
    key: "یه ضمیر",
    query:
      "من یه ضمیرم و دنبال اینم که به چی اشاره می‌کنم. دنبال یه موجود جاندار می‌گردم که بتونه «خسته» بشه، نه یه مکان و نه یه فعل.",
  },
  {
    id: "was",
    text: "was",
    label: "was",
    key: "یه فعل کمکی",
    query:
      "من یه فعل کمکی‌ام و دنبال اینم که بفهمم چه کسی یا چیزی چه حالتی داشته.",
  },
  {
    id: "tired",
    text: "tired",
    label: "tired",
    key: "یه حالت (خستگی)",
    query:
      "من یه صفتم و دنبال اینم که بفهمم چه کسی یا چیزی خسته‌ست؛ دنبال یه موجود جاندار یا ضمیری که بهش اشاره کنه می‌گردم.",
  },
] as const;

export type AttnTokenId = (typeof ATTN_TOKENS)[number]["id"];

export const ATTN_MATRIX: Record<
  AttnTokenId,
  Partial<Record<AttnTokenId, number>>
> = {
  it: {
    animal: 72,
    tired: 10,
    street: 6,
    cross: 3,
    because: 3,
    didnt: 2,
    the1: 1,
    the2: 1,
    it: 1,
    was: 1,
  },
  animal: {
    it: 32,
    tired: 22,
    street: 15,
    cross: 10,
    the1: 7,
    animal: 6,
    because: 3,
    was: 2,
    didnt: 2,
    the2: 1,
  },
  tired: {
    it: 40,
    animal: 25,
    was: 15,
    because: 8,
    cross: 4,
    street: 3,
    the1: 2,
    didnt: 1,
    the2: 1,
    tired: 1,
  },
  street: {
    the2: 35,
    cross: 25,
    animal: 15,
    it: 10,
    because: 5,
    tired: 4,
    the1: 3,
    didnt: 1,
    was: 1,
    street: 1,
  },
  cross: {
    didnt: 40,
    street: 20,
    animal: 15,
    it: 10,
    because: 5,
    the2: 4,
    the1: 3,
    was: 1,
    tired: 1,
    cross: 1,
  },
  because: {
    it: 30,
    tired: 25,
    animal: 15,
    street: 10,
    was: 8,
    cross: 5,
    didnt: 3,
    the1: 2,
    the2: 1,
    because: 1,
  },
  didnt: {
    cross: 45,
    animal: 20,
    it: 10,
    was: 8,
    because: 5,
    street: 5,
    the1: 3,
    the2: 2,
    tired: 1,
    didnt: 1,
  },
  was: {
    tired: 40,
    it: 25,
    animal: 15,
    because: 5,
    cross: 5,
    street: 4,
    didnt: 2,
    the1: 2,
    the2: 1,
    was: 1,
  },
  the1: {
    animal: 53,
    street: 15,
    it: 10,
    cross: 8,
    tired: 5,
    because: 3,
    didnt: 2,
    the1: 2,
    was: 1,
    the2: 1,
  },
  the2: {
    street: 55,
    animal: 15,
    it: 10,
    cross: 10,
    tired: 4,
    because: 2,
    didnt: 1,
    the1: 1,
    was: 1,
    the2: 1,
  },
};

export const QKV_QUERY_IDS = [
  "it",
  "animal",
  "tired",
  "street",
  "cross",
] as const;

export function getAttentionRow(queryId: AttnTokenId) {
  const row = ATTN_MATRIX[queryId];
  return ATTN_TOKENS.map((token) => ({
    token,
    pct: row[token.id] ?? 0,
  }))
    .filter((item) => item.pct > 0)
    .sort((a, b) => b.pct - a.pct);
}

export const ORDER_A = ["dog", "bites", "man"] as const;
export const ORDER_B = ["man", "bites", "dog"] as const;

export const CTX_MESSAGES = [
  {
    role: "system",
    label: "System prompt",
    tokens: ["تو", "یه", "دستیار", "مفید", "باش"],
  },
  {
    role: "user",
    label: "کاربر — پیام ۱",
    tokens: ["سلام", "،", "من", "سارا", "هستم", "."],
  },
  {
    role: "user",
    label: "کاربر — پیام ۲",
    tokens: ["هوا", "خیلی", "خوبه", "،", "یه", "فیلم", "پیشنهاد", "بده", "."],
  },
  {
    role: "user",
    label: "کاربر — پیام جدید",
    tokens: ["راستی", "،", "اسم", "من", "چی", "بود", "؟"],
  },
] as const;

export const CTX_NAME_TOKEN = "سارا";
