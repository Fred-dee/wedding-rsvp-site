import {COUPLE, UPDATES_NOTE} from "@/config";
import {GUEST_EVENTS} from "@/lib/invite";
import {Chapter, Reveal} from "@/components/Ornaments";
import {EventDetails} from "@/components/EventDetails";
import {useEventHash} from "@/hooks/useEventHash";
import {downloadIcs} from "@/lib/calendar";

const FACTS = [
  ["time", "When"],
  ["venue", "Where"],
  ["address", "Address"],
  ["dressCode", "Dress code"],
];

// The address links to `mapUrl`. A map link pasted straight into `address` works too.
const Address = ({ ev }) => {
  const isUrl = /^https?:\/\//.test(ev.address);
  const href = ev.mapUrl || (isUrl ? ev.address : "");
  if (!href) return ev.address;
  return (
    <a className="link-quiet" href={href} target="_blank" rel="noreferrer" data-testid={`details-${ev.key}-map`}>
      {isUrl ? "View on map" : ev.address}
    </a>
  );
};

const EventCard = ({ ev, open, onOpenChange }) => (
  <article className="event-card" data-testid={`details-${ev.key}`}>
    <p className="card-note">{ev.note}</p>
    <h3 className="card-title">{ev.label}</h3>
    <dl className="event-facts">
      {FACTS.filter(([field]) => ev[field]).map(([field, label]) => (
        <div key={field}>
          <dt>{label}</dt>
          <dd>{field === "address" ? <Address ev={ev} /> : ev[field]}</dd>
        </div>
      ))}
    </dl>
    <div className="card-actions">
      <EventDetails ev={ev} open={open} onOpenChange={onOpenChange} />
      {ev.date && (
        <button type="button" className="link-quiet" data-testid={`details-${ev.key}-calendar`}
          onClick={() => downloadIcs(ev, `${COUPLE.first} & ${COUPLE.second}'s wedding`)}>
          Add to calendar
        </button>
      )}
    </div>
  </article>
);

export const Celebrations = () => {
  const { openKey, open, close } = useEventHash();
  return (
    <section id="details" className="section" data-testid="details-section">
      <Chapter number="III" kanji="第三章" title={GUEST_EVENTS.length > 1 ? "The Celebrations" : "The Celebration"} id="details" note={UPDATES_NOTE} />
      <div className={`cards ${GUEST_EVENTS.length === 1 ? "is-single" : ""}`}>
        {GUEST_EVENTS.map((ev, i) => (
          <Reveal key={ev.key} delay={i * 0.12}><EventCard ev={ev} open={openKey === ev.key} onOpenChange={(o) => (o ? open(ev.key) : close())} /></Reveal>
        ))}
      </div>
    </section>
  );
};
