import { AttentionDemo } from "@/components/AttentionDemo";
import { BankDemo } from "@/components/BankDemo";
import { CompareDemo } from "@/components/CompareDemo";
import { ContextWindowDemo } from "@/components/ContextWindowDemo";
import { EmbeddingScatter } from "@/components/EmbeddingScatter";
import { NextTokenDemo } from "@/components/NextTokenDemo";
import { OrderDemo } from "@/components/OrderDemo";
import { PipelineTrace } from "@/components/PipelineTrace";
import { SidebarToc } from "@/components/SidebarToc";
import { TokenizerDemo } from "@/components/TokenizerDemo";
import { TrainingPullDemo } from "@/components/TrainingPullDemo";
import { TrainingStepDemo } from "@/components/TrainingStepDemo";
import {
  Aside,
  BarRow,
  BridgeQuestion,
  Card,
  FlowArrow,
  FlowStep,
  InlineCode,
  Lead,
  Note,
  SectionHeading,
} from "@/components/ui";
import { QKV_ROWS } from "@/lib/content";

const ID_POINTS = [
  { label: "cat", value: "1", position: "10%" },
  { label: "dog", value: "2", position: "36%" },
  { label: "car", value: "3", position: "63%" },
  { label: "banana", value: "4", position: "90%" },
];

const SUMMARY_ITEMS = [
  ["۱.", "Tokenization", "text → tokens"],
  ["۲.", "Embedding", "token → vector"],
  ["۳.", "Transformer", "vectors → contextual representations"],
  ["۴.", "Attention", "هر token به tokenهای مرتبط توجه میکند"],
  ["۵.", "Training", "prediction → loss → backprop → update → تکرار میلیاردها بار"],
  ["۶.", "Generation", "context → probability → next token → تکرار"],
];

