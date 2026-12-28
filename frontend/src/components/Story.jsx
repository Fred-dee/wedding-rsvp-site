import {motion} from "framer-motion";
import {STORY} from "@/config";
import {Chapter} from "@/components/Ornaments";

const PLATES = [
  { n: "I", cls: "" },
  { n: "II", cls: "lg:mt-24" },
  { n: "III", cls: "lg:mt-8" },
];

export const Story = () => (
  <section id="story" className="section" data-testid="story-section">
    <Chapter number="II" kanji="第二章" title="Our Story" id="story" />
    <div className="plates">
      {STORY.map((photo, i) => (
        <motion.figure
          key={photo.src}
          className={`plate ${PLATES[i % PLATES.length].cls}`}
          data-testid={`story-plate-${i + 1}`}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -6 }}
        >
          <div className="plate-frame">
            <div className="frame-inner has-photo">
              <img src={`${process.env.PUBLIC_URL}/${photo.src}`} alt={photo.alt} loading="lazy"
                className="w-full h-full object-cover" style={{ objectPosition: photo.position }} />
            </div>
          </div>
          <figcaption className="plate-cap">
            <span className="plate-num">Plate {PLATES[i]?.n ?? i + 1}</span>
            <span data-testid={`story-caption-${i + 1}`}>{photo.caption}</span>
          </figcaption>
        </motion.figure>
      ))}
    </div>
  </section>
);
