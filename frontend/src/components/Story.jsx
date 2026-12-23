import {motion} from "framer-motion";
import {Chapter, Petal} from "@/components/Ornaments";

const PLATES = [
  { n: "I", caption: "[Where it all began]", cls: "" },
  { n: "II", caption: "[A favourite memory together]", cls: "lg:mt-24" },
  { n: "III", caption: "[The question]", cls: "lg:mt-8" },
];

export const Story = () => (
  <section id="story" className="section" data-testid="story-section">
    <Chapter number="II" kanji="第二章" title="Our Story" id="story" />
    <div className="plates">
      {PLATES.map((p, i) => (
        <motion.figure
          key={p.n}
          className={`plate ${p.cls}`}
          data-testid={`story-plate-${i + 1}`}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -6 }}
        >
          <div className="plate-frame">
            <div className="frame-inner">
              <Petal className="text-[var(--ember)] opacity-70" size={16} />
              <span className="frame-label">Photo {i + 1}</span>
            </div>
          </div>
          <figcaption className="plate-cap">
            <span className="plate-num">Plate {p.n}</span>
            <span data-testid={`story-caption-${i + 1}`}>{p.caption}</span>
          </figcaption>
        </motion.figure>
      ))}
    </div>
  </section>
);
