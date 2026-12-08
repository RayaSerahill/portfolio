import { Cormorant_Garamond, Quicksand } from "next/font/google";
import Link from "next/link";
import { Mail, Snowflake } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { Bauble, MaterialDefs, TagSketch, materials } from "./Illustrations";
import { NecklaceViewer, PieceViewer } from "./NecklaceViewer";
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

/* Add chain type names here and they are listed on the necklace card. */
const chainTypes: string[] = [];

/* `model` is the piece from the header's viewer that the card shows turning in 3D */
const pieces = [
  {
    id: "necklace",
    name: "Necklace",
    model: "necklace",
    description:
      "Hangs on a chain, and comes with the most to play with: pick the chain type, then a metal for every part.",
    choices: [
      "Text, logo, or both",
      "Chain type",
      "Metal for the chain",
      "Metal for the text",
      "Metal for the symbol",
    ],
  },
  {
    id: "choker",
    name: "Choker",
    model: "shie",
    description: "Sits close around the neck and carries your text, your logo, or both.",
    choices: ["Text, logo, or both", "Decorations", "Metal finish"],
  },
] as const;

const personalisations = [
  {
    kind: "text",
    title: "Text",
    description: "Just words. A name, a nickname, whatever you want it to say.",
  },
  {
    kind: "symbol",
    title: "Logo",
    description: "Just a logo or a symbol, no text needed.",
  },
  {
    kind: "both",
    title: "Text + logo",
    description: "Both of them together on the same piece.",
  },
] as const;

const eitherOf = new Intl.ListFormat("en", { type: "disjunction" });

/* A button or an answer in the poll. The text inside is word for word what the poll shows. */
function Key({ children }: { children: string }) {
  return <span className={styles.key}>{children}</span>;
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
          <a href="#personalise">Text &amp; logo</a>
          <a href="#metal">Metals</a>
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
            Custom necklaces <em>&amp;</em> chokers
          </h1>
          <p className={styles.lede}>
            A necklace or a choker with your own text, your own logo, or both, finished in the
            metal you like best.
          </p>
          <div className={styles.divider} aria-hidden="true">
            <Snowflake size={18} />
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.tinted} ${styles.howto}`} id="how-to">
        <div className={styles.inner}>
          <div className={styles.sectionHead}>
            <p className={styles.step}>
              <span>
                <Snowflake aria-hidden="true" size={18} />
              </span>
              How to
            </p>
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
            <p className={styles.step}>
              <span>01</span>The piece
            </p>
            <h2>Necklace or choker</h2>
            <p>Start by picking which one you want. Everything else builds on that.</p>
          </div>

          <div className={styles.pieceGrid}>
            {pieces.map(({ id, name, model, description, choices }) => (
              <article className={styles.pieceCard} key={id}>
                <div className={styles.pieceArt}>
                  <PieceViewer model={model} name={name.toLowerCase()} />
                </div>
                <div className={styles.pieceBody}>
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <p className={styles.chooseLabel}>You choose</p>
                  <ul className={styles.chooseList}>
                    {choices.map((choice) => (
                      <li key={choice}>
                        <Snowflake aria-hidden="true" size={15} />
                        {choice}
                      </li>
                    ))}
                  </ul>
                  {id === "necklace" && chainTypes.length > 0 && (
                    <>
                      <p className={styles.chooseLabel}>Chain types</p>
                      <ul className={styles.chipList}>
                        {chainTypes.map((type) => (
                          <li key={type}>{type}</li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.tinted}`} id="personalise">
        <div className={styles.inner}>
          <div className={styles.sectionHead}>
            <p className={styles.step}>
              <span>02</span>Text &amp; logo
            </p>
            <h2>Your text, your logo, or both</h2>
            <p>Each one works on its own, and they work together too.</p>
          </div>

          <div className={styles.tagGrid}>
            {personalisations.map((option) => (
              <article className={styles.tag} key={option.kind}>
                <div className={styles.tagArt}>
                  <TagSketch kind={option.kind} />
                </div>
                <h3>{option.title}</h3>
                <p>{option.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} id="metal">
        <div className={styles.inner}>
          <div className={styles.sectionHead}>
            <p className={styles.step}>
              <span>03</span>Metal
            </p>
            <h2>Five metal finishes</h2>
            <p>Silver, black metallic, gold, rose gold, or holographic.</p>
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
            Come find me at the Christmas Market with your piece, your text or logo, and your
            metals.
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
