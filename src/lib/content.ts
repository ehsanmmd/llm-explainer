import type { Lang } from "./format";

export type { Lang };

export const SECTION_IDS = [
  "intro",
  "tokens",
  "ids",
  "embedding",
  "distributional",
  "contextual",
  "attention",
  "qkv",
  "position",
  "mlp",
  "transformer",
  "training",
  "learns",
  "parameters",
  "pipeline",
  "knowledge",
  "context-window",
  "understanding",
  "summary",
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export type Section = {
  id: SectionId;
  label: string;
};

export const SECTIONS: Record<Lang, readonly Section[]> = {
  fa: [
    { id: "intro", label: "مقدمه: LLM چیست؟" },
    { id: "tokens", label: "۱. توکن چیست؟" },
    { id: "ids", label: "۲. چرا ID کافی نیست؟" },
    { id: "embedding", label: "۳. Embedding و Vector" },
    { id: "distributional", label: "۴. معنا از کجا می آید؟" },
    { id: "contextual", label: "۵. Embedding وابسته به Context" },
    { id: "attention", label: "۶. Attention چیست؟" },
    { id: "qkv", label: "۷. Query، Key و Value" },
    { id: "position", label: "۸. اطلاعات موقعیت" },
    { id: "mlp", label: "۹. Feed-Forward Network" },
    { id: "transformer", label: "۱۰. معماری Transformer" },
    { id: "training", label: "۱۱. Training" },
    { id: "learns", label: "۱۲. مدل چه چیزی یاد می گیرد؟" },
    { id: "parameters", label: "۱۳. Parameters" },
    { id: "pipeline", label: "۱۴. تصویر کامل" },
    { id: "knowledge", label: "۱۵. دانش کجاست؟" },
    { id: "context-window", label: "۱۶. Context Window" },
    { id: "understanding", label: "۱۷. مدل معنی را می فهمد؟" },
    { id: "summary", label: "خلاصه در ۶ مفهوم" },
  ],
  en: [
    { id: "intro", label: "Intro: what is an LLM?" },
    { id: "tokens", label: "1. What’s a token?" },
    { id: "ids", label: "2. Why an ID isn’t enough" },
    { id: "embedding", label: "3. Embeddings and vectors" },
    { id: "distributional", label: "4. Where does meaning come from?" },
    { id: "contextual", label: "5. Context-dependent embeddings" },
    { id: "attention", label: "6. What’s Attention?" },
    { id: "qkv", label: "7. Query, Key, and Value" },
    { id: "position", label: "8. Positional information" },
    { id: "mlp", label: "9. Feed-Forward Network" },
    { id: "transformer", label: "10. Transformer architecture" },
    { id: "training", label: "11. Training" },
    { id: "learns", label: "12. What does the model learn?" },
    { id: "parameters", label: "13. Parameters" },
    { id: "pipeline", label: "14. The full picture" },
    { id: "knowledge", label: "15. Where does knowledge live?" },
    { id: "context-window", label: "16. Context Window" },
    { id: "understanding", label: "17. Does the model understand meaning?" },
    { id: "summary", label: "Summary in 6 concepts" },
  ],
};

function buildSectionLabels(lang: Lang) {
  return Object.fromEntries(
    SECTIONS[lang].map((section) => [section.id, section.label]),
  ) as Record<SectionId, string>;
}

export const SECTION_LABELS: Record<Lang, Record<SectionId, string>> = {
  fa: buildSectionLabels("fa"),
  en: buildSectionLabels("en"),
};

export type Part = {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  time: string;
  sectionIds: readonly SectionId[];
};

export const PARTS: Record<Lang, readonly Part[]> = {
  fa: [
    {
      id: "part-1",
      number: "۱",
      title: "از توکن تا توجه",
      shortTitle: "بخش ۱: از توکن تا توجه",
      description:
        "اول می بینیم متن چطور تکه تکه می شه، بعد چطور معنی ش تو فضای عددی پیدا می شه و آخرش می رسیم به Attention.",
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
        "اینجا سنگین ترین بخش ماجراست؛ ولی قدم به قدم می بینیم Attention از کجا وزن هاش رو می آره، ترتیب کلمه ها چطور حفظ می شه و MLP چیکار می کنه.",
      time: "حدود ۸ تا ۱۰ دقیقه",
      sectionIds: ["qkv", "position", "mlp", "transformer"],
    },
    {
      id: "part-3",
      number: "۳",
      title: "آموزش، پارامترها و استفاده",
      shortTitle: "بخش ۳: آموزش و استفاده",
      description:
        "حالا می بینیم مدل چطور یاد می گیره، دانش ش کجا ذخیره می شه، چرا حافظه نداره و چطور یه توکن رو یکی یکی می سازه.",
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
  ],
  en: [
    {
      id: "part-1",
      number: "1",
      title: "From tokens to attention",
      shortTitle: "Part 1: From tokens to attention",
      description:
        "First we’ll see how text gets chopped into pieces, then how its meaning shows up in number space, and finally we’ll get to Attention.",
      time: "About 8–10 minutes",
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
      number: "2",
      title: "Let’s go inside the Transformer",
      shortTitle: "Part 2: Inside the Transformer",
      description:
        "This is the heaviest part of the story, but step by step we’ll see where Attention gets its weights, how word order is preserved, and what the MLP does.",
      time: "About 8–10 minutes",
      sectionIds: ["qkv", "position", "mlp", "transformer"],
    },
    {
      id: "part-3",
      number: "3",
      title: "Training, parameters, and using the model",
      shortTitle: "Part 3: Training and using it",
      description:
        "Now we’ll see how the model learns, where its knowledge is stored, why it has no memory, and how it builds one token at a time.",
      time: "About 6–8 minutes",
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
  ],
};

export const GLOSSARY: Record<
  Lang,
  readonly {
    title: string;
    terms: readonly { term: string; def: string }[];
  }[]
> = {
  fa: [
    {
      title: "متن، توکن و معنی",
      terms: [
        {
          term: "توکن (Token)",
          def: "کوچیک ترین تیکه ای که مدل می خونه یا می سازه؛ می تونه یه کلمهٔ کامل باشه، بخشی از یه کلمه، یا حتی یه علامت.",
        },
        {
          term: "توکنایزر (Tokenizer)",
          def: "ابزاری که متن رو به توکن تبدیل می کنه و به هر توکن یه ID می ده.",
        },
        {
          term: "Embedding",
          def: "ردیفِ مربوط به هر توکن تو یه جدول بزرگ؛ یه لیست از عددها که بهش می گیم Vector.",
        },
        {
          term: "Representation (بازنمایی)",
          def: "Vector ای که مدل تو هر مرحله از پردازش برای یه توکن داره؛ اولش همون embedding ه، ولی بعد از Attention و MLP اطلاعات بیشتری توش جمع می شه.",
        },
      ],
    },
    {
      title: "داخل ترنسفورمر",
      terms: [
        {
          term: "Attention",
          def: "مکانیزمی که به هر توکن اجازه می ده بسته به context از اطلاعات توکن های مرتبط استفاده کنه.",
        },
        {
          term: "Query / Key / Value",
          def: "سه نقشی که مدل از بازنمایی هر توکن می سازه: Query می پرسه چی لازم دارم، Key می گه چی دارم، Value محتواییه که اگه انتخاب بشه منتقل می شه.",
        },
        {
          term: "Multi-head Attention",
          def: "چند Attention موازی که هر کدوم یه جور به جمله نگاه می کنه؛ نتیجه شون آخرش با هم ترکیب می شه.",
        },
        {
          term: "Positional Encoding",
          def: "اطلاعاتی که به مدل می گه هر توکن کجای جمله اومده؛ چون Attention به تنهایی ترتیب رو نمی فهمه.",
        },
        {
          term: "RoPE",
          def: "یه روش مدرن برای دادن اطلاعات موقعیت که به جای جمع کردن یه Vector، Query و Key رو بسته به جایگاه توکن می چرخونه.",
        },
        {
          term: "Residual Connection",
          def: "یه مسیر میان بر که ورودی هر لایه رو با خروجی ش جمع می کنه؛ کمک می کنه شبکه های خیلی عمیق راحت تر train بشن و اطلاعات قدیمی گم نشن.",
        },
        {
          term: "Normalization",
          def: "یه تنظیم که مقیاس عددها رو تو هر لایه متعادل نگه می داره تا training پایدارتر و سریع تر بشه.",
        },
        {
          term: "MLP / Feed-Forward",
          def: "یه شبکهٔ عصبی کوچیک که بعد از Attention، روی بازنمایی هر توکن جداگانه کار می کنه و الگوها و ویژگی های مفیدتر رو بیرون می کشه.",
        },
      ],
    },
    {
      title: "آموزش",
      terms: [
        {
          term: "Loss",
          def: "یه عدد که می گه مدل چقدر از جواب درست فاصله داره؛ training یعنی کم کردن همین عدد.",
        },
        {
          term: "Gradient",
          def: "جهت و مقدار تغییر هر وزن که به مدل می گه برای کمتر شدن loss، پارامترها رو به کدوم سمت ببره.",
        },
        {
          term: "Learning Rate",
          def: "اندازهٔ قدمی که موقع به روز کردن وزن ها برداشته می شه؛ خیلی کوچیک = کند، خیلی بزرگ = پرت و پلا.",
        },
        {
          term: "Parameters",
          def: "همون وزن ها و بایاس های یادگرفته شدهٔ مدل؛ تعدادشون اندازه و ظرفیت مدل رو مشخص می کنه.",
        },
        {
          term: "RLHF",
          def: "یه مرحلهٔ آموزش بعد از pretraining که با بازخورد انسانی به مدل یاد می دن جواب های مفیدتر و مطابق تر با خواستهٔ کاربر بده.",
        },
      ],
    },
    {
      title: "استفاده و تولید",
      terms: [
        {
          term: "Logits",
          def: "امتیازهای خام مدل برای همهٔ توکن های ممکن، قبل از این که به احتمال تبدیل بشن.",
        },
        {
          term: "Softmax",
          def: "یه تابع که امتیازهای خام (logits) رو به احتمال هایی تبدیل می کنه که همه بین ۰ و ۱ان و جمعشون ۱ می شه.",
        },
        {
          term: "Context Window",
          def: "حداکثر تعداد توکن هایی که مدل تو یه لحظه می تونه ببینه؛ شامل system prompt، تاریخچهٔ مکالمه، سندها و خروجی ابزارها هم می شه.",
        },
        {
          term: "Temperature",
          def: "یه تنظیم موقع تولید متن که توزیع احتمال رو تیزتر یا پهن تر می کنه؛ پایین = قابل پیش بینی تر، بالا = متنوع تر و خلاق تر (و ریسکی تر).",
        },
        {
          term: "Quantization (کوانتیزیشن)",
          def: "ذخیرهٔ وزن ها با بیت کمتر (مثل INT8 یا INT4) تا حجم و مصرف حافظه کم بشه؛ معمولاً با کمی افت دقت همراهه.",
        },
        {
          term: "Hallucination (توهم زنی)",
          def: "وقتی مدل با اطمینان چیزی می گه که غلطه یا پشتوانهٔ کافی نداره؛ معمولاً نتیجهٔ ترکیب اشتباه الگوها یا نبود اطلاعات درست تو پارامترها یا context ه.",
        },
      ],
    },
  ],
  en: [
    {
      title: "Text, tokens, and meaning",
      terms: [
        {
          term: "Token",
          def: "The smallest chunk the model reads or produces; it can be a whole word, part of a word, or even a punctuation mark.",
        },
        {
          term: "Tokenizer",
          def: "The tool that turns text into tokens and gives each token an ID.",
        },
        {
          term: "Embedding",
          def: "The row for each token in a big table; a list of numbers we call a vector.",
        },
        {
          term: "Representation",
          def: "The vector the model has for a token at any stage of processing; at first it’s just the embedding, but after Attention and MLP it gathers more information.",
        },
      ],
    },
    {
      title: "Inside the Transformer",
      terms: [
        {
          term: "Attention",
          def: "A mechanism that lets each token use information from related tokens depending on the context.",
        },
        {
          term: "Query / Key / Value",
          def: "Three roles the model builds from each token’s representation: Query asks what do I need, Key says what do I have, and Value is the content that gets passed along if selected.",
        },
        {
          term: "Multi-head Attention",
          def: "Several parallel Attentions, each looking at the sentence in a different way; their results get combined at the end.",
        },
        {
          term: "Positional Encoding",
          def: "Information that tells the model where each token showed up in the sentence, since Attention on its own doesn’t understand order.",
        },
        {
          term: "RoPE",
          def: "A modern way to give position info that rotates Query and Key depending on the token’s position instead of adding a position vector.",
        },
        {
          term: "Residual Connection",
          def: "A shortcut that adds a layer’s input to its output; it helps very deep networks train more easily and keeps old information from getting lost.",
        },
        {
          term: "Normalization",
          def: "An adjustment that keeps the scale of numbers balanced in every layer so training is more stable and faster.",
        },
        {
          term: "MLP / Feed-Forward",
          def: "A small neural network that runs after Attention on each token’s representation separately and pulls out more useful patterns and features.",
        },
      ],
    },
    {
      title: "Training",
      terms: [
        {
          term: "Loss",
          def: "A number that says how far the model’s prediction is from the correct answer; training means lowering that number.",
        },
        {
          term: "Gradient",
          def: "The direction and amount each weight should change — it tells the model which way to move the parameters to lower the loss.",
        },
        {
          term: "Learning Rate",
          def: "The step size taken when updating weights; too small = slow, too large = all over the place.",
        },
        {
          term: "Parameters",
          def: "The model’s learned weights and biases; their count shows the model’s size and capacity.",
        },
        {
          term: "RLHF",
          def: "A training stage after pretraining where human feedback teaches the model to give more helpful answers that better match what the user wants.",
        },
      ],
    },
    {
      title: "Using and generating",
      terms: [
        {
          term: "Logits",
          def: "The model’s raw scores for every possible token before they’re turned into probabilities.",
        },
        {
          term: "Softmax",
          def: "A function that turns raw scores (logits) into probabilities between 0 and 1 that add up to 1.",
        },
        {
          term: "Context Window",
          def: "The maximum number of tokens the model can see at once; it also includes the system prompt, conversation history, documents, and tool outputs.",
        },
        {
          term: "Temperature",
          def: "A generation setting that makes the probability distribution sharper or flatter; low = more predictable, high = more varied and creative (and riskier).",
        },
        {
          term: "Quantization",
          def: "Storing weights with fewer bits (like INT8 or INT4) to cut size and memory use; usually comes with a small accuracy drop.",
        },
        {
          term: "Hallucination",
          def: "When the model confidently says something wrong or unsupported; usually from mixing up patterns or missing the right info in its parameters or context.",
        },
      ],
    },
  ],
};

export const TOKENIZER_PRESETS: Record<
  Lang,
  readonly { label: string; text: string }[]
> = {
  fa: [
    { label: "فارسی ساده", text: "سلام، حال شما چطور است؟" },
    { label: "انگلیسی ساده", text: "Tokenization is how language models read text." },
    { label: "کلمات بلند فارسی", text: "یادگیری ماشین و پردازش زبان طبیعی" },
    {
      label: "کلمات بلند انگلیسی",
      text: "unbelievable responsibility internationalization",
    },
  ],
  en: [
    { label: "Simple English", text: "Tokenization is how language models read text." },
    { label: "Simple Persian", text: "سلام، حال شما چطور است؟" },
    {
      label: "Long English words",
      text: "unbelievable responsibility internationalization",
    },
    { label: "Long Persian words", text: "یادگیری ماشین و پردازش زبان طبیعی" },
  ],
};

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

export type ContextWord = { word: string; weight: number };
export type ContextSentence = {
  id: "animal" | "computer";
  emoji: string;
  meaning: string;
  text: string;
  context: ContextWord[];
};

export const CONTEXT_SENTENCES: Record<Lang, readonly ContextSentence[]> = {
  fa: [
    {
      id: "animal",
      emoji: "🐭",
      meaning: "موشِ حیوان",
      text: "The mouse hid in its hole when the cat came home.",
      context: [
        { word: "hid", weight: 25 },
        { word: "hole", weight: 35 },
        { word: "cat", weight: 40 },
      ],
    },
    {
      id: "computer",
      emoji: "🖱️",
      meaning: "ماوسِ کامپیوتر",
      text: "Click the mouse button to open the menu.",
      context: [
        { word: "click", weight: 35 },
        { word: "button", weight: 40 },
        { word: "menu", weight: 25 },
      ],
    },
  ],
  en: [
    {
      id: "animal",
      emoji: "🐭",
      meaning: "animal mouse",
      text: "The mouse hid in its hole when the cat came home.",
      context: [
        { word: "hid", weight: 25 },
        { word: "hole", weight: 35 },
        { word: "cat", weight: 40 },
      ],
    },
    {
      id: "computer",
      emoji: "🖱️",
      meaning: "computer mouse",
      text: "Click the mouse button to open the menu.",
      context: [
        { word: "click", weight: 35 },
        { word: "button", weight: 40 },
        { word: "menu", weight: 25 },
      ],
    },
  ],
};

export const ATTN_TOKENS = [
  {
    id: "the1",
    text: "The",
    label: "The (1)",
    key: { fa: "یه حرف تعریف", en: "an article" },
    query: {
      fa: "من یه حرف تعریفم و دنبال اینم که بفهمم به کدوم اسم اشاره می کنم؛ برای همین بیشتر به اسم ها توجه می کنم.",
      en: "I’m an article, and I’m trying to figure out which noun I point to, so I pay more attention to nouns.",
    },
  },
  {
    id: "animal",
    text: "animal",
    label: "animal",
    key: { fa: "یه موجود جاندار", en: "a living creature" },
    query: {
      fa: "من یه اسمم و دنبال اینم که بفهمم چه اتفاقی برام افتاده یا چه ویژگی ای دارم؛ دنبال فعل ها و صفت های مرتبط با خودم می گردم.",
      en: "I’m a noun, and I’m trying to figure out what happened to me or what property I have; I look for verbs and adjectives related to me.",
    },
  },
  {
    id: "didnt",
    text: "didn't",
    label: "didn't",
    key: { fa: "یه نفی", en: "a negation" },
    query: {
      fa: "من یه نفیم و دنبال اینم که بفهمم چه فعلی نفی شده و چه کسی اون کار رو انجام نداده.",
      en: "I’m a negation, and I’m trying to figure out which verb is being negated and who didn’t do it.",
    },
  },
  {
    id: "cross",
    text: "cross",
    label: "cross",
    key: { fa: "یه فعل (عبور کردن)", en: "a verb (to cross)" },
    query: {
      fa: "من یه فعلم و دنبال اینم که بفهمم کی این کار رو انجام داده و کجا اتفاق افتاده.",
      en: "I’m a verb, and I’m trying to figure out who did this and where it happened.",
    },
  },
  {
    id: "the2",
    text: "the",
    label: "the (2)",
    key: { fa: "یه حرف تعریف", en: "an article" },
    query: {
      fa: "من یه حرف تعریفم و دنبال اینم که بفهمم به کدوم اسم اشاره می کنم؛ برای همین بیشتر به اسم ها توجه می کنم.",
      en: "I’m an article, and I’m trying to figure out which noun I point to, so I pay more attention to nouns.",
    },
  },
  {
    id: "street",
    text: "street",
    label: "street",
    key: { fa: "یه مکان", en: "a place" },
    query: {
      fa: "من یه اسم مکانه م و دنبال اینم که بفهمم چه اتفاقی تو این مکان افتاده یا چه چیزی بهش مربوطه.",
      en: "I’m a place noun, and I’m trying to figure out what happened in this place or what relates to it.",
    },
  },
  {
    id: "because",
    text: "because",
    label: "because",
    key: { fa: "یه حرف ربط", en: "a conjunction" },
    query: {
      fa: "من یه حرف ربطم و دنبال اینم که دو بخش جمله رو به هم وصل کنم؛ دنبال علت و نتیجه می گردم.",
      en: "I’m a conjunction, and I’m trying to connect two parts of the sentence; I look for a cause and a result.",
    },
  },
  {
    id: "it",
    text: "it",
    label: "it",
    key: { fa: "یه ضمیر", en: "a pronoun" },
    query: {
      fa: "من یه ضمیرم و دنبال اینم که به چی اشاره می کنم. دنبال یه موجود جاندار می گردم که بتونه «خسته» بشه، نه یه مکان و نه یه فعل.",
      en: "I’m a pronoun, and I’m trying to figure out what I refer to. I look for a living creature that can get “tired” — not a place and not a verb.",
    },
  },
  {
    id: "was",
    text: "was",
    label: "was",
    key: { fa: "یه فعل کمکی", en: "an auxiliary verb" },
    query: {
      fa: "من یه فعل کمکی ام و دنبال اینم که بفهمم چه کسی یا چیزی چه حالتی داشته.",
      en: "I’m an auxiliary verb, and I’m trying to figure out who or what was in some state.",
    },
  },
  {
    id: "tired",
    text: "tired",
    label: "tired",
    key: { fa: "یه حالت (خستگی)", en: "a state (tiredness)" },
    query: {
      fa: "من یه صفتم و دنبال اینم که بفهمم چه کسی یا چیزی خسته ست؛ دنبال یه موجود جاندار یا ضمیری که بهش اشاره کنه می گردم.",
      en: "I’m an adjective, and I’m trying to figure out who or what is tired; I look for a living creature or a pronoun that points to one.",
    },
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

export type CtxMessage = {
  role: "system" | "user";
  label: string;
  tokens: readonly string[];
};

export const CTX_MESSAGES: Record<Lang, readonly CtxMessage[]> = {
  fa: [
    {
      role: "system",
      label: "System prompt",
      tokens: ["تو", "یه", "دستیار", "مفید", "باش"],
    },
    {
      role: "user",
      label: "کاربر — پیام ۱",
      tokens: ["سلام", "،", "من", "آرش", "هستم", "."],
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
  ],
  en: [
    {
      role: "system",
      label: "System prompt",
      tokens: ["You", "are", "a", "helpful", "assistant"],
    },
    {
      role: "user",
      label: "User — message 1",
      tokens: ["Hi", ",", "I'm", "Arash", "."],
    },
    {
      role: "user",
      label: "User — message 2",
      tokens: [
        "The",
        "weather",
        "is",
        "nice",
        ".",
        "Suggest",
        "a",
        "movie",
        ".",
      ],
    },
    {
      role: "user",
      label: "User — new message",
      tokens: ["By", "the", "way", ",", "what", "was", "my", "name", "?"],
    },
  ],
};

export const CTX_NAME_TOKEN: Record<Lang, string> = {
  fa: "آرش",
  en: "Arash",
};
