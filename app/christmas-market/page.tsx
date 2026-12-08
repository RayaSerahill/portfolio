import { Cormorant_Garamond, Quicksand } from "next/font/google";
import Link from "next/link";
import { Bone, Heart, Mail, Moon, PawPrint, Snowflake, Star, type LucideIcon } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { Bauble, MaterialDefs, TagSketch, materials } from "./Illustrations";
import { NecklaceViewer, PieceViewer } from "./NecklaceViewer";
import type { ModelId } from "./necklaceScene";
import { Snowfall, WinterScene } from "./WinterScene";
import styles from "./market.module.css";

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-market-display",
});

const bodyFont = Quicksand({
  subsets: ["latin"],
  variable: "--font-market-body",
});

/*
  What the poll asks, laid out the way the page shows it: a question with the answers it
  offers, or with a note where the answer is not a set of buttons. Every `ask` and every
  answer is worded exactly as in the poll, so people recognise them when they get there. If the
  poll changes, change them here too.
*/
type Answer = string | { label: string; Icon: LucideIcon };
type Ask = { ask: string; answers?: readonly Answer[]; note?: string };

const symbols: readonly Answer[] = [
  { label: "Heart", Icon: Heart },
  { label: "Star", Icon: Star },
  { label: "Moon", Icon: Moon },
  { label: "Cat paw", Icon: PawPrint },
  { label: "Bone", Icon: Bone },
];

/*
  The two pieces, each with the questions only it gets. `model` is the piece from the header's
  viewer that the card shows turning in 3D, and `parts` are what the poll asks a material for.
*/
const pieces: {
  id: string;
  name: string;
  model: ModelId;
  description: string;
  asks: readonly Ask[];
  parts: readonly string[];
}[] = [
  {
    id: "necklace",
    name: "Necklace",
    model: "necklace",
    description: "Hangs on a chain, and carries your text, a symbol, or both.",
    asks: [
      { ask: "Which chain?", answers: ["Chain 1", "Chain 2", "Chain 3"] },
      { ask: "What hangs on it?", answers: ["Text", "A symbol", "Both"] },
    ],
    parts: ["chain", "text", "symbol"],
  },
  {
    id: "collar",
    name: "Collar",
    model: "shie",
    description: "A band that sits close around the neck, with your text on it.",
    asks: [
      { ask: "How big is the text?", answers: ["Small", "Medium", "Large"] },
      { ask: "A symbol beside the text?", answers: ["With a symbol", "No symbol"] },
      { ask: "Spikes?", answers: ["With spikes", "No spikes"] },
    ],
    parts: ["band", "studs", "text", "symbol", "spikes"],
  },
];

/* What both pieces share: the questions about the text, about the symbol, and about the two together. */
const lettering: {
  kind: "text" | "symbol" | "both";
  title: string;
  description: string;
  asks: readonly Ask[];
}[] = [
  {
    kind: "text",
    title: "Text",
    description: "Just words. A name, a nickname, whatever you want it to say.",
    asks: [
      { ask: "What should it say?", note: "Type your text, up to 60 characters." },
      { ask: "In which font?", answers: ["Default", "Pacifico", "Verandah Reverie"] },
    ],
  },
  {
    kind: "symbol",
    title: "A symbol",
    description: "Just a symbol, no words needed.",
    asks: [
      { ask: "Which symbol?", answers: symbols },
      {
        ask: "Cut the symbol as a gem",
        note: "A switch, off to begin with. On makes the symbol a faceted gem instead of a flat shape.",
      },
    ],
  },
  {
    kind: "both",
    title: "Both",
    description: "Text and a symbol together on the same piece.",
    asks: [{ ask: "Where does the symbol go?", answers: ["Before the text", "After the text", "Both sides"] }],
  },
];

const list = new Intl.ListFormat("en", { type: "conjunction" });
const eitherOf = new Intl.ListFormat("en", { type: "disjunction" });

/* A button or an answer in the poll. The text inside is word for word what the poll shows. */
function Key({ children }: { children: string }) {
  return <span className={styles.key}>{children}</span>;
}

function Asks({ asks }: { asks: readonly Ask[] }) {
  return (
    <dl className={styles.asks}>
      {asks.map(({ ask, answers, note }) => (
        <div key={ask}>
          <dt>{ask}</dt>
          {note && <dd>{note}</dd>}
          {answers && (
            <dd>
              <ul className={styles.chipList}>
                {answers.map((answer) => {
                  const { label, Icon } = typeof answer === "string" ? { label: answer, Icon: null } : answer;
                  return (
                    <li key={label}>
                      {Icon && <Icon aria-hidden="true" size={15} />}
                      {label}
                    </li>
                  );
                })}
              </ul>
            </dd>
          )}
        </div>
      ))}
    </dl>
  );
}