export default function Home() {
  return (
    <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-10 px-4 pb-24 sm:px-6 lg:px-8 xl:grid-cols-[minmax(0,1fr)_250px]">
      <main className="mx-auto w-full min-w-0 max-w-[780px]">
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
            ه. روی یه حجم خیلی زیاد متن آموزشش می‌دن تا یاد بگیره بر اساس متنی که
            تا الان دیده، چه تکه‌ای (یعنی چه{" "}
            <strong className="font-bold text-ink">توکنی</strong>) احتمالاً
            بعدیه. وقتی مدل جواب تولید می‌کنه، دقیقاً همین کار رو بارها و بارها
            پشت سرهم انجام می‌ده: یه توکن حدس می‌زنه، به متن اضافه‌اش می‌کنه، و
            دوباره برای توکن بعدی همین حدس رو تکرار می‌کنه.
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
          <NextTokenDemo />
        </div>

        <Note className="mt-4">
          این دقیقاً شبیه کاریه که مدل انجام می‌ده، با یه فرق: اینجا خودت گزینه
          رو انتخاب می‌کنی، ولی مدل واقعی بر اساس احتمالی که از دادهٔ آموزشی‌اش
          یاد گرفته، معمولاً گزینهٔ با بالاترین درصد (یا چیزی نزدیک بهش) رو
          خودش انتخاب می‌کنه — همون عددهایی که کنار هر گزینه می‌بینی، نسخهٔ
          ساده شدهٔ همین احتماله.
        </Note>

        <BridgeQuestion>
          خب، فهمیدیم مدل همیشه داره «توکن بعدی» رو حدس می‌زنه. ولی این توکن
          دقیقاً چیه؟ همون کلمه‌ست؟ یا چیز دیگه‌ای؟
        </BridgeQuestion>

        {/* 1. Tokens */}
        <SectionHeading id="tokens">
          ۱. حالا بریم سراغ تکه‌ها: توکن دقیقاً چیه؟
        </SectionHeading>
        <Lead>
          مدل‌های زبانی مثل ChatGPT یا Claude متن رو کلمه به کلمه نمی‌خونن؛
          می‌شکننش به تکه‌های کوچیک‌تر به اسم{" "}
          <strong className="font-bold text-ink">توکن</strong>. هر توکن می‌تونه
          یه کلمهٔ کامل باشه، بخشی از یه کلمه، یا حتی یه علامت نگارشی. چیزی که
          تایپ می‌کنی رو پایین ببین که چطور تکه تکه می‌شه.
        </Lead>

        <div className="mt-5">
          <TokenizerDemo />
        </div>

        <Aside>
          این یه شبیه‌سازی آموزشی و ساده شده از الگوریتم تقسیم‌بندی توکن‌هاست
          (شبیه ایدهٔ <InlineCode>BPE</InlineCode> که تو GPT و خیلی مدل‌های دیگه
          استفاده می‌شه)، نه خروجی دقیق یه توکنایزر واقعی. هدف اینه که حس کنی
          چرا کلمات بلندتر و کلمات نادر، به چند توکن تقسیم می‌شن؛ ولی شماره و
          مرز دقیق توکن‌ها تو هر مدل واقعی می‌تونه فرق داشته باشه.
        </Aside>

        <div className="mt-5">
          <CompareDemo />
        </div>

        <p className="mt-8 text-[0.98rem] leading-loose text-ink/85">
          مدل مستقیماً با خود متنِ توکن‌ها (مثل <InlineCode>cat</InlineCode> یا{" "}
          <InlineCode>love</InlineCode>) کار نمی‌کنه. توکنایزر یه جدول از قبل
          آماده (vocabulary) داره و هر توکن توش یه شمارهٔ مخصوص به خودش داره —
          مثلاً:
        </p>

        <Card className="mt-4">
          <div className="divide-y divide-dashed divide-border">
            <div dir="ltr" className="py-2 text-start text-[0.95rem]">
              <InlineCode>&quot;I&quot;</InlineCode> → 42
            </div>
            <div dir="ltr" className="py-2 text-start text-[0.95rem]">
              <InlineCode>&quot; love&quot;</InlineCode> → 1837
            </div>
            <div dir="ltr" className="py-2 text-start text-[0.95rem]">
              <InlineCode>&quot; programming&quot;</InlineCode> → 9271
            </div>
          </div>
        </Card>

        <Aside>
          به این شماره می‌گن <strong className="font-bold">ID</strong> توکن، و
          تو توکنایزر واقعاً وجود داره. ولی نقشش فقط شبیه شمارهٔ پلاک یه خونه‌ست:
          آدرس رو مشخص می‌کنه و ویژگی‌ای از خود توکن نیست. مدل با خود این عدد
          محاسبه نمی‌کنه؛ ازش فقط برای پیدا کردن ردیف همون توکن تو جدول
          embedding استفاده می‌شه.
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
              <InlineCode>1837</InlineCode>
              <br />
              <span className="text-[0.78rem] font-normal text-muted">
                فقط آدرس ردیف
              </span>
            </FlowStep>
            <FlowArrow direction="left" className="hidden sm:inline" />
            <FlowArrow className="sm:hidden" />
            <FlowStep accent>
              ردیف ۱۸۳۷ جدول embedding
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
          پس ID یه آدرسه، نه یه معنا. ولی چرا نمی‌شه از خود این شماره به عنوان
          «مقدارِ» توکن استفاده کرد؟ چه مشکلی پیش میاد؟
        </BridgeQuestion>

        {/* 2. IDs */}
        <SectionHeading id="ids">
          ۲. چرا خود ID به درد محاسبه نمی‌خوره؟
        </SectionHeading>
        <Lead>
          یه آزمایش فکری: فرض کن مدل به جای این که ID رو فقط آدرس بدونه، خود
          شماره رو مقدار توکن بگیره. IDها فقط به ترتیب ثبت شدن تو جدول داده
          شدن؛ مثلاً (فقط برای مثال، با عددهای ساده) cat → 1، dog → 2، car → 3،
          banana → 4. اون وقت روی خط زیر، فاصلهٔ cat تا dog دقیقاً به اندازهٔ
          فاصلهٔ dog تا car می‌شه، در حالی که از نظر معنایی اصلاً این طور نیست.
          (تو یه توکنایزر واقعی عددها این قدر مرتب نیستن؛ مثلاً cat می‌تونه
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
                  className="absolute top-4 flex size-7 -translate-x-1/2 items-center justify-center rounded-full bg-accent text-xs font-bold text-white"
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
            با این عددها، فاصلهٔ cat↔dog و dog↔car هر دو دقیقاً «۱ واحد» می‌شه،
            اون هم فقط چون تو جدول پشت سرهم ثبت شدن، نه چون معنای شون به هم
            نزدیکه. برای همین مدل خود ID رو به عنوان مقدار به کار نمی‌بره و از
            ID فقط برای پیدا کردن ردیف توکن تو جدول embedding استفاده می‌کنه.
          </Note>
        </Card>

        {/* 3. Embeddings */}
        <SectionHeading id="embedding">
          ۳. راه حل: ID فقط آدرسه، محتوای ردیف یه Vector ه
        </SectionHeading>
        <Lead>
          تو مدل‌های واقعی ID فقط نقش آدرس رو داره. یه جدول بزرگ به اسم{" "}
          <strong className="font-bold text-ink">جدول embedding</strong> وجود
          داره که برای هر ID یه ردیف داره، و هر ردیف یه{" "}
          <strong className="font-bold text-ink">Vector</strong> ه — یعنی به جای
          یه شماره، یه لیست از چندتا عدد. مدل ردیف مربوط به ID رو از جدول
          می‌خونه و از اون به بعد فقط با همین Vector کار می‌کنه. مثلاً ردیف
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
            این عددها دستی تعیین نشدن؛ مدل تو فرآیند training خودش اون‌ها رو یاد
            می‌گیره. معمولاً هم نمی‌شه گفت «بُعد اول یعنی چقدر حیوونه» یا «بُعد
            دوم یعنی چقدر خوراکیه»؛ معنا تو الگوی کلی همهٔ بُعدها پخش شده، نه تو
            یه بُعد خاص.
          </Aside>
        </Card>

        <Card className="mt-4">
          <p className="text-[0.9rem] font-semibold text-ink">
            این اعداد برای کی معنی دارن؟
          </p>
          <p className="mt-2 text-[0.9rem] leading-loose text-muted">
            این اعداد (۰.۸، ۰.۲، ۰.۷...) برای ما آدم‌ها هیچ معنی‌ای ندارن —
            نمی‌تونی به ۰.۸ نگاه کنی و بفهمی «یعنی چقدر حیوونه». ولی دقیقاً
            همین اعداد، برای خودِ مدل، ابزار مدل برای فهمیدن کلمه و context
            هستن — یه جور «زبان داخلی» که فقط برای خودِ مدل معنی داره.
          </p>
          <div className="mt-3 divide-y divide-dashed divide-border">
            <div className="py-3 text-[0.9rem] leading-loose text-ink">
              🧠 <strong className="font-bold">مغز انسان:</strong> از بچگی، با
              دیدن و شنیدن بارها و بارها کلمهٔ «گربه» تو جمله‌های مختلف، یه
              ارتباطی بینشون پیدا می‌کنه. هیچ فرمول مشخص و روی کاغذآوردنی‌ای
              نداره؛ یه مکانیسم پیچیده تو نورون‌هاست که دقیقاً نمی‌دونیم چیه —
              ولی نتیجه‌اش اینه که «می‌فهمی».
            </div>
            <div className="py-3 text-[0.9rem] leading-loose text-ink">
              🤖 <strong className="font-bold">مدل زبانی:</strong> با دیدن
              میلیون‌ها جمله که کلمهٔ cat توشون به کار رفته، یه الگویی رو تو
              اعداد (پارامترهاش) شکل می‌ده. این الگو هم فرمول سادهٔ قابل نوشتنی
              نداره؛ پخش شده تو میلیاردها عدد که حتی سازنده‌هاش هم دقیق نمی‌دونن
              هر کدوم دقیقاً چی رو نشون می‌دن — ولی نتیجه کار می‌کنه.
            </div>
          </div>
          <Note className="mt-3">
            شباهت جالب اینجاست: نه مغز ما، نه مدل، هیچ کدوم یه فرمول صریح و
            قابل توضیح برای «معنی» ندارن. هر دو یه جور سیستم یادگیری از روی
            تجربه و کاربردن — فقط یکی شون تو نورون‌های بیولوژیک اتفاق می‌افته،
            اون یکی تو وزن‌های یه شبکهٔ مصنوعی.
          </Note>
        </Card>

        <Lead>
          حالا بیا همین Vectorها رو روی یه نمودار دوبعدی ببینیم (فقط برای این
          که قابل دیدن باشه؛ تو یه LLM واقعی این Vectorها صدها یا هزاران بُعد
          دارن):
        </Lead>

        <div className="mt-5">
          <EmbeddingScatter />
        </div>

        <Note className="mt-4">
          خلاصهٔ این بخش: <strong className="font-bold text-ink">Token</strong> →
          یه ID داره که فقط آدرس ردیفش تو جدول embedding ه و خودش معنایی نداره.{" "}
          <strong className="font-bold text-ink">Embedding</strong> یعنی خوندن
          ردیفِ اون ID از جدول؛ نتیجه یه{" "}
          <strong className="font-bold text-ink">Vector</strong> (یه لیست از
          اعداد) ه که تو طول آموزش مدل، طوری تنظیم می‌شه که کلمات هم معنا به هم
          نزدیک بیفتن. این یکی از پایه‌ای‌ترین ایده‌های داخل هر LLMه.
        </Note>

        <BridgeQuestion>
          خب، فهمیدیم که cat و dog باید در فضای vector به هم نزدیک باشن. ولی این
          نزدیکی از کجا میاد؟ مدل از کجا «می‌فهمه» که دو تا کلمه باید شبیه هم
          باشن؟
        </BridgeQuestion>

        {/* 4. Distributional semantics */}
        <SectionHeading id="distributional">
          ۴. چرا این embeddingها اصلاً این قدر جالبن؟
        </SectionHeading>
        <Lead>
          ایدهٔ اصلی ساده‌ست:{" "}
          <strong className="font-bold text-ink">
            کلمه‌ای که تو contextهای مشابه (یعنی کلمه‌های اطرافِ مشابه) ظاهر
            می‌شه، احتمالاً معنای مشابهی داره.
          </strong>{" "}
          اگه مدل بارها جمله‌هایی ببینه که cat و dog تو جایگاه‌های یکسانی هستن
          (قبل از «eats» یا «sleeps»)، کم کم Vector شون به سمت هم حرکت می‌کنه —
          نه چون کسی به مدل گفته cat و dog حیوونن، بلکه چون تو داده همیشه کنار
          کلمات مشابه دیده شدن.
        </Lead>

        <div className="mt-5">
          <TrainingPullDemo />
        </div>

        <Aside>
          تو embeddingهای کلاسیک (مثل Word2Vec) حتی رابطه‌هایی مثل{" "}
          <InlineCode>king − man + woman ≈ queen</InlineCode> هم دیده می‌شد.
          این مثال مال embeddingهای قدیمی‌تره و نباید دقیقاً به داخل LLMهای
          امروزی تعمیمش بدیم، ولی ایدهٔ کلی «روابط معنایی تو فضای vector» هنوزم
          پابرجاست.
        </Aside>

        {/* 5. Contextual embeddings */}
        <SectionHeading id="contextual">
          ۵. ولی این فقط Word Embedding نیست
        </SectionHeading>
        <Lead>
          تو مدل‌های قدیمی‌تر، هر کلمه یه embedding{" "}
          <strong className="font-bold text-ink">ثابت</strong> داشت — هرجا اون
          کلمه رو می‌دیدی، تقریباً همون vector رو داشت. ولی یه کلمه می‌تونه بسته
          به جمله، معنای کاملاً متفاوتی داشته باشه.
        </Lead>

        <div className="mt-5">
          <BankDemo />
        </div>

        <Note className="mt-4">
          embedding اولیهٔ کلمهٔ <InlineCode>bank</InlineCode> تو هر دو جمله
          یکیه. ولی مدل باید بتونه بر اساس کلمه‌های اطرافش (یعنی context)، برای
          هر جمله یه Vector متفاوت بسازه. این دقیقاً همون کاریه که{" "}
          <strong className="font-bold text-ink">Attention</strong> انجام می‌ده.
        </Note>

        <Aside>
          از اینجا به بعد، به Vector ای که مدل تو هر مرحله از یه توکن داره
          می‌گیم <strong className="font-bold">بازنمایی (representation)</strong>.
          شروعش همون embedding ه، ولی بعد از هر مرحلهٔ پردازش (مثل Attention) به
          روز می‌شه و اطلاعات بیشتری از کلمه‌های اطراف توش جمع می‌شه. مثلاً
          بازنمایی <InlineCode>bank</InlineCode> بعد از Attention، تو جملهٔ اول
          به معنی «بانک» نزدیک می‌شه و تو جملهٔ دوم به معنی «کنار رودخانه».
        </Aside>

        <BridgeQuestion>
          خیلی خب، پس مدل باید بر اساس بقیهٔ جمله، معنای هر کلمه رو تنظیم کنه.
          ولی دقیقاً چطور مشخص می‌کنه که برای فهمیدن یک کلمه، باید به کدوم
          کلمه‌های دیگهٔ جمله «توجه» کنه؟
        </BridgeQuestion>

        {/* 6. Attention */}
        <SectionHeading id="attention">۶. Attention چیه؟</SectionHeading>
        <Lead>این جمله رو در نظر بگیر:</Lead>
        <div className="mt-5">
          <AttentionDemo />
        </div>

        {/* 7. QKV */}
        <SectionHeading id="qkv">
          ۷. پشت صحنهٔ Attention: Query، Key و Value
        </SectionHeading>
        <Lead>
          درصدهایی که بالا دیدی از یه محاسبهٔ سه مرحله‌ای میان. ایده‌ش شبیه گشتن
          تو یه کتابخونه‌ست: اول سؤالت رو مشخص می‌کنی، بعد برچسب کتاب‌ها رو با
          سؤالت مقایسه می‌کنی، و آخرش محتوای کتاب‌هایی رو می‌خونی که بیشتر به
          سؤالت می‌خورن.
        </Lead>

        <Card className="mt-5">
          <p className="text-[0.9rem] font-semibold text-ink">
            سه نقش، برای هر توکن
          </p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-surface-2 p-3 text-[0.84rem] leading-loose text-ink">
              <strong className="font-bold">Query (سؤال)</strong>
              <br />
              توکنی که داره بازنمایی‌ش به روز می‌شه می‌پرسه: «من چه نوع
              اطلاعاتی لازم دارم؟»
            </div>
            <div className="rounded-xl border border-border bg-surface-2 p-3 text-[0.84rem] leading-loose text-ink">
              <strong className="font-bold">Key (برچسب)</strong>
              <br />
              هر توکن یه برچسب داره که می‌گه: «من چه نوع اطلاعاتی دارم.»
            </div>
            <div className="rounded-xl border border-border bg-surface-2 p-3 text-[0.84rem] leading-loose text-ink">
              <strong className="font-bold">Value (محتوا)</strong>
              <br />
              اطلاعات واقعیِ هر توکن، که اگه انتخاب بشه تحویل داده می‌شه.
            </div>
          </div>
          <p className="mt-3 text-[0.82rem] leading-loose text-muted">
            هر توکن هر سه تا رو داره. هر سه از بازنمایی خودِ توکن ساخته می‌شن
            (با ضرب شدن تو سه ماتریس وزنِ جدا که تو training یاد گرفته شدن).
          </p>
        </Card>

        <Card className="mt-4">
          <p className="text-[0.82rem] font-semibold text-muted">
            ۱. سؤال (Query): «it» می‌پرسه
          </p>
          <Note className="mt-2 mb-4">
            من یه ضمیرم و دنبال اینم که به چی اشاره می‌کنم. دنبال یه موجود
            جاندار می‌گردم که بتونه «خسته» بشه، نه یه مکان و نه یه فعل.
          </Note>

          <p className="text-[0.82rem] font-semibold text-muted">
            ۲. مقایسه با برچسب‌ها (Key)
          </p>
          <p className="mt-2 mb-3 text-[0.9rem] leading-loose text-muted">
            مدل سؤال «it» رو با برچسب هر کلمه مقایسه می‌کنه. هرچی برچسب به سؤال
            نزدیک‌تر باشه، امتیازش بیشتره. بعد امتیازها به درصد تبدیل می‌شن،
            طوری که جمعشون ۱۰۰ بشه:
          </p>
          <div className="flex flex-col gap-2">
            {QKV_ROWS.map((row) => (
              <BarRow
                key={row.word}
                pct={row.pct}
                label={
                  <>
                    <b dir="ltr">{row.word}</b> — برچسب: {row.key}
                  </>
                }
              />
            ))}
          </div>

          <p className="mt-5 text-[0.82rem] font-semibold text-muted">
            ۳. ترکیب محتوا (Value)
          </p>
          <p className="mt-2 text-[0.9rem] leading-loose text-muted">
            بازنمایی جدیدِ «it» مخلوطی از Valueِ همهٔ کلمه‌هاست، به نسبت همین
            درصدها: ۷۲٪ از اطلاعات <InlineCode>animal</InlineCode>، ۱۰٪ از{" "}
            <InlineCode>tired</InlineCode> و همین طور تا آخر. نتیجه اینه که
            بازنمایی «it» حالا بیشترین اطلاعات رو از{" "}
            <InlineCode>animal</InlineCode> داره. یعنی مدل فهمیده «it» به animal
            اشاره می‌کنه، بدون این که کسی این رو بهش گفته باشه.
          </p>
        </Card>

        <Aside>
          برچسب‌های فارسیِ بالا (جاندار، مکان، فعل و ...) فقط برای فهمیدنِ ایده‌ن.
          تو واقعیت Query و Key و Value هر کدوم یه لیست از عدد هستن، و مدل خودش
          تو training یاد می‌گیره چه برچسبی بده. هیچ آدمی اون‌ها رو تعیین نکرده.
          مقایسه هم با ضرب داخلی دو Vector انجام می‌شه: هرچی دو Vector هم‌جهت‌تر
          باشن، امتیاز بالاتره.
        </Aside>

        <BridgeQuestion>
          خب، Attention به هر توکن کمک می‌کنه از توکن‌های مرتبط اطلاعات بگیره. ولی
          این مقایسه‌ها ترتیب کلمه‌ها رو نمی‌بینن. پس مدل از کجا می‌فهمه «سگ، مرد
          رو گاز گرفت» با «مرد، سگ رو گاز گرفت» فرق داره؟
        </BridgeQuestion>

        {/* 8. Position */}
        <SectionHeading id="position">
          ۸. چرا مدل به اطلاعات موقعیت نیاز داره؟
        </SectionHeading>
        <Lead>
          Attention هر توکن رو با همهٔ توکن‌های دیگه مقایسه می‌کنه، ولی تو این
          مقایسه فرقی نمی‌کنه کدوم توکن اول اومده و کدوم آخر. یعنی اگه فقط
          بازنمایی کلمه‌ها رو به مدل بدیم، این دو جمله برای مدل دقیقاً یکی‌ان:
          کلمه‌هاشون یکیه و فقط ترتیب شون فرق داره.
        </Lead>

        <div className="mt-5">
          <OrderDemo />
        </div>

        <Note className="mt-4">
          اطلاعات موقعیت چطور اضافه می‌شه؟ تو روش اولیه، یه Vector که فقط به
          جایگاه بستگی داره (مثلاً Vector جایگاه ۱ با Vector جایگاه ۳ فرق داره)
          به Vector هر توکن اضافه می‌شه. تو معماری‌های مدرن روشی به اسم{" "}
          <strong className="font-bold text-ink">RoPE</strong> (چرخش موقعیتی)
          رایجه که به جای جمع کردن، Vectorهای Query و Key رو بسته به جایگاه
          توکن می‌چرخونه.
        </Note>

        {/* 9. MLP */}
        <SectionHeading id="mlp">
          ۹. Feed-Forward Network (MLP) چیکار می‌کنه؟
        </SectionHeading>
        <Lead>
          بعد از Attention، بازنمایی هر token وارد یه شبکهٔ عصبی دیگه می‌شه که
          معمولاً بهش Feed-Forward Network یا MLP می‌گن. فرق نقش این دو مهمه:
        </Lead>

        <Card className="mt-5">
          <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:justify-center">
            <FlowStep>
              بازنمایی بعد از Attention
              <br />
              <span className="text-[0.78rem] font-normal text-muted">
                «به چی توجه کنم؟»
              </span>
            </FlowStep>
            <FlowArrow direction="left" className="hidden sm:inline" />
            <FlowArrow className="sm:hidden" />
            <FlowStep accent>
              MLP
              <br />
              <span className="text-[0.78rem] font-normal text-muted">
                «با این اطلاعات چیکار کنم؟»
              </span>
            </FlowStep>
            <FlowArrow direction="left" className="hidden sm:inline" />
            <FlowArrow className="sm:hidden" />
            <FlowStep>بازنمایی جدید</FlowStep>
          </div>
        </Card>

        <Aside>
          Attention بین tokenها ارتباط برقرار می‌کنه (اطلاعات رو بین کلمات جابه‌جا
          می‌کنه)، ولی MLP روی بازنمایی هر token، کاملاً مستقل و جداگانه، یه
          تبدیل ریاضی انجام می‌ده.
        </Aside>

        <BridgeQuestion>
          خب، الان Attention، MLP و اطلاعات موقعیت رو جدا جدا می‌شناسیم. ولی این
          تکه‌ها چطور کنار هم قرار می‌گیرن؟
        </BridgeQuestion>

        {/* 10. Transformer */}
        <SectionHeading id="transformer">
          ۱۰. کنار هم گذاشتن تکه‌ها: معماری Transformer
        </SectionHeading>
        <Lead>
          جواب، معماری‌ای به اسم{" "}
          <strong className="font-bold text-ink">Transformer</strong> ه که پایهٔ
          تقریباً همهٔ LLMهای امروزیه. خبر خوب اینه که هیچ تکهٔ ناشناخته‌ای تو
          دیاگرامش نیست و همه‌شون رو قبلاً جداگانه دیدی:
        </Lead>

        <Card className="mt-5">
          <div className="flex flex-col items-center gap-1.5">
            <FlowStep className="min-w-48">Tokens</FlowStep>
            <FlowArrow />
            <FlowStep className="min-w-48">Token Embeddings</FlowStep>
            <FlowArrow />
            <FlowStep className="min-w-48">+ Positional Information</FlowStep>
            <FlowArrow />
            <div className="relative my-2 w-full max-w-xs rounded-2xl border-[1.5px] border-dashed border-accent p-3.5 pt-5">
              <span className="absolute -top-2.5 end-3 rounded-full bg-accent px-2.5 py-0.5 text-[0.68rem] font-bold text-white">
                × چندین بار
              </span>
              <div className="flex flex-col gap-2">
                <div className="rounded-lg border border-border bg-surface-2 px-3 py-1.5 text-center text-[0.82rem] text-ink">
                  Self-Attention
                </div>
                <div className="rounded-lg border border-border bg-surface-2 px-3 py-1.5 text-center text-[0.82rem] text-ink">
                  Feed-Forward Network (MLP)
                </div>
                <div className="rounded-lg border border-border bg-surface-2 px-3 py-1.5 text-center text-[0.82rem] text-ink">
                  Normalization
                </div>
              </div>
            </div>
            <FlowArrow />
            <FlowStep className="min-w-48">بازنمایی‌های نهایی</FlowStep>
            <FlowArrow />
            <FlowStep accent className="min-w-48">
              Probability of next token
            </FlowStep>
          </div>
        </Card>

        <Card className="mt-4">
          <p className="text-[0.9rem] font-semibold text-ink">
            هر تیکه رو کجا دیدیم؟
          </p>
          <div className="mt-3 divide-y divide-dashed divide-border">
            <div className="py-2.5 text-[0.9rem] leading-loose text-ink">
              🧩 <strong className="font-bold">Tokens / Token Embeddings</strong> —
              همون چیزی که تو بخش «توکن» و «ID/Vector/Embedding» دیدیم.
            </div>
            <div className="py-2.5 text-[0.9rem] leading-loose text-ink">
              📍 <strong className="font-bold">+ Positional Information</strong> —
              همین چند قدم قبل: چون Embedding به تنهایی ترتیب کلمات رو نشون
              نمی‌داد.
            </div>
            <div className="py-2.5 text-[0.9rem] leading-loose text-ink">
              👀 <strong className="font-bold">Self-Attention</strong> — بخش «it
              → animal»: هر token به tokenهای مرتبط توجه می‌کنه.
            </div>
            <div className="py-2.5 text-[0.9rem] leading-loose text-ink">
              🔧 <strong className="font-bold">Feed-Forward Network</strong> —
              همین چند قدم قبل: روی بازنمایی هر token، جدا جدا، یه تبدیل انجام
              می‌ده.
            </div>
            <div className="py-2.5 text-[0.9rem] leading-loose text-ink">
              🎯 <strong className="font-bold">Probability of next token</strong> —
              نتیجهٔ نهایی، بعد از عبور از همهٔ این مراحل.
            </div>
          </div>
        </Card>

        <Aside>
          این بلاک (Attention + MLP) فقط یه بار اجرا نمی‌شه — ده‌ها یا صدها بار
          پشت سرهم تکرار می‌شه، و هر بار، بازنمایی هر token یه کم دقیق‌تر می‌شه.
        </Aside>

        <BridgeQuestion>
          خب، حالا یه معماری کامل داریم که می‌تونه متن رو پردازش کنه. ولی خود این
          معماری از کجا «یاد می‌گیره» چیکار کنه؟ این همه عدد (parameters) که
          داخلشن، از کجا میان؟
        </BridgeQuestion>

        {/* 11. Training */}
        <SectionHeading id="training">
          ۱۱. حالا موقع Training چه اتفاقی می‌افته؟
        </SectionHeading>
        <Lead>
          فرض کن دادهٔ آموزشی این جمله باشه:{" "}
          <InlineCode>The cat is sitting on the mat.</InlineCode> مدل بخشی از
          جمله رو می‌بینه (
          <InlineCode>The cat is sitting on the</InlineCode>) و باید حدس بزنه
          کلمهٔ بعدی چیه. جواب درست <InlineCode>mat</InlineCode>ه. اول‌ها مدل
          تقریباً هیچی بلد نیست — هر کلمه‌ای تقریباً به یه اندازه محتمله:
        </Lead>

        <div className="mt-5">
          <TrainingStepDemo />
        </div>

        <Note className="mt-4">
          این دقیقاً همون چرخهٔ{" "}
          <InlineCode>
            prediction → loss → gradient → update weights
          </InlineCode>
          ه. اینجا با چندتا کلیک شبیه‌سازی‌ش کردیم؛ تو واقعیت این چرخه میلیاردها
          بار، روی حجم عظیمی از داده، تکرار می‌شه.
        </Note>

        {/* 12. Learns */}
        <SectionHeading id="learns">
          ۱۲. مدل واقعاً «کلمهٔ بعدی» رو یاد می‌گیره
        </SectionHeading>
        <Lead>فرض کن مدل میلیون‌ها جمله مثل این‌ها دیده باشه:</Lead>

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
            حالا وقتی ازش می‌پرسی:
          </p>
          <div
            dir="ltr"
            className="mt-2 rounded-xl border border-border bg-surface-2 px-4 py-3 text-start text-[0.98rem] text-ink"
          >
            What is the capital of France?
          </div>
          <p className="mt-3 text-[0.9rem] leading-loose text-ink">
            مدل یه دیتابیس ساده نداره که توش بگرده{" "}
            <InlineCode>France → Paris</InlineCode>. وزن‌های شبکه (همون
            پارامترهایی که تو embedding، Attention و MLP لایه به لایه دیدیم) تو
            training طوری تنظیم شدن که وقتی ورودی دربارهٔ پایتخت فرانسه‌ست،
            احتمال <InlineCode>Paris</InlineCode> بالا بره.
          </p>
        </Card>

        <Note className="mt-4">
          البته این توضیح ساده شده‌ست؛ مدل‌های بزرگ می‌تونن الگوها و اطلاعات خیلی
          پیچیده‌تری رو تو پارامترهاشون رمزگذاری کنن.
        </Note>

        {/* 13. Parameters */}
        <SectionHeading id="parameters">۱۳. Parameters چیه؟</SectionHeading>
        <Lead>
          وقتی می‌گیم یه مدل X میلیارد parameter داره، یعنی شبکهٔ عصبی یه عالمه
          weight و bias قابل یادگیری داره. هر لایه تقریباً یه تبدیل مثل این انجام
          می‌ده:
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
        </Card>

        <Note className="mt-4">
          همهٔ این Wها و bها تو training یاد گرفته می‌شن. یعنی یه مدل بزرگ، در
          نهایت یه مجموعهٔ عظیم از همین اعداده — همون چیزی که تو بخش Transformer
          دیدی: هر لایه خودش میلیون‌ها تا از همین پارامترها رو داره، و یه مدل
          واقعی ده‌ها یا صدها لایه از این‌ها رو پشت سرهم داره.
        </Note>

        <BridgeQuestion>
          خب، الان همهٔ تیکه‌ها رو داریم: tokenization، embedding، attention،
          transformer، training، parameters. ولی چطور همهٔ این‌ها کنار هم یه
          تصویر کامل می‌سازن؟ و یه مدل تا کجا می‌تونه مکالمه رو به خاطر بسپاره؟
        </BridgeQuestion>

        {/* 14. Pipeline */}
        <SectionHeading id="pipeline">
          ۱۴. یه تصویر ذهنی خوب از کل ماجرا
        </SectionHeading>
        <Lead>
          حالا که همهٔ تیکه‌ها رو دیدی، بیا یه بار کامل دنبالشون کنیم:
        </Lead>

        <Card className="mt-5">
          <div className="flex flex-col items-center gap-1.5">
            <FlowStep className="min-w-48">TEXT</FlowStep>
            <FlowArrow />
            <FlowStep className="min-w-48">TOKENIZER</FlowStep>
            <FlowArrow />
            <FlowStep className="min-w-56">
              token IDs (آدرس ردیف‌ها تو جدول embedding)
            </FlowStep>
            <FlowArrow />
            <FlowStep className="min-w-48">EMBEDDING</FlowStep>
            <FlowArrow />
            <FlowStep className="min-w-56">VECTORS + Positional Info</FlowStep>
            <FlowArrow />
            <FlowStep className="min-w-56 border-dashed">
              Transformer (Attention + MLP) × چندین لایه
            </FlowStep>
            <FlowArrow />
            <FlowStep className="min-w-48">final vector</FlowStep>
            <FlowArrow />
            <FlowStep className="min-w-48">logits → probabilities</FlowStep>
            <FlowArrow />
            <FlowStep accent className="min-w-48">
              next token
            </FlowStep>
          </div>
          <PipelineTrace />
        </Card>

        <Note className="mt-4">
          <strong className="font-bold text-ink">logits</strong> یعنی امتیازهای
          خامِ مدل پیش از تبدیل‌شدن به احتمال؛ مدل بعد از این‌که به هر توکنِ
          ممکن یه امتیاز داد، با softmax اون‌ها رو به درصدهایی تبدیل می‌کنه که
          جمعشون ۱۰۰ می‌شه.
        </Note>

        {/* 15. Knowledge */}
        <SectionHeading id="knowledge">
          ۱۵. «دانش» تو یه LLM کجاست؟
        </SectionHeading>
        <Lead>این قسمت معمولاً سوءتفاهم ایجاد می‌کنه:</Lead>

        <Card className="mt-5">
          <div className="divide-y divide-dashed divide-border">
            <div className="py-3 text-[0.92rem] leading-loose text-ink">
              ❌ تصور غلط:{" "}
              <InlineCode>Knowledge → Database → Answer</InlineCode>
            </div>
            <div className="py-3 text-[0.92rem] leading-loose text-ink">
              ✅ واقعیت:{" "}
              <InlineCode>
                training data → optimization → billions of parameters → learned
                representations → next-token probabilities
              </InlineCode>
            </div>
          </div>
        </Card>

        <Note className="mt-4">
          یعنی دانش، به شکلی توزیع شده تو پارامترهای مدل رمزگذاری شده. به همین
          دلیله که نمی‌شه یه LLM رو مثل یه دیتابیس ساده پرس‌وجو کرد.
        </Note>

        {/* 16. Context window */}
        <SectionHeading id="context-window">
          ۱۶. Context Window چیه؟
        </SectionHeading>
        <Lead>
          مدل کل مکالمه رو یک جا تو ذهنش نگه نمی‌داره. فقط آخرین چند توکن رو
          می‌بینه و بقیه برای مدل وجود ندارن. به این بازه می‌گن{" "}
          <strong className="font-bold text-ink">پنجرهٔ context</strong> (Context
          Window)، یعنی مقدار متنی که مدل تو هر لحظه می‌تونه بخونه. تو مثال زیر
          هر کلمه رو یه توکن گرفتیم. اسلایدر رو جابه‌جا کن و ببین مدل کجا جواب
          رو از دست می‌ده:
        </Lead>

        <div className="mt-5">
          <ContextWindowDemo />
        </div>

        <Aside>
          تو مدل‌های واقعی پنجره خیلی بزرگ‌تره (از چند هزار تا صدها هزار توکن)،
          ولی مفهوم همونه: هر چی بیرون پنجره بمونه، برای مدل وجود نداره. اندازهٔ
          دقیقش به هر مدل بستگی داره.
        </Aside>

        <Note className="mt-4">
          یه نکتهٔ مهم: مدل خودش حافظه یا حالت پایدار نداره؛ در هر نوبت، برنامه
          (یا API) کل مکالمهٔ داخل پنجره رو دوباره به مدل می‌فرسته. به همین دلیل
          وقتی پنجره پر می‌شه، پیام‌های قدیمی‌تر از context حذف می‌شن.
        </Note>

        {/* 17. Meaning */}
        <SectionHeading id="understanding">
          ۱۷. مدل از کجا «معنی» رو می‌فهمه؟
        </SectionHeading>
        <Lead>
          این سؤال عمیق‌تره. مدل به معنای انسانیِ «آگاهی» یا «درک کردن» نداره.
          ولی تو فضای پُربُعدی خودش، بازنمایی‌هایی می‌سازه که روابط خیلی پیچیده‌ای
          رو رمزگذاری می‌کنن. مثلاً بازنمایی‌های{" "}
          <InlineCode>cat, dog, animal, pet, veterinarian, food</InlineCode> تو
          فضای خاصی قرار می‌گیرن که روابط معنایی رو منعکس می‌کنه. و Attention
          اجازه می‌ده این بازنمایی‌ها بسته به context با هم تعامل داشته باشن. از
          ترکیب این دو، رفتاری پیچیده پدید میاد که از بیرون شبیه «فهمیدن» به نظر
          می‌رسه.
        </Lead>

        {/* Summary */}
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
          LLM تو ساده‌ترین تعریف، یه شبکهٔ عصبی Transformer بزرگه که با دیدن حجم
          عظیمی از متن، پارامترهاش رو طوری یاد می‌گیره که بتونه توکن بعدی رو
          پیش‌بینی کنه. Embeddingها متن رو به فضای عددی می‌برن، Attention روابط
          context رو استخراج می‌کنه، و لایه‌های Transformer این بازنمایی‌ها رو
          بارها به روز می‌کنن.
        </Note>

        <p className="mt-8 text-center text-base font-bold text-accent">
          🎉 همین جا کل اسکلت یه LLM رو، قدم به قدم و با دست خودت، ساختی.
        </p>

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
          · سورس‌کد روی{" "}
          <a
            href="https://github.com/ehsanmmd"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-ink transition-colors hover:text-accent"
          >
            گیت‌هاب
          </a>
        </footer>
      </main>

      <SidebarToc />
    </div>
  );
}
