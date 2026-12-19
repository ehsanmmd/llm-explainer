import { AttentionDemo } from "@/components/AttentionDemo";
import { ContextDemo } from "@/components/ContextDemo";
import { CompareDemo } from "@/components/CompareDemo";
import { ContextWindowDemo } from "@/components/ContextWindowDemo";
import { EmbeddingScatter } from "@/components/EmbeddingScatter";
import { Glossary } from "@/components/Glossary";
import { MlpDemo } from "@/components/MlpDemo";
import { NextTokenDemo } from "@/components/NextTokenDemo";
import { OrderDemo } from "@/components/OrderDemo";
import { ParametersDemo } from "@/components/ParametersDemo";
import { PipelineTrace } from "@/components/PipelineTrace";
import { QkvDemo } from "@/components/QkvDemo";
import { SectionFeedback } from "@/components/SectionFeedback";
import { TokenizerDemo } from "@/components/TokenizerDemo";
import { TrainingPullDemo } from "@/components/TrainingPullDemo";
import { TrainingStepDemo } from "@/components/TrainingStepDemo";
import { TransformerBlockDemo } from "@/components/TransformerBlockDemo";
import {
  Aside,
  BridgeQuestion,
  Card,
  FlowArrow,
  FlowStep,
  InlineCode,
  Lead,
  Note,
  PartDivider,
  Recap,
  SectionHeading,
} from "@/components/ui";
import { PARTS } from "@/lib/content";

const ID_POINTS = [
  { label: "cat", value: "1", position: "10%" },
  { label: "dog", value: "2", position: "36%" },
  { label: "car", value: "3", position: "63%" },
  { label: "banana", value: "4", position: "90%" },
];

const SUMMARY_ITEMS = [
  ["۱.", "Tokenization", "text → tokens → ID"],
  ["۲.", "Embedding + Position", "token → vector + اطلاعات موقعیت"],
  [
    "۳.",
    "Transformer",
    "Attention + MLP + Residual/Norm، ده ها بار تکرار",
  ],
  [
    "۴.",
    "Training",
    "prediction → loss → gradient → update با learning rate",
  ],
  ["۵.", "Parameters", "وزن های یادگرفته شده؛ دانش پخش شده، نه دیتابیس"],
  [
    "۶.",
    "Generation + Context",
    "پنجرهٔ محدود context → احتمال توکن بعدی → تکرار",
  ],
];