/* the small label over a section's heading */
function Eyebrow({ children }: { children: string }) {
  return (
    <p className={styles.eyebrow}>
      <span>
        <Snowflake aria-hidden="true" size={18} />
      </span>
      {children}
    </p>
  );
}

/*
  The how-to for answering a poll, right under the title so a link to #how-to lands on it.
  Everything inside a Key, and the "Thank you!", is worded exactly as the poll words it: if
  the poll changes, change it here too.
*/
const materialExamples = eitherOf.format(materials.slice(0, 3).map((material) => material.name.toLowerCase()));

const steps: { title: string; body: ReactNode }[] = [
  {
    title: "Open your link",
    body: (
      <p>
        No account, no login, nothing to install. The questions are on one side and a 3D preview
        is on the other. On a phone the preview is at the top and the questions scroll under it.
      </p>
    ),
  },
  {
    title: "Choose what you want",
    body: (
      <p>
        Two buttons at the top: <Key>Necklace</Key> or <Key>Collar</Key>. Then choose who it is
        for, male or female. The questions after that depend on which of the two you picked.
      </p>
    ),
  },
  {
    title: "Answer the questions",
    body: (
      <>
        <p>
          They appear one at a time: answer one and the next shows up. The preview updates as you
          answer. Drag to turn it, scroll or pinch to zoom.
        </p>
        <p>
          The last questions are about materials, such as {materialExamples}. There is one for
          each part, and each part can have a different one.
        </p>
        <p>
          Until you send, you can change any answer as often as you like.{" "}
          <a className={styles.textLink} href="#piece">
            See everything you can choose
          </a>
        </p>
      </>
    ),
  },
  {
    title: "Send your answers",
    body: (
      <p>
        When every question is answered, <Key>Send my answers</Key> at the bottom lights up. Press
        it and it asks once more: <Key>Yes, send them</Key> or <Key>Not yet</Key>. Nothing is sent
        before you press <Key>Yes, send them</Key>. After that the page says “Thank you!” and
        lists what was sent.
      </p>
    ),
  },
];

const goodToKnow: ReactNode[] = [
  "Each link takes one answer. After sending, it can’t be changed, and opening the link again only says the poll has been answered.",
  "Keep your link to yourself. It keeps the first answer sent through it, whoever sends it.",
  "The preview is an estimate, not the final model.",
  "If the preview doesn’t show, you can still answer the questions and send them.",
  <>
    Changing an earlier answer is fine. Some later questions may appear or disappear, for example
    when going from <Key>Text</Key> to <Key>Both</Key>.
  </>,
  <>
    Long text on a collar can look the same at <Key>Medium</Key> and <Key>Large</Key>: it is never
    made bigger than fits around the collar.
  </>,
  "The exact position, size and thickness are not asked. I set those myself when I make the mod.",
  "Own fonts and own pictures can’t be used in a poll.",
];

/*
  The baubles hang in rows of up to six, three on a phone, with the rows kept as even as they
  can be: seven materials hang four and three, not six and one. The bauble that starts a row
  also draws the rail for it.
*/
const evenRows = (most: number) => Math.ceil(materials.length / Math.ceil(materials.length / most)) || 1;
const perRow = { wide: evenRows(6), narrow: evenRows(3) };
const baubleRows = { "--wide": perRow.wide, "--narrow": perRow.narrow } as CSSProperties;

