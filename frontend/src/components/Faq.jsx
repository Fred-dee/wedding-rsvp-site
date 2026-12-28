import {FAQS} from "@/config";
import {GUEST_EVENTS} from "@/lib/invite";
import {Chapter, Reveal} from "@/components/Ornaments";
import {Accordion, AccordionContent, AccordionItem, AccordionTrigger} from "@/components/ui/accordion";

const ITEMS = FAQS.filter((item) => !item.events || GUEST_EVENTS.some((ev) => item.events.includes(ev.key)));

export const Faq = () => (
  <section id="faq" className="section" data-testid="faq-section">
    <Chapter number="IV" kanji="第四章" title="Questions & Answers" id="faq" />
    <Reveal>
      <Accordion type="single" collapsible className="faq">
        {ITEMS.map((item, i) => (
          <AccordionItem key={item.q} value={item.q} className="faq-item" data-testid={`faq-item-${i + 1}`}>
            <AccordionTrigger className="faq-q">{item.q}</AccordionTrigger>
            <AccordionContent className="faq-a">{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Reveal>
  </section>
);