export function ExplainerFa() {
  return (
    <>
        {/* Intro */}
        <section id="intro" className="scroll-mt-24 pt-10 sm:pt-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-soft/60 px-3 py-1 text-xs font-bold text-accent">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            راهنمای تعاملی · از توکن تا ترنسفورمر
          </div>
          <h1 className="mt-4 text-3xl leading-[1.35] font-extrabold tracking-tight text-ink sm:text-[2.6rem]">
            اول از همه: LLM دقیقاً چیه؟
          </h1>
          <p className="mt-5 text-[1.02rem] leading-loose text-muted">
            یک LLM (مدل زبانی بزرگ) در اصل یه ماشینِ{" "}
            <strong className="font-bold text-ink">
              «حدس زدن تکهٔ بعدی»
            </strong>
            ه. روی یه حجم خیلی زیاد متن آموزشش می دن تا یاد بگیره بر اساس متنی که
            تا الان دیده، چه تکه ای (یعنی چه{" "}
            <strong className="font-bold text-ink">توکنی</strong>) احتمالاً
            بعدیه. وقتی مدل جواب تولید می کنه، دقیقاً همین کار رو بارها و بارها
            پشت سرهم انجام می ده: یه توکن حدس می زنه، به متن اضافه اش می کنه، و
            دوباره برای توکن بعدی همین حدس رو تکرار می کنه.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden className="size-1.5 rounded-full bg-accent" />
              ۱۷ بخش
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden className="size-1.5 rounded-full bg-accent" />
              حدود ۲۰ دقیقه مطالعه
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden className="size-1.5 rounded-full bg-accent" />
              بدون نیاز به ریاضیات سنگین
            </span>
          </div>
        </section>

        <div className="mt-8">
          <NextTokenDemo lang="fa" />
        </div>

        <Note className="mt-4">
          این دقیقاً شبیه کاریه که مدل انجام می ده، با یه فرق: اینجا خودت گزینه
          رو انتخاب می کنی، ولی مدل واقعی بر اساس احتمالی که از دادهٔ آموزشی اش
          یاد گرفته، معمولاً گزینهٔ با بالاترین درصد (یا چیزی نزدیک بهش) رو
          خودش انتخاب می کنه — همون عددهایی که کنار هر گزینه می بینی، نسخهٔ
          ساده شدهٔ همین احتماله.
        </Note>

        <PartDivider part={PARTS.fa[0]} lang="fa" />

        <BridgeQuestion>
          خب، فهمیدیم مدل همیشه داره «توکن بعدی» رو حدس می زنه. ولی این توکن
          دقیقاً چیه؟ همون کلمه ست؟ یا چیز دیگه ای؟
        </BridgeQuestion>

        {/* 1. Tokens */}
        <SectionHeading id="tokens">
          ۱. حالا بریم سراغ تکه ها: توکن دقیقاً چیه؟
        </SectionHeading>
        <Lead>
          مدل های زبانی مثل ChatGPT یا Claude متن رو کلمه به کلمه نمی خونن؛
          می شکننش به تکه های کوچیک تر به اسم{" "}
          <strong className="font-bold text-ink">توکن</strong>. هر توکن می تونه
          یه کلمهٔ کامل باشه، بخشی از یه کلمه، یا حتی یه علامت نگارشی. پایین یه
          متن بنویس و ببین یه توکنایزر واقعی چطور تکه تکه اش می کنه.
        </Lead>

        <div className="mt-5">
          <TokenizerDemo lang="fa" />
        </div>

        <Aside>
          این دمو یه شبیه سازی آموزشی نیست؛ یه توکنایزر واقعیه: از{" "}
          <InlineCode>o200k_base</InlineCode> استفاده می کنه، همون BPEای که تو
          مدل های جدیدتر OpenAI (مثل خانوادهٔ GPT-4o) به کار می ره. همهٔ محاسبات
          تو مرورگر خودت انجام می شه و متنت جایی فرستاده نمی شه. مدل های دیگه
          (Claude، Llama، Gemini و...) توکنایزر خودشون رو دارن؛ برای همین ممکنه
          همون جمله رو جور دیگه ای تکه تکه کنن.
        </Aside>

        <div className="mt-5">
          <CompareDemo lang="fa" />
        </div>

        <Note className="mt-4">
          همین موضوع تو فارسی مهم تره: یه جملهٔ فارسی ممکنه از معادل انگلیسی اش
          توکن بیشتری بگیره (تو مثال های بالا حدود ۱٫۳ تا ۱٫۴ برابر). این یعنی
          هزینهٔ بیشتر، سرعت کمتر و پر شدن سریع تر پنجرهٔ context.
        </Note>

        <p className="mt-8 text-[0.98rem] leading-loose text-ink/85">
          مدل مستقیماً با خود متنِ توکن ها (مثل <InlineCode>cat</InlineCode> یا{" "}
          <InlineCode>love</InlineCode>) کار نمی کنه. توکنایزر یه جدول از قبل
          آماده (vocabulary) داره و هر توکن توش یه شمارهٔ مخصوص به خودش داره —
          مثلاً تو همون توکنایزر <InlineCode>o200k_base</InlineCode>، جملهٔ{" "}
          <InlineCode>I love programming</InlineCode> این جوری شماره می گیره:
        </p>

        <Card className="mt-4">
          <div className="divide-y divide-dashed divide-border">
            <div dir="ltr" className="py-2 text-start text-[0.95rem]">
              <InlineCode>&quot;I&quot;</InlineCode> → 40
            </div>
            <div dir="ltr" className="py-2 text-start text-[0.95rem]">
              <InlineCode>&quot; love&quot;</InlineCode> → 3047
            </div>
            <div dir="ltr" className="py-2 text-start text-[0.95rem]">
              <InlineCode>&quot; programming&quot;</InlineCode> → 23238
            </div>
          </div>
        </Card>

        <Aside>
          به این شماره می گن <strong className="font-bold">ID</strong> توکن —
          همون عددهایی که تو دموی بالا زیر توکن ها دیدی. نقشش فقط شبیه
          شمارهٔ پلاک یه خونه ست: آدرس رو مشخص می کنه و ویژگی ای از خود توکن
          نیست. مدل با خود این عدد محاسبه نمی کنه؛ ازش فقط برای پیدا کردن ردیف
          همون توکن تو جدول embedding استفاده می شه.
        </Aside>

        <Card>
          <p className="mb-3 text-[0.9rem] font-semibold text-ink">
            مسیر یه توکن تا رسیدن به مدل
          </p>
          <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:justify-center">
            <FlowStep>
              توکن
              <br />
              <InlineCode>&quot; love&quot;</InlineCode>
            </FlowStep>
            <FlowArrow direction="left" className="hidden sm:inline" />
            <FlowArrow className="sm:hidden" />
            <FlowStep>
              ID
              <br />
              <InlineCode>3047</InlineCode>
              <br />
              <span className="text-[0.78rem] font-normal text-muted">
                فقط آدرس ردیف
              </span>
            </FlowStep>
            <FlowArrow direction="left" className="hidden sm:inline" />
            <FlowArrow className="sm:hidden" />
            <FlowStep accent>
              ردیف ۳۰۴۷ جدول embedding
              <br />
              <InlineCode>[0.12, −0.80, …]</InlineCode>
              <br />
              <span className="text-[0.78rem] font-normal text-muted">
                این همون Vector توکنه
              </span>
            </FlowStep>
          </div>
        </Card>

        <BridgeQuestion>
          پس ID یه آدرسه، نه یه معنا. ولی چرا نمی شه از خود این شماره به عنوان
          «مقدارِ» توکن استفاده کرد؟ چه مشکلی پیش میاد؟
        </BridgeQuestion>

        {/* 2. IDs */}
        <SectionFeedback sectionId="tokens" lang="fa" />

        <SectionHeading id="ids">
          ۲. چرا خود ID به درد محاسبه نمی خوره؟
        </SectionHeading>
        <Lead>
          یه آزمایش فکری: فرض کن مدل به جای این که ID رو فقط آدرس بدونه، خود
          شماره رو مقدار توکن بگیره. IDها فقط به ترتیب ثبت شدن تو جدول داده
          شدن؛ مثلاً (فقط برای مثال، با عددهای ساده) cat → 1، dog → 2، car → 3،
          banana → 4. اون وقت روی خط زیر، فاصلهٔ cat تا dog دقیقاً به اندازهٔ
          فاصلهٔ dog تا car می شه، در حالی که از نظر معنایی اصلاً این طور نیست.
          (تو یه توکنایزر واقعی عددها این قدر مرتب نیستن؛ مثلاً cat می تونه
          ۳۷۹۷ باشه و dog ۵۱۴۸.)
        </Lead>

        <Card className="mt-5">
          <p className="text-[0.9rem] font-semibold text-ink">
            اگه خود ID رو مقدار فرض کنیم (آزمایش فکری)
          </p>
          <div dir="ltr" className="relative mx-auto mt-6 h-20 max-w-lg">
            <div className="absolute inset-x-0 top-8 h-0.5 bg-border" />
            {ID_POINTS.map((point) => (
              <div key={point.label}>
                <span
                  style={{ insetInlineStart: point.position }}
                  className="absolute top-4 flex size-7 -translate-x-1/2 items-center justify-center rounded-full bg-accent text-xs font-bold text-on-accent"
                >
                  {point.value}
                </span>
                <span
                  style={{ insetInlineStart: point.position }}
                  className="absolute top-14 -translate-x-1/2 text-xs text-muted"
                >
                  {point.label}
                </span>
              </div>
            ))}
          </div>
          <Note className="mt-4">
            با این عددها، فاصلهٔ cat↔dog و dog↔car هر دو دقیقاً «۱ واحد» می شه،
            اون هم فقط چون تو جدول پشت سرهم ثبت شدن، نه چون معنای شون به هم
            نزدیکه. برای همین مدل خود ID رو به عنوان مقدار به کار نمی بره و از
            ID فقط برای پیدا کردن ردیف توکن تو جدول embedding استفاده می کنه.
          </Note>
        </Card>

        {/* 3. Embeddings */}
        <SectionFeedback sectionId="ids" lang="fa" />

        <SectionHeading id="embedding">
          ۳. راه حل: ID فقط آدرسه، محتوای ردیف یه Vector ه
        </SectionHeading>
        <Lead>
          تو مدل های واقعی ID فقط نقش آدرس رو داره. یه جدول بزرگ به اسم{" "}
          <strong className="font-bold text-ink">جدول embedding</strong> وجود
          داره که برای هر ID یه ردیف داره، و هر ردیف یه{" "}
          <strong className="font-bold text-ink">Vector</strong> ه — یعنی به جای
          یه شماره، یه لیست از چندتا عدد. مدل ردیف مربوط به ID رو از جدول
          می خونه و از اون به بعد فقط با همین Vector کار می کنه. مثلاً ردیف
          مربوط به cat:
        </Lead>

        <Card className="mt-5 text-center">
          <div
            dir="ltr"
            className="inline-block rounded-xl border border-border bg-surface-2 px-4 py-3 font-mono text-[1.02rem] text-ink"
          >
            cat = [0.8, 0.2, 0.7, 0.1, 0.9]
          </div>
          <Aside className="mt-4 mb-0 text-start">
            این عددها دستی تعیین نشدن؛ مدل تو فرآیند training خودش اون ها رو یاد
            می گیره. معمولاً هم نمی شه گفت «بُعد اول یعنی چقدر حیوونه» یا «بُعد
            دوم یعنی چقدر خوراکیه»؛ معنا تو الگوی کلی همهٔ بُعدها پخش شده، نه تو
            یه بُعد خاص.
          </Aside>
        </Card>

        <Card className="mt-4">
          <p className="text-[0.9rem] font-semibold text-ink">
            این اعداد برای کی معنی دارن؟
          </p>
          <p className="mt-2 text-[0.9rem] leading-loose text-muted">
            این اعداد (۰.۸، ۰.۲، ۰.۷...) برای ما آدم ها هیچ معنی ای ندارن —
            نمی تونی به ۰.۸ نگاه کنی و بفهمی «یعنی چقدر حیوونه». ولی دقیقاً
            همین اعداد، برای خودِ مدل، ابزار مدل برای فهمیدن کلمه و context
            هستن — یه جور «زبان داخلی» که فقط برای خودِ مدل معنی داره.
          </p>
          <div className="mt-3 divide-y divide-dashed divide-border">
            <div className="py-3 text-[0.9rem] leading-loose text-ink">
              🧠 <strong className="font-bold">مغز انسان:</strong> از بچگی، با
              دیدن و شنیدن بارها و بارها کلمهٔ «گربه» تو جمله های مختلف، یه
              ارتباطی بینشون پیدا می کنه. هیچ فرمول مشخص و روی کاغذآوردنی ای
              نداره؛ یه مکانیسم پیچیده تو نورون هاست که دقیقاً نمی دونیم چیه —
              ولی نتیجه اش اینه که «می فهمی».
            </div>
            <div className="py-3 text-[0.9rem] leading-loose text-ink">
              🤖 <strong className="font-bold">مدل زبانی:</strong> با دیدن
              میلیون ها جمله که کلمهٔ cat توشون به کار رفته، یه الگویی رو تو
              اعداد (پارامترهاش) شکل می ده. این الگو هم فرمول سادهٔ قابل نوشتنی
              نداره؛ پخش شده تو میلیاردها عدد که حتی سازنده هاش هم دقیق نمی دونن
              هر کدوم دقیقاً چی رو نشون می دن — ولی نتیجه کار می کنه.
            </div>
          </div>
          <Note className="mt-3">
            شباهت جالب اینجاست: نه مغز ما، نه مدل، هیچ کدوم یه فرمول صریح و
            قابل توضیح برای «معنی» ندارن. هر دو یه جور سیستم یادگیری از روی
            تجربه و کاربردن — فقط یکی شون تو نورون های بیولوژیک اتفاق می افته،
            اون یکی تو وزن های یه شبکهٔ مصنوعی.
          </Note>
        </Card>

        <Lead>
          حالا بیا همین Vectorها رو روی یه نمودار دوبعدی ببینیم (فقط برای این
          که قابل دیدن باشه؛ تو یه LLM واقعی این Vectorها صدها یا هزاران بُعد
          دارن):
        </Lead>

        <div className="mt-5">
          <EmbeddingScatter lang="fa" />
        </div>

        <Note className="mt-4">
          خلاصهٔ این بخش: <strong className="font-bold text-ink">Token</strong> →
          یه ID داره که فقط آدرس ردیفش تو جدول embedding ه و خودش معنایی نداره.{" "}
          <strong className="font-bold text-ink">Embedding</strong> یعنی خوندن
          ردیفِ اون ID از جدول؛ نتیجه یه{" "}
          <strong className="font-bold text-ink">Vector</strong> (یه لیست از
          اعداد) ه که تو طول آموزش مدل، طوری تنظیم می شه که کلمات هم معنا به هم
          نزدیک بیفتن. این یکی از پایه ای ترین ایده های داخل هر LLMه.
        </Note>

        <BridgeQuestion>
          خب، فهمیدیم که cat و dog باید در فضای vector به هم نزدیک باشن. ولی این
          نزدیکی از کجا میاد؟ مدل از کجا «می فهمه» که دو تا کلمه باید شبیه هم
          باشن؟
        </BridgeQuestion>

        {/* 4. Distributional semantics */}
        <SectionFeedback sectionId="embedding" lang="fa" />

        <SectionHeading id="distributional">
          ۴. چرا این embeddingها اصلاً این قدر جالبن؟
        </SectionHeading>
        <Lead>
          ایدهٔ اصلی ساده ست:{" "}
          <strong className="font-bold text-ink">
            کلمه ای که تو contextهای مشابه (یعنی کلمه های اطرافِ مشابه) ظاهر
            می شه، احتمالاً معنای مشابهی داره.
          </strong>{" "}
          اگه مدل بارها جمله هایی ببینه که cat و dog تو جایگاه های یکسانی هستن
          (قبل از «eats» یا «sleeps»)، کم کم Vector شون به سمت هم حرکت می کنه —
          نه چون کسی به مدل گفته cat و dog حیوونن، بلکه چون تو داده همیشه کنار
          کلمات مشابه دیده شدن.
        </Lead>

        <div className="mt-5">
          <TrainingPullDemo lang="fa" />
        </div>

        <Aside>
          تو embeddingهای کلاسیک (مثل Word2Vec) حتی رابطه هایی مثل{" "}
          <InlineCode>king − man + woman ≈ queen</InlineCode> هم دیده می شد.
          این مثال مال embeddingهای قدیمی تره و نباید دقیقاً به داخل LLMهای
          امروزی تعمیمش بدیم، ولی ایدهٔ کلی «روابط معنایی تو فضای vector» هنوزم
          پابرجاست.
        </Aside>

        {/* 5. Contextual embeddings */}
        <SectionFeedback sectionId="distributional" lang="fa" />

        <SectionHeading id="contextual">
          ۵. ولی این فقط Word Embedding نیست
        </SectionHeading>
        <Lead>
          تو مدل های قدیمی تر، هر کلمه یه embedding{" "}
          <strong className="font-bold text-ink">ثابت</strong> داشت — هرجا اون
          کلمه رو می دیدی، تقریباً همون vector رو داشت. ولی یه کلمه می تونه بسته
          به جمله، معنای کاملاً متفاوتی داشته باشه.
        </Lead>

        <div className="mt-5">
          <ContextDemo lang="fa" />
        </div>

        <Note className="mt-4">
          embedding اولیهٔ کلمهٔ <InlineCode>mouse</InlineCode> تو هر دو جمله
          یکیه. ولی مدل باید بتونه بر اساس کلمه های اطرافش (یعنی context)، برای
          هر جمله یه Vector متفاوت بسازه. این دقیقاً همون کاریه که{" "}
          <strong className="font-bold text-ink">Attention</strong> انجام می ده.
        </Note>

        <Aside>
          از اینجا به بعد، به Vector ای که مدل تو هر مرحله از یه توکن داره
          می گیم <strong className="font-bold">بازنمایی (representation)</strong>.
          شروعش همون embedding ه، ولی بعد از هر مرحلهٔ پردازش (مثل Attention) به
          روز می شه و اطلاعات بیشتری از کلمه های اطراف توش جمع می شه. مثلاً
          بازنمایی <InlineCode>mouse</InlineCode> بعد از Attention، تو جملهٔ
          اول به معنی «موشِ حیوان» نزدیک می شه و تو جملهٔ دوم به معنی «ماوسِ
          کامپیوتر».
        </Aside>

        <BridgeQuestion>
          خیلی خب، پس مدل باید بر اساس بقیهٔ جمله، معنای هر کلمه رو تنظیم کنه.
          ولی دقیقاً چطور مشخص می کنه که برای فهمیدن یک کلمه، باید به کدوم
          کلمه های دیگهٔ جمله «توجه» کنه؟
        </BridgeQuestion>

        {/* 6. Attention */}
        <SectionFeedback sectionId="contextual" lang="fa" />

        <SectionHeading id="attention">۶. Attention چیه؟</SectionHeading>
        <Lead>این جمله رو در نظر بگیر:</Lead>
        <div className="mt-5">
          <AttentionDemo lang="fa" />
        </div>

        <Note className="mt-4">
          اگه الان ذهنت گیر کرده که «این درصدها از کجا اومدن و مدل از کجا
          فهمید به چی توجه کنه؟» — کاملاً طبیعیه! نگران نباش؛ تو بخش بعدی
          (بخش ۷) قدم به قدم می بینیم این درصدها چطور از Query، Key و Value حساب
          می شن. اینجا فعلاً فقط می خوایم حسش کنیم که Attention چطوریه.
        </Note>

        <PartDivider part={PARTS.fa[1]} lang="fa" />

        {/* 7. QKV */}
        <SectionFeedback sectionId="attention" lang="fa" />

        <SectionHeading id="qkv">
          ۷. پشت صحنهٔ Attention: Query، Key و Value
        </SectionHeading>
        <Lead>
          همون درصدهایی که تو بخش قبل دیدی، از یه محاسبهٔ سه مرحله ای درمی آن.
          اسم این محاسبه QKV ه: Query، Key و Value. اولش سه تا حرف عجیب به نظر
          میاد، ولی ایده ش ساده ست: هر توکن همزمان سه نقش مختلف می گیره.
        </Lead>

        <Card className="mt-5">
          <p className="text-[0.9rem] font-semibold text-ink">
            چرا اصلاً Q، K و V؟ چرا همون embeddingها رو مستقیم مقایسه نمی کنیم؟
          </p>
          <p className="mt-2 text-[0.9rem] leading-loose text-muted">
            اگه فقط embeddingها رو مقایسه می کردیم، مدل فقط می تونست بگه «این
            دو تا کلمه شبیه ان». ولی برای فهمیدن یه جمله، مدل باید بتونه بپرسه
            «برای فهمیدن این توکن، به چه نوع اطلاعاتی نیاز دارم؟» و هر توکن هم
            بگه «من چه نوع اطلاعاتی دارم». این دوتا لزوماً یه چیز نیستن. برای
            همین مدل از بازنمایی هر توکن سه نسخهٔ جدا می سازه:
          </p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-surface-2 p-3 text-[0.84rem] leading-loose text-ink">
              <strong className="font-bold">Query (سؤال)</strong>
              <br />
              توکنی که داره بازنمایی ش به روز می شه می پرسه: «من چه نوع
              اطلاعاتی لازم دارم؟»
            </div>
            <div className="rounded-xl border border-border bg-surface-2 p-3 text-[0.84rem] leading-loose text-ink">
              <strong className="font-bold">Key (برچسب)</strong>
              <br />
              هر توکن یه برچسب داره که می گه: «من چه نوع اطلاعاتی دارم.»
            </div>
            <div className="rounded-xl border border-border bg-surface-2 p-3 text-[0.84rem] leading-loose text-ink">
              <strong className="font-bold">Value (محتوا)</strong>
              <br />
              اطلاعات واقعیِ هر توکن، که اگه انتخاب بشه تحویل داده می شه.
            </div>
          </div>
          <p className="mt-3 text-[0.82rem] leading-loose text-muted">
            هر توکن هر سه تا رو داره. هر سه از بازنمایی خودِ توکن ساخته می شن؛
            با سه ماتریس وزنِ جدا که مدل تو training یاد گرفته. (ماتریس وزن یعنی
            یه جدول از عددها که مدل با دیدن داده، خودش تنظیمش می کنه.)
          </p>
        </Card>

        <p className="mt-5 text-[0.92rem] leading-loose text-muted">
          حالا همون سه مرحله رو یه بار به شکل تعاملی ببین. یه Query انتخاب کن
          و نگاه کن چطور با Keyها مقایسه می شه و Valueها با چه نسبتی قاطی
          می شن:
        </p>

        <div className="mt-4">
          <QkvDemo lang="fa" />
        </div>

        <Aside>
          تو واقعیت Query و Key و Value هر کدوم یه لیست از عدد هستن، و مدل خودش
          تو training یاد می گیره چه الگوهایی رو برجسته کنه؛ هیچ آدمی اون ها رو
          تعیین نکرده. مقایسه هم با ضرب داخلی دو Vector انجام می شه: هرچی دو
          Vector هم جهت تر باشن، امتیاز بالاتره. بعد softmax اون امتیازها رو به
          وزن هایی تبدیل می کنه که جمعشون ۱ (یا همون ۱۰۰٪) ه.
        </Aside>

        <Recap lang="fa">
          Query می پرسه «چه چیزی لازم دارم؟»، Key می گه «چه چیزی دارم؟» و Value
          محتواییه که تحویل داده می شه؛ امتیاز هر کلمه هم از مقایسهٔ Query با
          Key اون کلمه درمی آد و با softmax به درصد تبدیل می شه.
        </Recap>

        <BridgeQuestion>
          خب، Attention به هر توکن کمک می کنه از توکن های مرتبط اطلاعات بگیره. ولی
          این مقایسه ها ترتیب کلمه ها رو نمی بینن. پس مدل از کجا می فهمه «سگ، مرد
          رو گاز گرفت» با «مرد، سگ رو گاز گرفت» فرق داره؟
        </BridgeQuestion>

        {/* 8. Position */}
        <SectionFeedback sectionId="qkv" lang="fa" />

        <SectionHeading id="position">
          ۸. چرا مدل به اطلاعات موقعیت نیاز داره؟
        </SectionHeading>
        <Lead>
          Attention یه نقطه ضعف داره: ترتیب کلمه ها رو به خودی خود نمی فهمه. اگه
          فقط embedding کلمه ها رو به مدل بدیم، «سگ، مرد رو گاز گرفت» و «مرد، سگ
          رو گاز گرفت» از نظر مدل فقط یه مجموعهٔ کلمه ان:{" "}
          <InlineCode>{"{dog, bites, man}"}</InlineCode>. یعنی مدل می فهمه چه
          کلمه هایی تو جمله هست، ولی نمی فهمه کی فاعله و کی مفعول.
        </Lead>

        <div className="mt-5">
          <OrderDemo lang="fa" />
        </div>

        <Card className="mt-4">
          <p className="text-[0.9rem] font-semibold text-ink">
            خب، موقعیت رو چطور به مدل می دیم؟
          </p>
          <p className="mt-2 text-[0.9rem] leading-loose text-muted">
            ساده ترین راه اینه که برای هر جایگاه یه Vector موقعیت بسازیم و اون رو
            به embedding همون توکن جمع کنیم. یعنی هر توکن علاوه بر «معنی»، یه
            «نشونهٔ جایگاه» هم با خودش داره.
          </p>
          <div className="mt-4 flex flex-col items-center gap-1.5 sm:flex-row sm:justify-center">
            <FlowStep>
              Embedding «سگ»
              <br />
              <InlineCode>[0.2, −0.4, …]</InlineCode>
            </FlowStep>
            <FlowArrow direction="left" className="hidden sm:inline" />
            <FlowArrow className="sm:hidden" />
            <FlowStep accent>
              + موقعیت ۱
              <br />
              <InlineCode>[0.0, 0.1, …]</InlineCode>
            </FlowStep>
            <FlowArrow direction="left" className="hidden sm:inline" />
            <FlowArrow className="sm:hidden" />
            <FlowStep>
              بردار جدید
              <br />
              <span className="text-[0.78rem] font-normal text-muted">
                معنی + موقعیت
              </span>
            </FlowStep>
          </div>
          <p className="mt-3 text-[0.82rem] leading-loose text-muted">
            این عددها فقط مثال ان. تو واقعیت، Vector موقعیت یا با یه فرمول ساخته
            می شه یا خود مدل تو training یادش می گیره.
          </p>
        </Card>

        <details className="mt-4 rounded-xl border border-border bg-surface px-4 py-3">
          <summary className="cursor-pointer list-none text-[0.86rem] font-bold text-ink [&::-webkit-details-marker]:hidden">
            اگه کنجکاوی: RoPE چیه و چرا این قدر رایجه؟
          </summary>
          <p className="mt-2 text-[0.86rem] leading-loose text-muted">
            RoPE (چرخش موقعیتی) یه روش مدرن تره. به جای این که یه Vector موقعیت
            به همه چیز جمع کنه، Query و Key هر توکن رو با یه زاویهٔ وابسته به
            جایگاه می چرخونه. نتیجه ش اینه که مدل می تونه فاصلهٔ نسبی کلمه ها رو
            بهتر بفهمه و تو contextهای طولانی تر معمولاً بهتر کار می کنه.
          </p>
        </details>

        <Recap lang="fa">
          Attention ترتیب رو به خودی خود نمی فهمه؛ برای همین قبل از ورود به
          Attention، به هر توکن یه نشونهٔ موقعیت می دیم. حالا «سگ مرد رو گاز
          گرفت» با «مرد سگ رو گاز گرفت» فرق می کنه.
        </Recap>

        {/* 9. MLP */}
        <SectionFeedback sectionId="position" lang="fa" />

        <SectionHeading id="mlp">
          ۹. Feed-Forward Network (MLP) چیکار می کنه؟
        </SectionHeading>
        <Lead>
          بعد از Attention، بازنمایی هر توکن وارد یه شبکهٔ عصبی کوچیک می شه که
          معمولاً بهش Feed-Forward Network یا MLP می گن. اگه Attention می پرسه
          «از کجا اطلاعات بگیرم؟»، MLP می پرسه «این اطلاعات رو چطور پردازش
          کنم؟»
        </Lead>

        <Card className="mt-5">
          <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:justify-center">
            <FlowStep>
              بازنمایی بعد از Attention
              <br />
              <span className="text-[0.78rem] font-normal text-muted">
                «اطلاعات رو جمع کن»
              </span>
            </FlowStep>
            <FlowArrow direction="left" className="hidden sm:inline" />
            <FlowArrow className="sm:hidden" />
            <FlowStep accent>
              MLP
              <br />
              <span className="text-[0.78rem] font-normal text-muted">
                «پردازشش کن»
              </span>
            </FlowStep>
            <FlowArrow direction="left" className="hidden sm:inline" />
            <FlowArrow className="sm:hidden" />
            <FlowStep>
              بازنمایی جدید
              <br />
              <span className="text-[0.78rem] font-normal text-muted">
                «آماده تر برای لایهٔ بعد»
              </span>
            </FlowStep>
          </div>
        </Card>

        <Card className="mt-4">
          <p className="text-[0.9rem] font-semibold text-ink">
            یه مثال ملموس تر
          </p>
          <p className="mt-2 text-[0.9rem] leading-loose text-muted">
            فرض کن تو جملهٔ «پایتخت فرانسه پاریسه»، بازنمایی کلمهٔ{" "}
            <InlineCode>France</InlineCode> بعد از Attention یه سری اطلاعات از
            «پایتخت» و «کشور» توش جمع شده. MLP این ویژگی ها رو با هم ترکیب
            می کنه و ویژگی های مرتبط با «پاریس» رو پررنگ تر می کنه تا مدل راحت تر
            بتونه توکن بعدی رو درست حدس بزنه.
          </p>
          <p className="mt-2 text-[0.82rem] leading-loose text-muted">
            البته این یه تصویر ساده شده ست؛ تو واقعیت این ویژگی ها اسم و برچسب
            تمیز و قابل خوندنی ندارن.
          </p>
        </Card>

        <div className="mt-4">
          <MlpDemo lang="fa" />
        </div>

        <Card className="mt-4">
          <p className="text-[0.9rem] font-semibold text-ink">
            غیرخطی سازی یعنی چی؟
          </p>
          <p className="mt-2 text-[0.9rem] leading-loose text-muted">
            اگه فقط ضرب و جمع وزن دار داشته باشیم (یعنی خطی)، هرچقدر هم لایه ها
            رو زیاد کنیم، باز هم معادل یه لایهٔ ساده ست؛ مدل نمی تونه رابطه های
            شرطی یا خمیده یاد بگیره. تابع غیرخطی مثل ReLU یه «کلید» اضافه
            می کنه: عددهای منفی رو صفر می کنه و عددهای مثبت رو رد می کنه. همین
            کلیدهای ساده باعث می شن مدل بتونه الگوهای پیچیده مثل «اگه این دو تا
            ویژگی با هم بودن، اون یکی رو فعال کن» رو یاد بگیره.
          </p>
        </Card>

        <Aside>
          Attention بین توکن ها ارتباط برقرار می کنه (اطلاعات رو بین کلمات جابه جا
          می کنه)، ولی MLP روی بازنمایی هر توکن، کاملاً مستقل و جداگانه، یه
          تبدیل غیرخطی انجام می ده. بعضی از پژوهش ها نشون می دن که بخش قابل توجهی
          از دانش مدل هم تو همین لایه های MLP ذخیره می شه.
        </Aside>

        <Recap lang="fa">
          Attention اطلاعات کلمه های مختلف رو کنار هم جمع می کنه، ولی MLP روی
          بازنمایی هر توکن، جداگانه، یه تبدیل غیرخطی انجام می ده: اول پهن ترش
          می کنه، بعد ویژگی های مهم رو فعال می کنه و آخرش دوباره جمع وجورش
          می کنه تا بازنمایی مفیدتری بسازه.
        </Recap>

        <BridgeQuestion>
          خب، الان Attention، MLP و اطلاعات موقعیت رو جدا جدا می شناسیم. ولی این
          تکه ها چطور کنار هم قرار می گیرن؟
        </BridgeQuestion>

        {/* 10. Transformer */}
        <SectionFeedback sectionId="mlp" lang="fa" />

        <SectionHeading id="transformer">
          ۱۰. کنار هم گذاشتن تکه ها: معماری Transformer
        </SectionHeading>
        <Lead>
          جواب، معماری ای به اسم{" "}
          <strong className="font-bold text-ink">Transformer</strong> ه که پایهٔ
          تقریباً همهٔ LLMهای امروزیه. خبر خوب اینه که هیچ تکهٔ ناشناخته ای تو
          دیاگرامش نیست و همه شون رو قبلاً جداگانه دیدی. اول نمای کلی رو ببین،
          بعد می ریم تو یه بلوک و از نزدیک می بینیم داخلش چه خبره.
        </Lead>

        <Card className="mt-5">
          <div className="flex flex-col items-center gap-1.5">
            <FlowStep className="min-w-48">Tokens</FlowStep>
            <FlowArrow />
            <FlowStep className="min-w-48">Token Embeddings</FlowStep>
            <FlowArrow />
            <FlowStep className="min-w-48">
              <span dir="ltr">+ Positional Information</span>
            </FlowStep>
            <FlowArrow />
            <div className="relative my-2 w-full max-w-xs rounded-2xl border-[1.5px] border-dashed border-accent p-3.5 pt-5">
              <span className="absolute -top-2.5 end-3 rounded-full bg-accent px-2.5 py-0.5 text-[0.68rem] font-bold text-on-accent">
                N بار تکرار
              </span>
              <div className="flex flex-col gap-2">
                <div className="rounded-lg border border-border bg-surface-2 px-3 py-1.5 text-center text-[0.82rem] text-ink">
                  یک بلوک Transformer
                </div>
                <p className="text-center text-[0.76rem] leading-relaxed text-muted">
                  Attention + MLP
                  <br />
                  با Residual و Normalization
                </p>
              </div>
            </div>
            <FlowArrow />
            <FlowStep className="min-w-48">بازنمایی های نهایی</FlowStep>
            <FlowArrow />
            <FlowStep accent className="min-w-48">
              Probability of next token
            </FlowStep>
          </div>
        </Card>

        <div className="mt-4">
          <TransformerBlockDemo lang="fa" />
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Card>
            <p className="text-[0.9rem] font-semibold text-ink">
              Residual Connection: چرا خروجی رو با ورودی جمع می کنیم؟
            </p>
            <p className="mt-2 text-[0.88rem] leading-loose text-muted">
              هر نیمهٔ بلوک یه مسیر میان بر داره: ورودی رو نگه می داره و با
              خروجی جمعش می کنه. اینجوری اگه Attention یا MLP چیزی رو خراب کرد،
              اطلاعات قبلی کامل از بین نمی ره. علاوه بر این، موقع training
              gradient راحت تر به لایه های پایین برمی گرده و شبکه های خیلی عمیق
              قابل train می شن.
            </p>
            <p className="mt-2 text-[0.82rem] leading-loose text-muted">
              به زبان ساده: «چیز جدید یاد بگیر، ولی چیزهای قبلی رو هم دور
              نریز.»
            </p>
          </Card>

          <Card>
            <p className="text-[0.9rem] font-semibold text-ink">
              Normalization: چرا عددها رو متعادل می کنیم؟
            </p>
            <p className="mt-2 text-[0.88rem] leading-loose text-muted">
              وقتی اطلاعات از ده ها لایه رد می شن، عددها می تونن خیلی بزرگ یا
              خیلی کوچیک بشن. نرمال سازی مقیاسشون رو متعادل نگه می داره تا
              محاسبه ها پایدار بمونن و training سریع تر و راحت تر پیش بره. این
              کار معنی اطلاعات رو عوض نمی کنه؛ فقط مقیاس عددها رو تنظیم می کنه.
            </p>
          </Card>
        </div>

        <Card className="mt-4">
          <p className="text-[0.9rem] font-semibold text-ink">
            Multi-Head Attention یعنی چند تا Attention موازی
          </p>
          <p className="mt-2 text-[0.9rem] leading-loose text-muted">
            به جای این که فقط یه Attention داشته باشیم، چند تا Attention موازی
            داریم که هر کدوم یه جور به جمله نگاه می کنن. مثلاً تو جملهٔ «سگ
            کوچیک مرد رو گاز گرفت»، یه head ممکنه بیشتر روی رابطهٔ فاعل و فعل
            تمرکز کنه، یکی روی «سگ کوچیک» و یکی روی این که «گاز گرفت» به چه
            کسی مربوطه. آخرش نتیجهٔ همهٔ headها با هم ترکیب می شه.
          </p>
          <p className="mt-2 text-[0.82rem] leading-loose text-muted">
            البته هیچ کس به headها نمی گه «تو مسئول فاعل و مفعولی». این نقش ها
            خودشون تو training شکل می گیرن و لزوماً به این تمیزی نیستن.
          </p>
        </Card>

        <details className="mt-4 rounded-xl border border-border bg-surface px-4 py-3">
          <summary className="cursor-pointer list-none text-[0.86rem] font-bold text-ink [&::-webkit-details-marker]:hidden">
            اگه کنجکاوی: لایه های اول و آخر چه فرقی دارن؟
          </summary>
          <p className="mt-2 text-[0.86rem] leading-loose text-muted">
            به طور خیلی تقریبی، لایه های اول بیشتر روی الگوهای محلی و ساختار
            جمله کار می کنن، لایه های میانی مفاهیم و رابطه های معنایی رو
            پررنگ تر می کنن و لایه های آخر بیشتر به چیزی نزدیک می شن که برای
            پیش بینی توکن بعدی لازمه. این یه تصویر کلیه، نه قانون دقیق؛ تو
            مدل های واقعی مرزها مبهمه و همه چیز به هم پیچیده ست.
          </p>
        </details>

        <Aside>
          هر بلوک فقط یه بار اجرا نمی شه؛ ده ها یا صدها بلوک پشت سر هم قرار
          می گیرن و هر کدوم بازنمایی ها رو یه کم دقیق تر می کنه. عمق بیشتر یعنی
          ظرفیت بیشتر برای یاد گرفتن الگوهای پیچیده، ولی هزینهٔ محاسبه و حافظه
          هم بیشتر می شه.
        </Aside>

        <Recap lang="fa">
          ترنسفورمر یه بلوک تکرارشونده ست: نرمال سازی → Attention → جمع با
          ورودی → نرمال سازی → MLP → جمع با ورودی. همین بلوک ده ها بار تکرار
          می شه و آخرش از بازنمایی نهایی، احتمال توکن بعدی ساخته می شه.
        </Recap>

        <PartDivider part={PARTS.fa[2]} lang="fa" />

        <BridgeQuestion>
          خب، حالا یه معماری کامل داریم که می تونه متن رو پردازش کنه. ولی خود این
          معماری از کجا «یاد می گیره» چیکار کنه؟ این همه عدد (parameters) که
          داخلشن، از کجا میان؟
        </BridgeQuestion>

        {/* 11. Training */}
        <SectionFeedback sectionId="transformer" lang="fa" />

        <SectionHeading id="training">
          ۱۱. حالا موقع Training چه اتفاقی می افته؟
        </SectionHeading>
        <Lead>
          فرض کن دادهٔ آموزشی این جمله باشه:{" "}
          <InlineCode>The cat is sitting on the mat.</InlineCode> مدل بخشی از
          جمله رو می بینه (
          <InlineCode>The cat is sitting on the</InlineCode>) و باید حدس بزنه
          کلمهٔ بعدی چیه. جواب درست <InlineCode>mat</InlineCode>ه. اوایل مدل
          تقریباً هیچی بلد نیست — هر کلمه ای تقریباً به یه اندازه محتمله:
        </Lead>

        <div className="mt-5">
          <TrainingStepDemo lang="fa" />
        </div>

        <Card className="mt-4">
          <p className="text-[0.9rem] font-semibold text-ink">
            چهار قدمی که تو دمو دیدی
          </p>
          <div className="mt-3 divide-y divide-dashed divide-border">
            <div className="flex gap-3 py-2.5">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[0.72rem] font-bold text-accent">
                ۱
              </span>
              <p className="text-[0.88rem] leading-loose text-muted">
                <strong className="font-bold text-ink">پیش بینی:</strong> مدل
                برای همهٔ توکن های ممکن یه احتمال می ده. اولش چون چیزی یاد
                نگرفته، احتمال ها تقریباً برابرن.
              </p>
            </div>
            <div className="flex gap-3 py-2.5">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[0.72rem] font-bold text-accent">
                ۲
              </span>
              <p className="text-[0.88rem] leading-loose text-muted">
                <strong className="font-bold text-ink">Loss:</strong> احتمال
                جواب درست با یه عدد مقایسه می شه. اگه احتمال جواب درست کم
                باشه، loss بالا می ره. برای همین می گیم training یعنی کم کردن
                loss.
              </p>
            </div>
            <div className="flex gap-3 py-2.5">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[0.72rem] font-bold text-accent">
                ۳
              </span>
              <p className="text-[0.88rem] leading-loose text-muted">
                <strong className="font-bold text-ink">Gradient:</strong> مدل
                حساب می کنه هر وزن باید به کدوم سمت و چه قدر تغییر کنه تا loss
                کمتر بشه. این جهت، برای میلیاردها پارامتر جداگانه حساب می شه.
              </p>
            </div>
            <div className="flex gap-3 py-2.5">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[0.72rem] font-bold text-accent">
                ۴
              </span>
              <p className="text-[0.88rem] leading-loose text-muted">
                <strong className="font-bold text-ink">آپدیت وزن ها:</strong>{" "}
                هر وزن یه قدم کوچیک در جهت gradient برداشته. اندازهٔ این قدم رو{" "}
                <strong className="font-bold text-ink">learning rate</strong>{" "}
                تعیین می کنه.
              </p>
            </div>
          </div>
        </Card>

        <Note className="mt-4">
          تو واقعیت، یه جملهٔ بلند فقط یه مثال آموزشی نیست: هر جای جمله یه مثال
          جداست. مثلاً از{" "}
          <InlineCode>The cat is sitting on the</InlineCode> باید{" "}
          <InlineCode>mat</InlineCode> رو حدس بزنه، و از{" "}
          <InlineCode>The cat is sitting on the mat</InlineCode> باید{" "}
          <InlineCode>.</InlineCode> رو. مدل معمولاً این مثال ها رو دسته دسته
          (batch) پردازش می کنه و همین چرخه میلیاردها بار، روی حجم عظیمی از
          داده، تکرار می شه.
        </Note>

        <Recap lang="fa">
          برای هر جای متن، مدل یه احتمال برای توکن بعدی می ده، با جواب درست
          مقایسه ش می کنه (loss)، gradient جهت اصلاح وزن ها رو حساب می کنه و
          learning rate اندازهٔ قدم رو تعیین می کنه؛ همین حلقه میلیاردها بار
          تکرار می شه.
        </Recap>

        {/* 12. Learns */}
        <SectionFeedback sectionId="training" lang="fa" />

        <SectionHeading id="learns">
          ۱۲. مدل واقعاً «کلمهٔ بعدی» رو یاد می گیره
        </SectionHeading>
        <Lead>فرض کن مدل میلیون ها جمله مثل این ها دیده باشه:</Lead>

        <Card className="mt-5">
          <div className="divide-y divide-dashed divide-border">
            {[
              ["Paris is the capital of ", "France"],
              ["Berlin is the capital of ", "Germany"],
              ["Tokyo is the capital of ", "Japan"],
            ].map(([before, country]) => (
              <div
                key={country}
                dir="ltr"
                className="py-2 text-start text-[0.95rem] leading-loose text-ink"
              >
                {before}
                <mark className="rounded bg-tok1 px-1 text-ink">
                  {country}
                </mark>
                .
              </div>
            ))}
          </div>
          <p className="mt-4 text-[0.9rem] leading-loose text-muted">
            حالا وقتی ازش می پرسی:
          </p>
          <div
            dir="ltr"
            className="mt-2 rounded-xl border border-border bg-surface-2 px-4 py-3 text-start text-[0.98rem] text-ink"
          >
            What is the capital of France?
          </div>
          <p className="mt-3 text-[0.9rem] leading-loose text-ink">
            مدل یه دیتابیس ساده نداره که توش بگرده{" "}
            <InlineCode>France → Paris</InlineCode>. وزن های شبکه (همون
            پارامترهایی که تو embedding، Attention و MLP لایه به لایه دیدیم) تو
            training طوری تنظیم شدن که وقتی ورودی دربارهٔ پایتخت فرانسه ست،
            احتمال <InlineCode>Paris</InlineCode> بالا بره.
          </p>
        </Card>

        <Note className="mt-4">
          البته این توضیح ساده شده ست؛ مدل های بزرگ می تونن الگوها و اطلاعات خیلی
          پیچیده تری رو تو پارامترهاشون رمزگذاری کنن.
        </Note>

        <Recap lang="fa">
          مدل یه دیتابیس از حقایق نیست؛ دانش ش تو وزن های شبکه پخش شده و همین
          باعث می شه گاهی جواب های به ظاهر منطقی ولی غلط بسازه (توهم زنی).
        </Recap>

        {/* 13. Parameters */}
        <SectionFeedback sectionId="learns" lang="fa" />

        <SectionHeading id="parameters">۱۳. Parameters چیه؟</SectionHeading>
        <Lead>
          وقتی می گیم یه مدل X میلیارد parameter داره، یعنی تو کل شبکه اش X
          میلیارد عدد قابل یادگیری هست: وزن ها (W) و بایاس ها (b). این عددها
          همون چیزهایی ان که تو training کم کم تنظیم می شن. هر لایه تقریباً یه
          تبدیل مثل این انجام می ده:
        </Lead>

        <Card className="mt-5 text-center">
          <div
            dir="ltr"
            className="inline-block rounded-xl border border-border bg-surface-2 px-5 py-3 font-mono text-[1.25rem] text-ink"
          >
            y = Wx + b
          </div>
          <p className="mt-3 text-[0.82rem] leading-loose text-muted">
            x = ورودی، W = ماتریس weightهای یادگرفته شده، b = bias، y = خروجی
          </p>
          <p className="mt-3 text-[0.88rem] leading-loose text-muted">
            مثلاً اگه ورودی یه Vector با ۴۰۹۶ عدد باشه و W یه ماتریس
            ۴۰۹۶×۴۰۹۶ باشه، همین یه ماتریس حدود ۱۶.۸ میلیون پارامتر داره. حالا
            تصور کن ده ها لایه و ده ها ماتریس از این دست داریم.
          </p>
        </Card>

        <Card className="mt-4">
          <p className="text-[0.9rem] font-semibold text-ink">
            پارامتر، توکن و context رو قاطی نکن
          </p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-surface-2 p-3 text-[0.84rem] leading-loose text-ink">
              <strong className="font-bold">Parameters</strong>
              <br />
              وزن ها و بایاس های یادگرفته شده. بعد از training ثابت می مونن و
              تعدادشون ظرفیت مدل رو نشون می ده.
            </div>
            <div className="rounded-xl border border-border bg-surface-2 p-3 text-[0.84rem] leading-loose text-ink">
              <strong className="font-bold">Tokens</strong>
              <br />
              تیکه های متن که مدل می خونه یا می سازه. ربطی به تعداد پارامترها
              ندارن.
            </div>
            <div className="rounded-xl border border-border bg-surface-2 p-3 text-[0.84rem] leading-loose text-ink">
              <strong className="font-bold">Context Window</strong>
              <br />
              حداکثر توکن هایی که مدل تو یه لحظه می بینه. حافظهٔ دائمی نیست.
            </div>
          </div>
        </Card>

        <div className="mt-4">
          <ParametersDemo lang="fa" />
        </div>

        <Note className="mt-4">
          همین حساب ساده دلیل اصلی اینه که چرا یه مدل ۷۰ میلیاردی با FP16
          حدود ۱۴۰ گیگابایت فقط برای وزن ها جا می خواد. برای کم کردن حجم،
          وزن ها رو با دقت کمتر ذخیره می کنن (quantization)؛ مثلاً INT8 یا
          INT4. حجم کم می شه، ولی معمولاً یه کم از دقت مدل هم کم می شه.
        </Note>

        <Recap lang="fa">
          پارامترها همون وزن ها و بایاس های یادگرفته شده ان؛ تعدادشون ظرفیت مدل
          رو مشخص می کنه، نه تعداد حقایق یا کلمه ها. حجم حافظهٔ لازم برای
          نگه داشتنشون هم تقریباً «تعداد پارامتر × بایت هر پارامتر»ه.
        </Recap>

        <BridgeQuestion>
          خب، الان همهٔ تیکه ها رو داریم: tokenization، embedding، attention،
          transformer، training، parameters. ولی چطور همهٔ این ها کنار هم یه
          تصویر کامل می سازن؟ و یه مدل تا کجا می تونه مکالمه رو به خاطر بسپاره؟
        </BridgeQuestion>

        {/* 14. Pipeline */}
        <SectionFeedback sectionId="parameters" lang="fa" />

        <SectionHeading id="pipeline">
          ۱۴. یه تصویر ذهنی خوب از کل ماجرا
        </SectionHeading>
        <Lead>
          حالا که همهٔ تیکه ها رو دیدی، بیا کل مسیر رو از متن تا توکن بعدی با
          یه مثال دنبال کنیم. هر مرحله رو با دکمهٔ «قدم بعدی» جلو ببر:
        </Lead>

        <Card className="mt-5">
          <PipelineTrace lang="fa" />
        </Card>

        <Note className="mt-4">
          نکتهٔ مهم: مدل تو هر بار فقط یه توکن جدید می سازه. بعد اون توکن به
          متن اضافه می شه و دفعهٔ بعد مدل کل متنِ تا اینجا رو (به عنوان context)
          می بینه. به همین دلیل تولید متن یه حلقهٔ تکراریه، نه یه یه باره
          جواب دادن.
        </Note>

        <Recap lang="fa">
          برای ساختن هر توکن، کل متنِ تا اینجا توکنایز می شه، از embedding و
          اطلاعات موقعیت رد می شه، از لایه های ترنسفورمر عبور می کنه، آخرین
          بردار به امتیاز همهٔ توکن های واژگان تبدیل می شه (logits)، با softmax
          به احتمال تبدیل می شه و یکی از اون ها انتخاب می شه؛ بعد همین حلقه
          دوباره تکرار می شه.
        </Recap>

        {/* 15. Knowledge */}
        <SectionFeedback sectionId="pipeline" lang="fa" />

        <SectionHeading id="knowledge">
          ۱۵. «دانش» تو یه LLM کجاست؟
        </SectionHeading>
        <Lead>
          وقتی مدل جواب می ده، اطلاعات رو از دو منبع کاملاً متفاوت می گیره. قاطی
          کردن این دو تا باعث خیلی از سوءتفاهم ها دربارهٔ LLMها می شه:
        </Lead>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Card>
            <p className="text-[0.9rem] font-semibold text-ink">
              🧠 دانش یادگرفته شده (تو پارامترها)
            </p>
            <ul className="mt-2 space-y-1.5 text-[0.88rem] leading-loose text-muted">
              <li>• از training میاد و تو وزن های مدل پخش شده.</li>
              <li>
                • تو یه جدول یا دیتابیس نیست که بشه توش یه ردیف پیدا کرد.
              </li>
              <li>
                • بعد از training ثابته؛ اطلاعات جدید بدون training یا context
                واردش نمی شه.
              </li>
              <li>• می تونه ناقص، قدیمی یا اشتباه باشه.</li>
            </ul>
          </Card>
          <Card>
            <p className="text-[0.9rem] font-semibold text-ink">
              📄 اطلاعات داخل context
            </p>
            <ul className="mt-2 space-y-1.5 text-[0.88rem] leading-loose text-muted">
              <li>
                • همون لحظه به مدل داده می شه: system prompt، سند، تاریخچه،
                خروجی ابزار.
              </li>
              <li>• فقط تا وقتی داخل پنجرهٔ context باشه دیده می شه.</li>
              <li>
                • می تونه جدیدترین و دقیق ترین اطلاعات رو به مدل بده.
              </li>
              <li>• اگه از پنجره بیرون بره، مدل دیگه نمی بینش.</li>
            </ul>
          </Card>
        </div>

        <Card className="mt-4">
          <p className="text-[0.9rem] font-semibold text-ink">
            یه مثال: پاریس از کجا میاد؟
          </p>
          <p className="mt-2 text-[0.9rem] leading-loose text-muted">
            وقتی می پرسی «پایتخت فرانسه کجاست؟»، مدل{" "}
            <InlineCode>Paris</InlineCode> رو از یه جدول درنمی آره. وزن ها تو
            training طوری تنظیم شدن که با دیدن این الگو، احتمال{" "}
            <InlineCode>Paris</InlineCode> بالا بره. ولی اگه ازش قیمت دلار
            امروز رو بپرسی، این اطلاعات تو وزن ها نیست (یا مال خیلی قبله)؛ مدل
            باید یا بگه نمی دونه، یا اطلاعاتش از context یا ابزار بهش برسه.
            وگرنه ممکنه یه جواب به ظاهر منطقی ولی غلط بسازه.
          </p>
        </Card>

        <Note className="mt-4">
          به همین دلیل مدل وقتی چیزی رو نمی دونه ولی باید جواب بده، ممکنه یه
          جواب روان ولی غلط بسازه؛ به این می گن توهم زنی (hallucination). این
          فقط برای اطلاعات جدید نیست؛ گاهی مدل الگوها رو اشتباه ترکیب می کنه یا
          چیزی رو با اطمینان اشتباه می گه.
        </Note>

        <Recap lang="fa">
          مدل دو منبع اطلاعات داره: دانش یادگرفته شده تو پارامترها (از training)
          و اطلاعاتی که تو context بهش داده می شه. دانش پارامتری تو دیتابیس یا
          جدول نیست؛ به همین دلیله که مدل می تونه روان و مطمئن جواب بده، حتی
          وقتی جوابش غلطه.
        </Recap>

        {/* 16. Context window */}
        <SectionFeedback sectionId="knowledge" lang="fa" />

        <SectionHeading id="context-window">
          ۱۶. Context Window چیه؟
        </SectionHeading>
        <Lead>
          مدل کل مکالمه رو تو یه حافظهٔ دائمی نگه نمی داره. هر بار فقط یه بازهٔ
          محدود از توکن ها رو می بینه که بهش می گن{" "}
          <strong className="font-bold text-ink">پنجرهٔ context</strong> (Context
          Window). این پنجره فقط متن کاربر نیست: system prompt، تاریخچهٔ مکالمه،
          سندها و خروجی ابزارها هم همه با هم تو همین بودجه حساب می شن. تو مثال
          زیر اسلایدر رو جابه جا کن و ببین کی اطلاعات از پنجره بیرون می افته:
        </Lead>

        <div className="mt-5">
          <ContextWindowDemo lang="fa" />
        </div>

        <Card className="mt-4">
          <p className="text-[0.9rem] font-semibold text-ink">
            چیزهایی که با هم تو پنجره جا می شن
          </p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-border bg-surface-2 p-3 text-[0.84rem] leading-loose text-ink">
              <strong className="font-bold">System prompt</strong>
              <br />
              دستورهای اولیه، مثل «مفید و مختصر جواب بده».
            </div>
            <div className="rounded-xl border border-border bg-surface-2 p-3 text-[0.84rem] leading-loose text-ink">
              <strong className="font-bold">تاریخچهٔ مکالمه</strong>
              <br />
              پیام های قبلی کاربر و مدل که برنامه دوباره می فرسته.
            </div>
            <div className="rounded-xl border border-border bg-surface-2 p-3 text-[0.84rem] leading-loose text-ink">
              <strong className="font-bold">سندها و خروجی ابزارها</strong>
              <br />
              متن هایی که برنامه ضمیمه می کنه یا نتیجهٔ جستجو و ابزارها.
            </div>
            <div className="rounded-xl border border-border bg-surface-2 p-3 text-[0.84rem] leading-loose text-ink">
              <strong className="font-bold">پیام فعلی</strong>
              <br />
              چیزی که همین الان از مدل پرسیده می شه.
            </div>
          </div>
        </Card>

        <Aside>
          تو مدل های واقعی پنجره خیلی بزرگ تره (از چند هزار تا صدها هزار توکن، و
          تو بعضی مدل ها بیشتر)، ولی مفهوم همونه: هر چی بیرون پنجره بمونه، برای
          مدل وجود نداره. اندازهٔ دقیقش به هر مدل بستگی داره.
        </Aside>

        <Note className="mt-4">
          یه نکتهٔ مهم: مدل خودش حافظه یا حالت پایدار نداره؛ در هر نوبت، برنامه
          (یا API) کل محتوای داخل پنجره رو دوباره به مدل می فرسته. وقتی پنجره پر
          می شه، برنامه باید تصمیم بگیره چی رو نگه داره و چی رو حذف یا خلاصه
          کنه. به همین دلیل خیلی از اپ ها تاریخچه رو خلاصه می کنن یا فقط
          بخش های لازم رو می فرستن.
        </Note>

        <Recap lang="fa">
          مدل حافظهٔ دائمی نداره؛ هر بار فقط توکن های داخل پنجرهٔ context رو
          می بینه — شامل system prompt، تاریخچه، سندها و خروجی ابزارها — و
          برنامه باید محتوای لازم رو دوباره براش بفرسته. هر چی از پنجره بیرون
          بره، برای مدل دیگه وجود نداره.
        </Recap>

        {/* 17. Meaning */}
        <SectionFeedback sectionId="context-window" lang="fa" />

        <SectionHeading id="understanding">
          ۱۷. مدل از کجا «معنی» رو می فهمه؟
        </SectionHeading>
        <Lead>
          «فهمیدن» یه کلمهٔ لغزنده ست. اگه منظورمون آگاهی یا تجربهٔ انسانی باشه،
          مدل اون رو نداره. ولی اگه منظورمون این باشه که مدل روابط بین چیزها رو
          بفهمه و بسته به موقعیت رفتار درست تری داشته باشه، این کار رو با چند
          مکانیزم انجام می ده:
        </Lead>

        <Card className="mt-5">
          <div className="divide-y divide-dashed divide-border">
            <div className="flex gap-3 py-3">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[0.72rem] font-bold text-accent">
                ۱
              </span>
              <p className="text-[0.88rem] leading-loose text-muted">
                <strong className="font-bold text-ink">
                  Embedding: معنی به شکل نزدیکی.
                </strong>{" "}
                کلمه هایی که تو متن های مشابه ظاهر می شن، معمولاً Vectorهای
                نزدیک تری می گیرن. مثلاً{" "}
                <InlineCode>cat</InlineCode> و <InlineCode>dog</InlineCode> به
                هم نزدیک ترن تا <InlineCode>cat</InlineCode> و{" "}
                <InlineCode>banana</InlineCode>.
              </p>
            </div>
            <div className="flex gap-3 py-3">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[0.72rem] font-bold text-accent">
                ۲
              </span>
              <p className="text-[0.88rem] leading-loose text-muted">
                <strong className="font-bold text-ink">
                  Attention: معنی به context وابسته می شه.
                </strong>{" "}
                کلمهٔ <InlineCode>mouse</InlineCode> تو «موشِ حیوان» و «ماوسِ
                کامپیوتر» بازنمایی متفاوتی می گیره، چون Attention اطلاعات
                کلمه های اطراف رو واردش می کنه.
              </p>
            </div>
            <div className="flex gap-3 py-3">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[0.72rem] font-bold text-accent">
                ۳
              </span>
              <p className="text-[0.88rem] leading-loose text-muted">
                <strong className="font-bold text-ink">
                  لایه ها: ترکیب ویژگی ها.
                </strong>{" "}
                Attention و MLP لایه به لایه ویژگی های ساده تر رو ترکیب می کنن و
                الگوهای انتزاعی تر می سازن؛ مثلاً رابطه ای مثل «پایتخت فرانسه»
                رو به <InlineCode>Paris</InlineCode> وصل می کنن.
              </p>
            </div>
          </div>
        </Card>

        <Note className="mt-4">
          این که دقیقاً کدوم عدد یا کدوم نورون چه معنایی داره لزوماً مشخص نیست؛
          بازنمایی ها توزیع شده ان و مدل خودش تو training یادشون گرفته. برای همین
          جمله هایی مثل «مدل این کلمه رو تو این نورون ذخیره کرده» معمولاً
          ساده سازی ان.
        </Note>

        <Aside>
          پس «فهمیدن» مدل یعنی چی؟ مدل معنی رو تجربه نمی کنه؛ ولی روابط آماری و
          معنایی رو تو بازنمایی ها و وزن هاش رمزگذاری می کنه و تو context ازشون
          استفاده می کنه. از بیرون، همین رفتار می تونه شبیه فهمیدن به نظر برسه،
          ولی با آگاهی انسانی یکی نیست.
        </Aside>

        <Recap lang="fa">
          معنی تو embeddingها، Attention و لایه های ترنسفورمر شکل می گیره؛ مدل
          آگاهی انسانی نداره، ولی روابط معنایی رو طوری رمزگذاری می کنه که
          رفتارش از بیرون شبیه فهمیدن به نظر برسه.
        </Recap>

        {/* Summary */}
        <SectionFeedback sectionId="understanding" lang="fa" />

        <SectionHeading id="summary">
          اگه بخوایم کل موضوع رو تو ۶ مفهوم خلاصه کنیم
        </SectionHeading>

        <Card className="mt-5">
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {SUMMARY_ITEMS.map(([num, title, body]) => (
              <div
                key={title}
                className="rounded-xl border border-border bg-surface-2 p-3 text-[0.84rem] leading-loose text-ink"
              >
                <span className="me-1 font-bold text-accent">{num}</span>
                <strong className="font-bold">{title}</strong>
                <br />
                {body}
              </div>
            ))}
          </div>
        </Card>

        <Note className="mt-4">
          LLM تو ساده ترین تعریف، یه شبکهٔ عصبی Transformer بزرگه که با دیدن حجم
          عظیمی از متن، پارامترهاش رو طوری یاد می گیره که بتونه توکن بعدی رو
          پیش بینی کنه. Embeddingها متن رو به فضای عددی می برن، Attention روابط
          context رو استخراج می کنه، لایه های Transformer بازنمایی ها رو بارها
          به روز می کنن و هنگام تولید، مدل فقط از پنجرهٔ محدود context استفاده
          می کنه.
        </Note>

        <Recap lang="fa">
          اگه بخوای یه جمله از همهٔ این راهنما یادت بمونه: LLM یه ماشین
          پیش بینی توکن بعده که دانشش تو وزن های یادگرفته شده پخش شده، فقط
          پنجرهٔ محدودی از context رو می بینه و توکن ها رو یکی یکی می سازه.
        </Recap>

        <Glossary lang="fa" />

        <footer className="mt-14 border-t border-border pt-6 text-center text-xs leading-loose text-muted">
          ساختهٔ{" "}
          <a
            href="https://ehsanmahmoudi.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-ink transition-colors hover:text-accent"
          >
            احسان محمودی
          </a>{" "}
          · سورس کد روی{" "}
          <a
            href="https://github.com/ehsanmmd/llm-explainer"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-ink transition-colors hover:text-accent"
          >
            گیت هاب
          </a>
        </footer>
    </>
  );
}