export default function ChristmasMarketPage() {
  return (
    <main className={`${styles.page} ${displayFont.variable} ${bodyFont.variable}`} id="top">
      <MaterialDefs />

      <header className={styles.topbar}>
        <a className={styles.brand} href="#top" aria-label="Back to the top">
          <Snowflake aria-hidden="true" size={18} />
          <span>Raya at the Christmas Market</span>
        </a>
        <nav className={styles.nav} aria-label="Christmas Market page navigation">
          <a href="#how-to">How to</a>
          <a href="#piece">The piece</a>
          <a href="#personalise">Text &amp; symbol</a>
          <a href="#materials">Materials</a>
        </nav>
      </header>

      {/*
        Header stage. The necklace viewer sits in viewerSlot with the moon ring behind it, and
        brings its own model pickers: a button per necklace pinned to the slot's left edge, and
        a button per collar pinned to its right edge. controlsSlot is still empty: once it has
        children (the combination buttons) it becomes a column beside the viewer on desktop and
        stacks underneath on small screens.
      */}
      <section className={styles.hero}>
        <WinterScene />
        <div className={styles.garland} aria-hidden="true" />
        <div className={styles.stage}>
          <div className={styles.viewerSlot}>
            <NecklaceViewer />
          </div>
          <div className={styles.controlsSlot} />
        </div>
      </section>

      <section className={styles.intro}>
        <div className={styles.introInner}>
          <p className={styles.eventLabel}>
            <Snowflake aria-hidden="true" size={15} />
            Christmas Market · made to order
            <Snowflake aria-hidden="true" size={15} />
          </p>
          <h1>
            Custom necklaces <em>&amp;</em> collars
          </h1>
          <p className={styles.lede}>
            A necklace or a collar with your own text, a symbol, or both, and every part of it in
            the material you like best.
          </p>
          <div className={styles.divider} aria-hidden="true">
            <Snowflake size={18} />
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.tinted} ${styles.howto}`} id="how-to">
        <div className={styles.inner}>
          <div className={styles.sectionHead}>
            <Eyebrow>How to</Eyebrow>
            <h2>How to answer your poll</h2>
            <p>
              You get a link from me. It opens a poll that asks what necklace or collar you would
              like, and shows it in 3D while you answer. Your answers come to me, and I make the
              finished mod from them.
            </p>
          </div>

          <div className={styles.howtoGrid}>
            <ol className={styles.steps} role="list">
              {steps.map(({ title, body }, index) => (
                <li key={title}>
                  <span className={styles.stepNumber} aria-hidden="true">
                    {index + 1}
                  </span>
                  <div>
                    <h3>{title}</h3>
                    {body}
                  </div>
                </li>
              ))}
            </ol>

            <aside className={styles.notes} aria-labelledby="good-to-know">
              <h3 id="good-to-know">Good to know</h3>
              <ul>
                {goodToKnow.map((note, index) => (
                  <li key={index}>
                    <Snowflake aria-hidden="true" size={15} />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section className={styles.section} id="piece">
        <div className={styles.inner}>
          <div className={styles.sectionHead}>
            <Eyebrow>The piece</Eyebrow>
            <h2>Necklace or collar</h2>
            <p>
              Start by picking which one you want, and who it is for: male or female. Everything
              else builds on that.
            </p>
          </div>

          <div className={styles.pieceGrid}>
            {pieces.map(({ id, name, model, description, asks, parts }) => (
              <article className={styles.pieceCard} key={id}>
                <div className={styles.pieceArt}>
                  <PieceViewer model={model} name={name.toLowerCase()} />
                </div>
                <div className={styles.pieceBody}>
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <Asks asks={asks} />
                  <p className={styles.parts}>
                    <strong>A material for each part you have:</strong>{" "}
                    {list.format(parts.map((part) => `the ${part}`))}.{" "}
                    <a className={styles.textLink} href="#materials">
                      See the materials
                    </a>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.tinted}`} id="personalise">
        <div className={styles.inner}>
          <div className={styles.sectionHead}>
            <Eyebrow>Text &amp; symbol</Eyebrow>
            <h2>Text, a symbol, or both</h2>
            <p>
              A necklace can carry any of the three. A collar always has text, and a symbol beside
              it if you want one.
            </p>
          </div>

          <div className={styles.tagGrid}>
            {lettering.map(({ kind, title, description, asks }) => (
              <article className={styles.tag} key={kind}>
                <div className={styles.tagArt}>
                  <TagSketch kind={kind} />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <Asks asks={asks} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} id="materials">
        <div className={styles.inner}>
          <div className={styles.sectionHead}>
            <Eyebrow>Materials</Eyebrow>
            <h2>A material for every part</h2>
            <p>
              Every material question offers the same list, and each part can have a different
              one. Right now the list is {list.format(materials.map((material) => material.name.toLowerCase()))}.
            </p>
          </div>

          <ul className={styles.baubles} style={baubleRows}>
            {materials.map((material, index) => (
              <li
                className={[
                  styles.baubleItem,
                  index % perRow.wide === 0 && styles.railWide,
                  index % perRow.narrow === 0 && styles.railNarrow,
                ]
                  .filter(Boolean)
                  .join(" ")}
                key={material.id}
              >
                <span className={styles.hang}>
                  <Bauble material={material} />
                </span>
                <span className={styles.baubleName}>{material.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.closing}>
        <svg className={styles.drift} viewBox="0 0 1440 52" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,0 H1440 V20 C1320,50 1200,10 1080,28 C960,46 840,12 720,26 C600,40 480,8 360,28 C240,48 120,14 0,32 Z" />
        </svg>
        <Snowfall count={18} seed={23} />
        <div className={styles.closingInner}>
          <p className={styles.closingLabel}>See you at the market</p>
          <h2>Tell me what yours should say</h2>
          <p>
            Come find me at the Christmas Market with your piece, your text or symbol, and your
            materials.
          </p>
          <div className={styles.actions}>
            <a className={styles.button} href="mailto:contact@serahill.net">
              <Mail aria-hidden="true" size={18} />
              Email me
            </a>
            <p className={styles.discord}>
              Quicker on Discord, where I&apos;m <strong>Raya</strong>
            </p>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>Made by Raya · Christmas Market 2026</p>
        <Link href="/">Back to serahill.net</Link>
      </footer>
    </main>
  );
}
