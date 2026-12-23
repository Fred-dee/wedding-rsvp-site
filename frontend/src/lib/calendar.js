const isPlaceholder = (s) => !s || s.startsWith("[");
const escapeText = (s) => s.replace(/([\\;,])/g, "\\$1").replace(/\n/g, "\\n");
const compact = (s) => s.replace(/[-:]/g, "");

const nextDay = (date) => {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
};

export function buildIcs(ev, title) {
  // Timed entries carry no zone, so they show at the venue's local clock time.
  const when = ev.start
    ? [
        `DTSTART:${compact(ev.date)}T${compact(ev.start)}00`,
        ev.end && `DTEND:${compact(ev.end > ev.start ? ev.date : nextDay(ev.date))}T${compact(ev.end)}00`,
      ]
    : [`DTSTART;VALUE=DATE:${compact(ev.date)}`, `DTEND;VALUE=DATE:${compact(nextDay(ev.date))}`];
  const location = [ev.venue, ev.address].filter((s) => !isPlaceholder(s)).join(", ");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding//RSVP//EN",
    "BEGIN:VEVENT",
    `UID:${ev.key}-${ev.date}@wedding-rsvp-site`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d{3}/g, "")}`,
    ...when,
    `SUMMARY:${escapeText(title)}`,
    location && `LOCATION:${escapeText(location)}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ]
    .filter((line, i, all) => line || i === all.length - 1)
    .join("\r\n");
}

export function downloadIcs(ev, title) {
  const url = URL.createObjectURL(new Blob([buildIcs(ev, title)], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `wedding-${ev.date}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
