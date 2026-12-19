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
  ["1.", "Tokenization", "text → tokens → ID"],
  ["2.", "Embedding + Position", "token → vector + position info"],
  [
    "3.",
    "Transformer",
    "Attention + MLP + Residual/Norm, repeated dozens of times",
  ],
  [
    "4.",
    "Training",
    "prediction → loss → gradient → update with learning rate",
  ],
  ["5.", "Parameters", "learned weights; knowledge spread out, not a database"],
  [
    "6.",
    "Generation + Context",
    "limited context window → next-token probability → repeat",
  ],
];

export function ExplainerEn() {
  return (
    <>
      {/* Intro */}
      <section id="intro" className="scroll-mt-24 pt-10 sm:pt-14">
        <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-soft/60 px-3 py-1 text-xs font-bold text-accent">
          <span aria-hidden className="size-1.5 rounded-full bg-accent" />
          Interactive guide · from tokens to Transformers
        </div>
        <h1 className="mt-4 text-3xl leading-[1.2] font-extrabold tracking-tight text-ink sm:text-[2.6rem]">
          First things first: what actually is an LLM?
        </h1>
        <p className="mt-5 text-[1.02rem] leading-loose text-muted">
          An LLM (large language model) is basically a{" "}
          <strong className="font-bold text-ink">next-piece guessing</strong>{" "}
          machine. It gets trained on a huge pile of text so it can learn to
          guess what piece — what{" "}
          <strong className="font-bold text-ink">token</strong> — probably comes
          next, based on the text it’s seen so far. When the model answers,
          that’s all it’s doing over and over again: it guesses a token, adds it
          to the text, and then repeats the whole thing for the next token.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            17 sections
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            about a 20 min read
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            no heavy math needed
          </span>
        </div>
      </section>

      <div className="mt-8">
        <NextTokenDemo lang="en" />
      </div>

      <Note className="mt-4">
        This is pretty much what the model does, with one difference: here you
        pick the option yourself, while a real model usually picks the
        highest-percentage option (or something close to it) based on the
        probabilities it learned from its training data — the numbers next to
        each option are a simplified version of those probabilities.
      </Note>

      <PartDivider part={PARTS.en[0]} lang="en" />

      <BridgeQuestion>
        Okay, so we get that the model is always guessing the “next token.” But
        what exactly is a token? Is it just a word? Or something else?
      </BridgeQuestion>

      {/* 1. Tokens */}
      <SectionHeading id="tokens">
        1. Let’s look at the pieces: what exactly is a token?
      </SectionHeading>
      <Lead>
        Language models like ChatGPT or Claude don’t read text word by word;
        they chop it into smaller pieces called{" "}
        <strong className="font-bold text-ink">tokens</strong>. A token can be a
        whole word, part of a word, or even a punctuation mark. Type some text
        below and watch a real tokenizer break it apart.
      </Lead>

      <div className="mt-5">
        <TokenizerDemo lang="en" />
      </div>

      <Aside>
        This demo isn’t a teaching simulation; it’s a real tokenizer: it uses{" "}
        <InlineCode>o200k_base</InlineCode>, the same BPE used in newer OpenAI
        models (like the GPT-4o family). Everything runs in your browser and
        your text isn’t sent anywhere. Other models (Claude, Llama, Gemini,
        etc.) have their own tokenizers, so they might split the same sentence
        differently.
      </Aside>

      <div className="mt-5">
        <CompareDemo lang="en" />
      </div>

      <Note className="mt-4">
        This matters even more in Persian: a Persian sentence can use more
        tokens than its English equivalent (in the examples above, roughly 1.3
        to 1.4×). That means higher cost, slower speed, and filling up the
        context window faster.
      </Note>

      <p className="mt-8 text-[0.98rem] leading-loose text-ink/85">
        The model doesn’t work directly with the text of the tokens (like{" "}
        <InlineCode>cat</InlineCode> or <InlineCode>love</InlineCode>). The
        tokenizer has a ready-made table (the vocabulary), and each token in it
        has its own number — for example, in that same{" "}
        <InlineCode>o200k_base</InlineCode> tokenizer, the sentence{" "}
        <InlineCode>I love programming</InlineCode> gets numbered like this:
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
        That number is called the token’s{" "}
        <strong className="font-bold">ID</strong> — the same numbers you saw
        under the tokens in the demo above. Its job is just like a house number:
        it tells you the address and isn’t a property of the token itself. The
        model doesn’t do math with this number; it only uses it to find that
        token’s row in the embedding table.
      </Aside>

      <Card>
        <p className="mb-3 text-[0.9rem] font-semibold text-ink">
          One token’s path into the model
        </p>
        <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:justify-center">
          <FlowStep>
            Token
            <br />
            <InlineCode>&quot; love&quot;</InlineCode>
          </FlowStep>
          <FlowArrow direction="right" className="hidden sm:inline" />
          <FlowArrow className="sm:hidden" />
          <FlowStep>
            ID
            <br />
            <InlineCode>3047</InlineCode>
            <br />
            <span className="text-[0.78rem] font-normal text-muted">
              just a row address
            </span>
          </FlowStep>
          <FlowArrow direction="right" className="hidden sm:inline" />
          <FlowArrow className="sm:hidden" />
          <FlowStep accent>
            Row 3047 of the embedding table
            <br />
            <InlineCode>[0.12, −0.80, …]</InlineCode>
            <br />
            <span className="text-[0.78rem] font-normal text-muted">
              that’s the token’s vector
            </span>
          </FlowStep>
        </div>
      </Card>

      <BridgeQuestion>
        So an ID is an address, not a meaning. But why can’t we use that number
        itself as the token’s “value”? What goes wrong?
      </BridgeQuestion>

      {/* 2. IDs */}
      <SectionFeedback sectionId="tokens" lang="en" />

      <SectionHeading id="ids">
        2. Why the ID itself is useless for math
      </SectionHeading>
      <Lead>
        Thought experiment: suppose instead of treating the ID as just an
        address, the model used the number itself as the token’s value. IDs are
        just handed out in the order they were added to the table; for example
        (just for illustration, with simple numbers) cat → 1, dog → 2, car → 3,
        banana → 4. Then on the line below, the distance from cat to dog would
        be exactly the same as the distance from dog to car, even though
        semantically that’s not true at all. (In a real tokenizer the numbers
        aren’t that neat; for example cat could be 3797 and dog 5148.)
      </Lead>

      <Card className="mt-5">
        <p className="text-[0.9rem] font-semibold text-ink">
          If we treated the ID itself as the value (thought experiment)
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
          With these numbers, the cat↔dog and dog↔car distances are both exactly
          “1 unit” — and only because they were added to the table one after
          another, not because their meanings are close. That’s why the model
          doesn’t use the ID as a value; it only uses it to find the token’s row
          in the embedding table.
        </Note>
      </Card>

      {/* 3. Embeddings */}
      <SectionFeedback sectionId="ids" lang="en" />

      <SectionHeading id="embedding">
        3. The fix: the ID is just an address, the row’s content is a vector
      </SectionHeading>
      <Lead>
        In real models the ID only plays the role of an address. There’s a big
        table called the{" "}
        <strong className="font-bold text-ink">embedding table</strong> with a
        row for every ID, and each row is a{" "}
        <strong className="font-bold text-ink">vector</strong> — instead of a
        single number, a list of numbers. The model looks up the row for the ID
        and from then on works only with that vector. For example, the row for
        cat:
      </Lead>

      <Card className="mt-5 text-center">
        <div
          dir="ltr"
          className="inline-block rounded-xl border border-border bg-surface-2 px-4 py-3 font-mono text-[1.02rem] text-ink"
        >
          cat = [0.8, 0.2, 0.7, 0.1, 0.9]
        </div>
        <Aside className="mt-4 mb-0 text-start">
          These numbers weren’t set by hand; the model learns them itself during
          training. And usually you can’t say “dimension 1 means how animal-like
          it is” or “dimension 2 means how food-like it is”; meaning is spread
          across the whole pattern of dimensions, not in one particular
          dimension.
        </Aside>
      </Card>

      <Card className="mt-4">
        <p className="text-[0.9rem] font-semibold text-ink">
          Who do these numbers make sense to?
        </p>
        <p className="mt-2 text-[0.9rem] leading-loose text-muted">
          These numbers (0.8, 0.2, 0.7...) mean nothing to us humans — you can’t
          look at 0.8 and know “that means how animal-like it is.” But those
          exact numbers are the model’s own tool for understanding words and
          context — a kind of “internal language” that only makes sense to the
          model.
        </p>
        <div className="mt-3 divide-y divide-dashed divide-border">
          <div className="py-3 text-[0.9rem] leading-loose text-ink">
            🧠 <strong className="font-bold">Human brain:</strong> since
            childhood, from seeing and hearing the word “cat” in lots of
            different sentences, it builds connections between them. It doesn’t
            have a clear formula you could write on paper; it’s some complex
            mechanism in neurons we don’t fully understand — but the result is
            that you “get it.”
          </div>
          <div className="py-3 text-[0.9rem] leading-loose text-ink">
            🤖 <strong className="font-bold">Language model:</strong> from
            seeing millions of sentences where the word cat shows up, it shapes
            a pattern in its numbers (its parameters). That pattern doesn’t have
            a simple writable formula either; it’s spread across billions of
            numbers where even its makers don’t know exactly what each one
            represents — but the result works.
          </div>
        </div>
        <Note className="mt-3">
          Here’s the fun parallel: neither our brain nor the model has an
          explicit, explainable formula for “meaning.” Both are a kind of system
          that learns from experience and exposure — just one happens in
          biological neurons, the other in the weights of an artificial network.
        </Note>
      </Card>

      <Lead>
        Now let’s see these vectors on a 2D chart (just so they’re visible; in a
        real LLM these vectors have hundreds or thousands of dimensions):
      </Lead>

      <div className="mt-5">
        <EmbeddingScatter lang="en" />
      </div>

      <Note className="mt-4">
        Quick recap of this section: a{" "}
        <strong className="font-bold text-ink">token</strong> has an ID that’s
        just the address of its row in the embedding table and has no meaning by
        itself. <strong className="font-bold text-ink">Embedding</strong> means
        reading that ID’s row from the table; the result is a{" "}
        <strong className="font-bold text-ink">vector</strong> (a list of
        numbers) that gets tuned during training so that words with similar
        meanings end up close together. This is one of the most fundamental
        ideas inside every LLM.
      </Note>

      <BridgeQuestion>
        Okay, so we get that cat and dog should be close together in vector
        space. But where does that closeness come from? How does the model
        “know” that two words should be similar?
      </BridgeQuestion>

      {/* 4. Distributional semantics */}
      <SectionFeedback sectionId="embedding" lang="en" />

      <SectionHeading id="distributional">
        4. Why these embeddings are so cool in the first place
      </SectionHeading>
      <Lead>
        The core idea is simple:{" "}
        <strong className="font-bold text-ink">
          a word that shows up in similar contexts (i.e., surrounded by similar
          words) probably has a similar meaning.
        </strong>{" "}
        If the model sees lots of sentences where cat and dog appear in the same
        slots (before “eats” or “sleeps”), their vectors slowly move toward each
        other — not because anyone told the model cat and dog are animals, but
        because in the data they always showed up next to similar words.
      </Lead>

      <div className="mt-5">
        <TrainingPullDemo lang="en" />
      </div>

      <Aside>
        In classic embeddings (like Word2Vec), you could even see relationships
        like <InlineCode>king − man + woman ≈ queen</InlineCode>. That example
        is from older embeddings and shouldn’t be generalized too literally to
        today’s LLMs, but the overall idea of “semantic relationships in vector
        space” still holds.
      </Aside>

      {/* 5. Contextual embeddings */}
      <SectionFeedback sectionId="distributional" lang="en" />

      <SectionHeading id="contextual">
        5. But this isn’t just word embeddings
      </SectionHeading>
      <Lead>
        In older models, each word had a{" "}
        <strong className="font-bold text-ink">fixed</strong> embedding —
        wherever you saw that word, it had basically the same vector. But a word
        can have a completely different meaning depending on the sentence.
      </Lead>

      <div className="mt-5">
        <ContextDemo lang="en" />
      </div>

      <Note className="mt-4">
        The initial embedding of the word <InlineCode>mouse</InlineCode> is
        the same in both sentences. But the model has to be able to build a
        different vector for each sentence based on the surrounding words (the
        context). That’s exactly what{" "}
        <strong className="font-bold text-ink">Attention</strong> does.
      </Note>

      <Aside>
        From here on, we’ll call the vector the model has for a token at any
        stage its <strong className="font-bold">representation</strong>. It
        starts out as the embedding, but after each processing step (like
        Attention) it gets updated and gathers more info from the surrounding
        words. For example, after Attention, the representation of{" "}
        <InlineCode>mouse</InlineCode> moves closer to “animal mouse” in the
        first sentence and closer to “computer mouse” in the second.
      </Aside>

      <BridgeQuestion>
        Alright, so the model needs to adjust each word’s meaning based on the
        rest of the sentence. But how does it figure out exactly which other
        words in the sentence it should “pay attention” to in order to
        understand a word?
      </BridgeQuestion>

      {/* 6. Attention */}
      <SectionFeedback sectionId="contextual" lang="en" />

      <SectionHeading id="attention">6. What’s Attention?</SectionHeading>
      <Lead>Take this sentence:</Lead>
      <div className="mt-5">
        <AttentionDemo lang="en" />
      </div>

      <Note className="mt-4">
        If your brain just got stuck on “where did those percentages come from,
        and how did the model know what to pay attention to?” — totally normal!
        Don’t worry: in the next section (section 7) we’ll walk through exactly
        how those percentages are calculated from Query, Key, and Value. For
        now, we just want to get a feel for what Attention does.
      </Note>

      <PartDivider part={PARTS.en[1]} lang="en" />

      {/* 7. QKV */}
      <SectionFeedback sectionId="attention" lang="en" />

      <SectionHeading id="qkv">
        7. Behind the scenes of Attention: Query, Key, and Value
      </SectionHeading>
      <Lead>
        Those percentages you saw in the last section come out of a three-step
        calculation. It’s called QKV: Query, Key, and Value. At first they sound
        like three weird letters, but the idea is simple: every token takes on
        three different roles at once.
      </Lead>

      <Card className="mt-5">
        <p className="text-[0.9rem] font-semibold text-ink">
          Why even Q, K, and V? Why not compare the embeddings directly?
        </p>
        <p className="mt-2 text-[0.9rem] leading-loose text-muted">
          If we only compared embeddings, the model could only say “these two
          words are similar.” But to understand a sentence, the model needs to
          ask “what kind of info do I need to understand this token?” and each
          token needs to say “what kind of info do I have.” Those two aren’t
          necessarily the same thing. So the model builds three separate
          versions from each token’s representation:
        </p>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-surface-2 p-3 text-[0.84rem] leading-loose text-ink">
            <strong className="font-bold">Query (question)</strong>
            <br />
            The token whose representation is being updated asks: “what kind of
            info do I need?”
          </div>
          <div className="rounded-xl border border-border bg-surface-2 p-3 text-[0.84rem] leading-loose text-ink">
            <strong className="font-bold">Key (label)</strong>
            <br />
            Every token has a label that says: “here’s what kind of info I
            have.”
          </div>
          <div className="rounded-xl border border-border bg-surface-2 p-3 text-[0.84rem] leading-loose text-ink">
            <strong className="font-bold">Value (content)</strong>
            <br />
            The actual info in each token, which gets handed over if it’s
            selected.
          </div>
        </div>
        <p className="mt-3 text-[0.82rem] leading-loose text-muted">
          Every token has all three. All three are built from the token’s own
          representation using three separate weight matrices the model learned
          during training. (A weight matrix is just a table of numbers the model
          adjusts itself as it sees data.)
        </p>
      </Card>

      <p className="mt-5 text-[0.92rem] leading-loose text-muted">
        Now let’s watch those same three steps interactively. Pick a Query and
        see how it gets compared with the Keys and how the Values get mixed
        together:
      </p>

      <div className="mt-4">
        <QkvDemo lang="en" />
      </div>

      <Aside>
        In reality, Query, Key, and Value are each a list of numbers, and the
        model learns during training which patterns to highlight; no human set
        them. The comparison is done with a dot product of two vectors: the more
        aligned two vectors are, the higher the score. Then softmax turns those
        scores into weights that add up to 1 (or 100%).
      </Aside>

      <Recap lang="en">
        Query asks “what do I need?”, Key says “what do I have?”, and Value is
        the content that gets handed over; each word’s score comes from
        comparing the Query with that word’s Key and gets turned into a
        percentage by softmax.
      </Recap>

      <BridgeQuestion>
        Okay, Attention helps each token get info from related tokens. But these
        comparisons don’t see word order. So how does the model know “dog bites
        man” is different from “man bites dog”?
      </BridgeQuestion>

      {/* 8. Position */}
      <SectionFeedback sectionId="qkv" lang="en" />

      <SectionHeading id="position">
        8. Why the model needs position info
      </SectionHeading>
      <Lead>
        Attention has a blind spot: on its own, it doesn’t understand word
        order. If we only give the model the words’ embeddings, “dog bites man”
        and “man bites dog” are just a set of words to it:{" "}
        <InlineCode>{"{dog, bites, man}"}</InlineCode>. So the model knows
        which words are in the sentence, but not who’s the subject and who’s the
        object.
      </Lead>

      <div className="mt-5">
        <OrderDemo lang="en" />
      </div>

      <Card className="mt-4">
        <p className="text-[0.9rem] font-semibold text-ink">
          Okay, so how do we give the model position?
        </p>
        <p className="mt-2 text-[0.9rem] leading-loose text-muted">
          The simplest way is to make a position vector for each slot and add it
          to that token’s embedding. So every token has a “position tag” in
          addition to its “meaning.”
        </p>
        <div className="mt-4 flex flex-col items-center gap-1.5 sm:flex-row sm:justify-center">
          <FlowStep>
            Embedding for “dog”
            <br />
            <InlineCode>[0.2, −0.4, …]</InlineCode>
          </FlowStep>
          <FlowArrow direction="right" className="hidden sm:inline" />
          <FlowArrow className="sm:hidden" />
          <FlowStep accent>
            + position 1
            <br />
            <InlineCode>[0.0, 0.1, …]</InlineCode>
          </FlowStep>
          <FlowArrow direction="right" className="hidden sm:inline" />
          <FlowArrow className="sm:hidden" />
          <FlowStep>
            New vector
            <br />
            <span className="text-[0.78rem] font-normal text-muted">
              meaning + position
            </span>
          </FlowStep>
        </div>
        <p className="mt-3 text-[0.82rem] leading-loose text-muted">
          These numbers are just examples. In reality, the position vector is
          either built with a formula or learned by the model itself during
          training.
        </p>
      </Card>

      <details className="mt-4 rounded-xl border border-border bg-surface px-4 py-3">
        <summary className="cursor-pointer list-none text-[0.86rem] font-bold text-ink [&::-webkit-details-marker]:hidden">
          If you’re curious: what’s RoPE and why is it so common?
        </summary>
        <p className="mt-2 text-[0.86rem] leading-loose text-muted">
          RoPE (rotary position embedding) is a more modern approach. Instead of
          adding a position vector to everything, it rotates each token’s Query
          and Key by an angle that depends on its position. The result is that
          the model can understand the relative distance between words better
          and usually works better in longer contexts.
        </p>
      </details>

      <Recap lang="en">
        Attention doesn’t understand order on its own; so before going into
        Attention, we give each token a position tag. Now “dog bites man” and
        “man bites dog” are different.
      </Recap>

      {/* 9. MLP */}
      <SectionFeedback sectionId="position" lang="en" />

      <SectionHeading id="mlp">
        9. What does the Feed-Forward Network (MLP) do?
      </SectionHeading>
      <Lead>
        After Attention, each token’s representation goes into a small neural
        network usually called the Feed-Forward Network or MLP. If Attention
        asks “where should I get info from?”, the MLP asks “how should I process
        this info?”
      </Lead>

      <Card className="mt-5">
        <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:justify-center">
          <FlowStep>
            Representation after Attention
            <br />
            <span className="text-[0.78rem] font-normal text-muted">
              “gather the info”
            </span>
          </FlowStep>
          <FlowArrow direction="right" className="hidden sm:inline" />
          <FlowArrow className="sm:hidden" />
          <FlowStep accent>
            MLP
            <br />
            <span className="text-[0.78rem] font-normal text-muted">
              “process it”
            </span>
          </FlowStep>
          <FlowArrow direction="right" className="hidden sm:inline" />
          <FlowArrow className="sm:hidden" />
          <FlowStep>
            New representation
            <br />
            <span className="text-[0.78rem] font-normal text-muted">
              “more ready for the next layer”
            </span>
          </FlowStep>
        </div>
      </Card>

      <Card className="mt-4">
        <p className="text-[0.9rem] font-semibold text-ink">
          A more concrete example
        </p>
        <p className="mt-2 text-[0.9rem] leading-loose text-muted">
          Suppose in the sentence “The capital of France is Paris,” the
          representation of <InlineCode>France</InlineCode> after Attention has
          gathered some info from “capital” and “country.” The MLP combines
          these features and amplifies the ones related to “Paris” so the model
          can more easily guess the next token correctly.
        </p>
        <p className="mt-2 text-[0.82rem] leading-loose text-muted">
          Of course this is a simplified picture; in reality these features
          don’t have neat, readable names and labels.
        </p>
      </Card>

      <div className="mt-4">
        <MlpDemo lang="en" />
      </div>

      <Card className="mt-4">
        <p className="text-[0.9rem] font-semibold text-ink">
          What does “nonlinear” even mean?
        </p>
        <p className="mt-2 text-[0.9rem] leading-loose text-muted">
          If we only had weighted sums and multiplications (linear stuff), then
          no matter how many layers we stacked, it would still be equivalent to
          one simple layer; the model couldn’t learn conditional or curved
          relationships. A nonlinear function like ReLU adds a “switch”: it
          zeroes out negative numbers and lets positive ones through. Those
          simple switches are what let the model learn complex patterns like
          “if these two features are both present, turn that one on.”
        </p>
      </Card>

      <Aside>
        Attention connects tokens to each other (moving info between words),
        while the MLP applies a nonlinear transformation to each token’s
        representation completely independently. Some research shows that a
        significant chunk of the model’s knowledge is stored in these MLP
        layers too.
      </Aside>

      <Recap lang="en">
        Attention gathers info from different words together, while the MLP
        applies a nonlinear transformation to each token’s representation
        separately: first it expands it, then activates important features, and
        finally squashes it back down to build a more useful representation.
      </Recap>

      <BridgeQuestion>
        Okay, now we know Attention, MLP, and position info separately. But how
        do these pieces fit together?
      </BridgeQuestion>

      {/* 10. Transformer */}
      <SectionFeedback sectionId="mlp" lang="en" />

      <SectionHeading id="transformer">
        10. Putting the pieces together: the Transformer architecture
      </SectionHeading>
      <Lead>
        The answer is an architecture called the{" "}
        <strong className="font-bold text-ink">Transformer</strong>, which is
        the foundation of pretty much every LLM today. Good news: there’s no
        mystery piece in its diagram, and you’ve already seen all of them
        separately. First check out the overview, then we’ll go inside a block
        and take a closer look.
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
              repeated N times
            </span>
            <div className="flex flex-col gap-2">
              <div className="rounded-lg border border-border bg-surface-2 px-3 py-1.5 text-center text-[0.82rem] text-ink">
                A Transformer block
              </div>
              <p className="text-center text-[0.76rem] leading-relaxed text-muted">
                Attention + MLP
                <br />
                with Residual and Normalization
              </p>
            </div>
          </div>
          <FlowArrow />
          <FlowStep className="min-w-48">Final representations</FlowStep>
          <FlowArrow />
          <FlowStep accent className="min-w-48">
            Probability of next token
          </FlowStep>
        </div>
      </Card>

      <div className="mt-4">
        <TransformerBlockDemo lang="en" />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Card>
          <p className="text-[0.9rem] font-semibold text-ink">
            Residual Connection: why do we add the output to the input?
          </p>
          <p className="mt-2 text-[0.88rem] leading-loose text-muted">
            Each half of the block has a shortcut: it keeps the input and adds
            it to the output. That way, if Attention or MLP messes something up,
            the earlier info doesn’t get completely lost. Plus, during training
            gradients can flow back to lower layers more easily, and very deep
            networks become trainable.
          </p>
          <p className="mt-2 text-[0.82rem] leading-loose text-muted">
            In plain English: “learn something new, but don’t throw away the old
            stuff.”
          </p>
        </Card>

        <Card>
          <p className="text-[0.9rem] font-semibold text-ink">
            Normalization: why do we balance the numbers?
          </p>
          <p className="mt-2 text-[0.88rem] leading-loose text-muted">
            When info passes through dozens of layers, numbers can get very big
            or very tiny. Normalization keeps their scale balanced so the math
            stays stable and training goes faster and smoother. It doesn’t
            change the meaning of the info; it just adjusts the scale of the
            numbers.
          </p>
        </Card>
      </div>

      <Card className="mt-4">
        <p className="text-[0.9rem] font-semibold text-ink">
          Multi-Head Attention means several Attentions in parallel
        </p>
        <p className="mt-2 text-[0.9rem] leading-loose text-muted">
          Instead of having just one Attention, we have several in parallel,
          each looking at the sentence in its own way. For example, in “the
          small dog bit the man,” one head might focus more on the subject-verb
          relationship, one on “small dog,” and one on who “bit” refers to. At
          the end, all the heads’ results get combined.
        </p>
        <p className="mt-2 text-[0.82rem] leading-loose text-muted">
          Of course nobody tells the heads “you’re in charge of subject and
          object.” Those roles take shape during training on their own and
          aren’t necessarily that neat.
        </p>
      </Card>

      <details className="mt-4 rounded-xl border border-border bg-surface px-4 py-3">
        <summary className="cursor-pointer list-none text-[0.86rem] font-bold text-ink [&::-webkit-details-marker]:hidden">
          If you’re curious: what’s different about the first and last layers?
        </summary>
        <p className="mt-2 text-[0.86rem] leading-loose text-muted">
          Very roughly, the first layers work more on local patterns and
          sentence structure, the middle layers bring out concepts and semantic
          relationships more, and the last layers get closer to what’s needed
          for predicting the next token. This is a broad picture, not an exact
          rule; in real models the boundaries are blurry and everything’s
          tangled together.
        </p>
      </details>

      <Aside>
        Each block doesn’t run just once; dozens or hundreds of blocks are
        stacked one after another, and each one makes the representations a
        little sharper. More depth means more capacity to learn complex
        patterns, but also more compute and memory cost.
      </Aside>

      <Recap lang="en">
        The Transformer is a repeating block: normalize → Attention → add to
        input → normalize → MLP → add to input. This same block repeats dozens
        of times, and at the end the probability of the next token is built from
        the final representation.
      </Recap>

      <PartDivider part={PARTS.en[2]} lang="en" />

      <BridgeQuestion>
        Okay, now we have a complete architecture that can process text. But
        where does the architecture itself “learn” what to do? Where do all
        these numbers (parameters) inside it come from?
      </BridgeQuestion>

      {/* 11. Training */}
      <SectionFeedback sectionId="transformer" lang="en" />

      <SectionHeading id="training">
        11. So what happens during Training?
      </SectionHeading>
      <Lead>
        Suppose the training data is this sentence:{" "}
        <InlineCode>The cat is sitting on the mat.</InlineCode> The model sees
        part of the sentence (
        <InlineCode>The cat is sitting on the</InlineCode>) and has to guess
        what the next word is. The correct answer is{" "}
        <InlineCode>mat</InlineCode>. At first the model knows basically
        nothing — every word is about equally likely:
      </Lead>

      <div className="mt-5">
        <TrainingStepDemo lang="en" />
      </div>

      <Card className="mt-4">
        <p className="text-[0.9rem] font-semibold text-ink">
          The four steps you saw in the demo
        </p>
        <div className="mt-3 divide-y divide-dashed divide-border">
          <div className="flex gap-3 py-2.5">
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[0.72rem] font-bold text-accent">
              1
            </span>
            <p className="text-[0.88rem] leading-loose text-muted">
              <strong className="font-bold text-ink">Prediction:</strong> the
              model gives a probability for every possible token. At first,
              since it hasn’t learned anything, the probabilities are roughly
              equal.
            </p>
          </div>
          <div className="flex gap-3 py-2.5">
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[0.72rem] font-bold text-accent">
              2
            </span>
            <p className="text-[0.88rem] leading-loose text-muted">
              <strong className="font-bold text-ink">Loss:</strong> the
              probability of the correct answer gets compared to a number. If
              the correct answer’s probability is low, the loss goes up. That’s
              why we say training means lowering the loss.
            </p>
          </div>
          <div className="flex gap-3 py-2.5">
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[0.72rem] font-bold text-accent">
              3
            </span>
            <p className="text-[0.88rem] leading-loose text-muted">
              <strong className="font-bold text-ink">Gradient:</strong> the
              model figures out which direction and how much each weight should
              change to lower the loss. That direction is computed separately
              for billions of parameters.
            </p>
          </div>
          <div className="flex gap-3 py-2.5">
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[0.72rem] font-bold text-accent">
              4
            </span>
            <p className="text-[0.88rem] leading-loose text-muted">
              <strong className="font-bold text-ink">Updating weights:</strong>{" "}
              each weight takes a small step in the gradient’s direction. The
              size of that step is set by the{" "}
              <strong className="font-bold text-ink">learning rate</strong>.
            </p>
          </div>
        </div>
      </Card>

      <Note className="mt-4">
        In reality, a long sentence isn’t just one training example: every
        position in the sentence is a separate example. For example, from{" "}
        <InlineCode>The cat is sitting on the</InlineCode> it should guess{" "}
        <InlineCode>mat</InlineCode>, and from{" "}
        <InlineCode>The cat is sitting on the mat</InlineCode> it should guess{" "}
        <InlineCode>.</InlineCode>. The model usually processes these examples
        in batches, and this same cycle repeats billions of times on a massive
        amount of data.
      </Note>

      <Recap lang="en">
        For each position in the text, the model gives a probability for the
        next token, compares it with the correct answer (loss), the gradient
        computes which way to adjust the weights, and the learning rate sets the
        step size; this loop repeats billions of times.
      </Recap>

      {/* 12. Learns */}
      <SectionFeedback sectionId="training" lang="en" />

      <SectionHeading id="learns">
        12. The model really does learn “the next word”
      </SectionHeading>
      <Lead>
        Suppose the model has seen millions of sentences like these:
      </Lead>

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
              <mark className="rounded bg-tok1 px-1 text-ink">{country}</mark>
              .
            </div>
          ))}
        </div>
        <p className="mt-4 text-[0.9rem] leading-loose text-muted">
          Now when you ask it:
        </p>
        <div
          dir="ltr"
          className="mt-2 rounded-xl border border-border bg-surface-2 px-4 py-3 text-start text-[0.98rem] text-ink"
        >
          What is the capital of France?
        </div>
        <p className="mt-3 text-[0.9rem] leading-loose text-ink">
          The model doesn’t have a simple database it searches for{" "}
          <InlineCode>France → Paris</InlineCode>. The network’s weights (the
          same parameters we saw layer by layer in embedding, Attention, and
          MLP) got tuned during training so that when the input is about the
          capital of France, the probability of <InlineCode>Paris</InlineCode>{" "}
          goes up.
        </p>
      </Card>

      <Note className="mt-4">
        Of course this explanation is simplified; big models can encode much
        more complex patterns and info in their parameters.
      </Note>

      <Recap lang="en">
        The model isn’t a database of facts; its knowledge is spread across the
        network’s weights, and that’s why it sometimes makes plausible-sounding
        but wrong answers (hallucinations).
      </Recap>

      {/* 13. Parameters */}
      <SectionFeedback sectionId="learns" lang="en" />

      <SectionHeading id="parameters">
        13. What are Parameters?
      </SectionHeading>
      <Lead>
        When we say a model has X billion parameters, we mean there are X
        billion learnable numbers across the whole network: weights (W) and
        biases (b). These are the numbers that get slowly adjusted during
        training. Each layer does basically a transformation like this:
      </Lead>

      <Card className="mt-5 text-center">
        <div
          dir="ltr"
          className="inline-block rounded-xl border border-border bg-surface-2 px-5 py-3 font-mono text-[1.25rem] text-ink"
        >
          y = Wx + b
        </div>
        <p className="mt-3 text-[0.82rem] leading-loose text-muted">
          x = input, W = learned weight matrix, b = bias, y = output
        </p>
        <p className="mt-3 text-[0.88rem] leading-loose text-muted">
          For example, if the input is a vector with 4096 numbers and W is a
          4096×4096 matrix, that one matrix alone has about 16.8 million
          parameters. Now imagine dozens of layers and dozens of matrices like
          that.
        </p>
      </Card>

      <Card className="mt-4">
        <p className="text-[0.9rem] font-semibold text-ink">
          Don’t mix up parameters, tokens, and context
        </p>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-surface-2 p-3 text-[0.84rem] leading-loose text-ink">
            <strong className="font-bold">Parameters</strong>
            <br />
            The learned weights and biases. They stay fixed after training, and
            their count shows the model’s capacity.
          </div>
          <div className="rounded-xl border border-border bg-surface-2 p-3 text-[0.84rem] leading-loose text-ink">
            <strong className="font-bold">Tokens</strong>
            <br />
            Pieces of text the model reads or produces. They have nothing to do
            with the parameter count.
          </div>
          <div className="rounded-xl border border-border bg-surface-2 p-3 text-[0.84rem] leading-loose text-ink">
            <strong className="font-bold">Context Window</strong>
            <br />
            The maximum number of tokens the model can see at once. It’s not
            permanent memory.
          </div>
        </div>
      </Card>

      <div className="mt-4">
        <ParametersDemo lang="en" />
      </div>

      <Note className="mt-4">
        That simple math is the main reason a 70-billion-parameter model needs
        about 140 GB just for its weights in FP16. To cut the size, weights get
        stored at lower precision (quantization), like INT8 or INT4. Size goes
        down, but usually you lose a little accuracy too.
      </Note>

      <Recap lang="en">
        Parameters are the learned weights and biases; their count shows the
        model’s capacity, not the number of facts or words. The memory needed to
        hold them is roughly “number of parameters × bytes per parameter.”
      </Recap>

      <BridgeQuestion>
        Okay, now we have all the pieces: tokenization, embedding, attention,
        transformer, training, parameters. But how does all of this fit together
        into the full picture? And how long can a model remember a
        conversation?
      </BridgeQuestion>

      {/* 14. Pipeline */}
      <SectionFeedback sectionId="parameters" lang="en" />

      <SectionHeading id="pipeline">
        14. A nice mental picture of the whole thing
      </SectionHeading>
      <Lead>
        Now that you’ve seen all the pieces, let’s follow the whole path from
        text to the next token with one example. Move through each stage with
        the “Next step” button:
      </Lead>

      <Card className="mt-5">
        <PipelineTrace lang="en" />
      </Card>

      <Note className="mt-4">
        Important point: the model only creates one new token at a time. Then
        that token gets added to the text and next time the model sees the whole
        text so far (as context). That’s why generating text is a repeating
        loop, not a one-shot answer.
      </Note>

      <Recap lang="en">
        To build each token, the whole text so far gets tokenized, goes through
        embedding and position info, passes through the Transformer layers, the
        last vector becomes scores for every token in the vocabulary (logits),
        gets turned into probabilities by softmax, and one of them gets picked;
        then the same loop runs again.
      </Recap>

      {/* 15. Knowledge */}
      <SectionFeedback sectionId="pipeline" lang="en" />

      <SectionHeading id="knowledge">
        15. Where does “knowledge” live in an LLM?
      </SectionHeading>
      <Lead>
        When the model answers, it gets info from two completely different
        sources. Mixing these two up causes a lot of misunderstandings about
        LLMs:
      </Lead>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Card>
          <p className="text-[0.9rem] font-semibold text-ink">
            🧠 Learned knowledge (in the parameters)
          </p>
          <ul className="mt-2 space-y-1.5 text-[0.88rem] leading-loose text-muted">
            <li>• Comes from training and is spread across the model’s weights.</li>
            <li>• It’s not in a table or database where you can find a row.</li>
            <li>
              • Fixed after training; new info doesn’t get in without training
              or context.
            </li>
            <li>• Can be incomplete, outdated, or wrong.</li>
          </ul>
        </Card>
        <Card>
          <p className="text-[0.9rem] font-semibold text-ink">
            📄 Info in the context
          </p>
          <ul className="mt-2 space-y-1.5 text-[0.88rem] leading-loose text-muted">
            <li>
              • Given to the model right then: system prompt, documents,
              history, tool outputs.
            </li>
            <li>• Only visible as long as it’s inside the context window.</li>
            <li>• Can give the model the newest and most accurate info.</li>
            <li>• If it falls out of the window, the model doesn’t see it anymore.</li>
          </ul>
        </Card>
      </div>

      <Card className="mt-4">
        <p className="text-[0.9rem] font-semibold text-ink">
          An example: where does Paris come from?
        </p>
        <p className="mt-2 text-[0.9rem] leading-loose text-muted">
          When you ask “what’s the capital of France?”, the model doesn’t pull{" "}
          <InlineCode>Paris</InlineCode> out of a table. The weights got tuned
          during training so that seeing this pattern raises the probability of{" "}
          <InlineCode>Paris</InlineCode>. But if you ask it today’s dollar rate,
          that info isn’t in the weights (or it’s way outdated); the model either
          has to say it doesn’t know, or get the info from context or a tool.
          Otherwise it might make a plausible-sounding but wrong answer.
        </p>
      </Card>

      <Note className="mt-4">
        That’s why when the model doesn’t know something but has to answer, it
        might make a fluent but wrong answer; that’s called hallucination. It’s
        not just for new info either; sometimes the model mixes up patterns or
        confidently says something wrong.
      </Note>

      <Recap lang="en">
        The model has two sources of info: learned knowledge in its parameters
        (from training) and info given to it in the context. Parametric
        knowledge isn’t in a database or table; that’s why the model can answer
        fluently and confidently even when its answer is wrong.
      </Recap>

      {/* 16. Context window */}
      <SectionFeedback sectionId="knowledge" lang="en" />

      <SectionHeading id="context-window">
        16. What’s a Context Window?
      </SectionHeading>
      <Lead>
        The model doesn’t keep the whole conversation in some permanent memory.
        Each time it only sees a limited stretch of tokens called the{" "}
        <strong className="font-bold text-ink">context window</strong>. This
        window isn’t just the user’s text: the system prompt, conversation
        history, documents, and tool outputs all count toward the same budget.
        In the example below, drag the slider and see when info falls out of the
        window:
      </Lead>

      <div className="mt-5">
        <ContextWindowDemo lang="en" />
      </div>

      <Card className="mt-4">
        <p className="text-[0.9rem] font-semibold text-ink">
          Things that share the window
        </p>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-border bg-surface-2 p-3 text-[0.84rem] leading-loose text-ink">
            <strong className="font-bold">System prompt</strong>
            <br />
            Initial instructions, like “answer helpfully and briefly.”
          </div>
          <div className="rounded-xl border border-border bg-surface-2 p-3 text-[0.84rem] leading-loose text-ink">
            <strong className="font-bold">Conversation history</strong>
            <br />
            Previous user and model messages that the app sends again.
          </div>
          <div className="rounded-xl border border-border bg-surface-2 p-3 text-[0.84rem] leading-loose text-ink">
            <strong className="font-bold">Documents and tool outputs</strong>
            <br />
            Texts the app attaches, or search and tool results.
          </div>
          <div className="rounded-xl border border-border bg-surface-2 p-3 text-[0.84rem] leading-loose text-ink">
            <strong className="font-bold">Current message</strong>
            <br />
            What’s being asked of the model right now.
          </div>
        </div>
      </Card>

      <Aside>
        In real models the window is much bigger (from a few thousand to
        hundreds of thousands of tokens, and more in some models), but the
        concept is the same: anything outside the window doesn’t exist for the
        model. The exact size depends on the model.
      </Aside>

      <Note className="mt-4">
        One important thing: the model itself has no memory or persistent state;
        on every turn, the app (or API) sends the whole contents of the window
        to the model again. When the window fills up, the app has to decide what
        to keep and what to drop or summarize. That’s why lots of apps summarize
        history or only send the parts they need.
      </Note>

      <Recap lang="en">
        The model has no permanent memory; each time it only sees the tokens
        inside the context window — including system prompt, history, documents,
        and tool outputs — and the app has to resend the needed content. Anything
        that falls out of the window doesn’t exist for the model anymore.
      </Recap>

      {/* 17. Meaning */}
      <SectionFeedback sectionId="context-window" lang="en" />

      <SectionHeading id="understanding">
        17. Where does the model “understand” meaning?
      </SectionHeading>
      <Lead>
        “Understanding” is a slippery word. If we mean human awareness or
        experience, the model doesn’t have that. But if we mean the model
        understanding relationships between things and behaving more
        appropriately depending on the situation, it does that with a few
        mechanisms:
      </Lead>

      <Card className="mt-5">
        <div className="divide-y divide-dashed divide-border">
          <div className="flex gap-3 py-3">
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[0.72rem] font-bold text-accent">
              1
            </span>
            <p className="text-[0.88rem] leading-loose text-muted">
              <strong className="font-bold text-ink">
                Embedding: meaning as closeness.
              </strong>{" "}
              Words that show up in similar texts usually get closer vectors. For
              example, <InlineCode>cat</InlineCode> and <InlineCode>dog</InlineCode>{" "}
              are closer to each other than <InlineCode>cat</InlineCode> and{" "}
              <InlineCode>banana</InlineCode>.
            </p>
          </div>
          <div className="flex gap-3 py-3">
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[0.72rem] font-bold text-accent">
              2
            </span>
            <p className="text-[0.88rem] leading-loose text-muted">
              <strong className="font-bold text-ink">
                Attention: meaning depends on context.
              </strong>{" "}
              The word <InlineCode>mouse</InlineCode> gets a different
              representation in “mouse hid in its hole” and “mouse button,”
              because Attention brings info from the surrounding words into it.
            </p>
          </div>
          <div className="flex gap-3 py-3">
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[0.72rem] font-bold text-accent">
              3
            </span>
            <p className="text-[0.88rem] leading-loose text-muted">
              <strong className="font-bold text-ink">
                Layers: combining features.
              </strong>{" "}
              Attention and MLP combine simpler features layer by layer and
              build more abstract patterns; for example, they connect a
              relationship like “capital of France” to{" "}
              <InlineCode>Paris</InlineCode>.
            </p>
          </div>
        </div>
      </Card>

      <Note className="mt-4">
        Exactly which number or which neuron means what isn’t necessarily clear;
        representations are distributed and the model learned them itself during
        training. That’s why sentences like “the model stored this word in this
        neuron” are usually oversimplifications.
      </Note>

      <Aside>
        So what does the model’s “understanding” mean? The model doesn’t
        experience meaning; but it encodes statistical and semantic
        relationships in its representations and weights and uses them in
        context. From the outside, that behavior can look like understanding,
        but it isn’t the same as human awareness.
      </Aside>

      <Recap lang="en">
        Meaning takes shape in embeddings, Attention, and Transformer layers; the
        model doesn’t have human awareness, but it encodes semantic
        relationships in a way that makes its behavior look like understanding
        from the outside.
      </Recap>

      {/* Summary */}
      <SectionFeedback sectionId="understanding" lang="en" />

      <SectionHeading id="summary">
        If we had to sum up the whole thing in 6 concepts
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
        In its simplest definition, an LLM is a big Transformer neural network
        that, by seeing a massive amount of text, learns its parameters so it
        can predict the next token. Embeddings take text into number space,
        Attention extracts context relationships, Transformer layers update
        representations over and over, and when generating, the model only uses
        a limited context window.
      </Note>

      <Recap lang="en">
        If you remember one sentence from this whole guide: an LLM is a
        next-token prediction machine whose knowledge is spread across learned
        weights, it only sees a limited context window, and it builds tokens one
        at a time.
      </Recap>

      <Glossary lang="en" />

      <footer className="mt-14 border-t border-border pt-6 text-center text-xs leading-loose text-muted">
        Made by{" "}
        <a
          href="https://ehsanmahmoudi.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-ink transition-colors hover:text-accent"
        >
          Ehsan Mahmoudi
        </a>{" "}
        · source on{" "}
        <a
          href="https://github.com/ehsanmmd/llm-explainer"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-ink transition-colors hover:text-accent"
        >
          GitHub
        </a>
      </footer>
    </>
  );
}
