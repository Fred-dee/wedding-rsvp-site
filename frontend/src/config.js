// Paste your Google Apps Script Web App URL here (ends in /exec)
export const RSVP_ENDPOINT = "https://script.google.com/macros/s/AKfycbwmraDsi-da9UhKcob9KmQ-TasknURFg24wwBBZy49SY94c3xvhamDSTPdIlu35J_ll/exec";

export const COUPLE = { first: "Fred", second: "Jamie" };

// Shown by the hero's RSVP button, or "" to hide it. The form stays open after this date.
export const RSVP_BY = "March 31, 2027";

// Shown under the celebrations heading, or "" to hide it.
export const UPDATES_NOTE = "We will update this page as details are confirmed, so please keep your invitation link and check back from time to time.";

// The "Our Story" photos, in order. Files live in frontend/public. Use web-sized
// copies without location data: everything in that folder is published.
//   position   which part to keep when the photo is cropped, e.g. "top" or "center"
export const STORY = [
  { src: "story-first-date.jpg", alt: "Fred and Jamie taking a selfie in a car", caption: "Our first date", position: "top" },
  { src: "story-wedding.jpg", alt: "Fred and Jamie smiling, dressed up for a wedding", caption: "Dressed for a wedding", position: "center" },
  { src: "story-goofy.jpg", alt: "Fred and Jamie laughing in a garden, one of them kicking a foot towards the camera", caption: "Never too serious", position: "center" },
];

// ---------------------------------------------------------------------------
// Everything in [square brackets] below is a placeholder: replace it with the
// real details. Nothing outside this file needs to change.
// ---------------------------------------------------------------------------

// Keep `key` as it is: it links each event to its column in the Google Sheet.
//   date       "YYYY-MM-DD", or null while undecided (hides "Add to calendar")
//   start/end  24-hour "HH:MM" for the calendar file, or null for an all-day entry
//   address    the written address, or a map link (shown as "View on map")
//   mapUrl     a Google Maps link that makes the written address clickable, or ""
//   schedule   the running order, shown under "More details"; [] hides it
//   travel     travel and accommodation notes, same place; [] hides them
//              `links` is optional: [{ label: "Hotel name", url: "https://..." }]
export const EVENTS = [
  {
    key: "july10",
    label: "July 10, 2027",
    full: "July 10, 2027",
    note: "Traditional Ceremony",
    date: "2027-07-10",
    start: null,
    end: null,
    time: "13:00 SAST",
    venue: "Dilapisho Family Home",
    address: "34 Bornite Rd, Carletonville, 2499, Gauteng, South Africa",
    dressCode: "Cultural Traditional Attire/Black tie",
    mapUrl: "https://maps.app.goo.gl/1LBbKgpyNYdHbxon9",
    schedule: [
      { time: "[Time]", title: "[Guests arrive]", text: "[A short note for guests]" },
      { time: "[Time]", title: "[Ceremony]", text: "[A short note for guests]" },
      { time: "[Time]", title: "[Reception]", text: "[A short note for guests]" },
      { time: "[Time]", title: "[Dinner]", text: "[A short note for guests]" },
    ],
    travel: [
      {
        title: "Transport note",
        text: "Please note that ride-hailing services like Uber may be limited or unreliable to and from the ceremony venue. To ensure a smooth journey, we recommend planning ahead by renting a vehicle, booking nearby accommodation, or arranging a ride-share with local guests."
      },
      { title: "Getting there", text: "[Directions, nearest airport or station]", links: [] },
      { title: "Parking", text: "[Where to park, and any drop-off point]", links: [] },
      { title: "Where to stay", text: "[Suggested places to stay near the venue]", links: [] },
    ],
  },
  {
    key: "december",
    label: "December 2027",
    full: "December 2027 (Date TBC)",
    note: "Date TBC (White Wedding)",
    date: null,
    start: null,
    end: null,
    time: "[Time to be confirmed]",
    venue: "Valverde Eco Hotel",
    address: "Valverde Eco Hotel",
    dressCode: "Black tie",
    mapUrl: "https://maps.app.goo.gl/fGYjpQiXLjLNVMty5",
    schedule: [
      { time: "[Time]", title: "[Guests arrive]", text: "[A short note for guests]" },
      { time: "[Time]", title: "[Ceremony]", text: "[A short note for guests]" },
      { time: "[Time]", title: "[Reception]", text: "[A short note for guests]" },
      { time: "[Time]", title: "[Dinner]", text: "[A short note for guests]" },
    ],
    travel: [
      {
        title: "Transport note",
        text: "Please note that ride-hailing services like Uber may be limited or unreliable to and from the ceremony venue. To ensure a smooth journey, we recommend planning ahead by renting a vehicle, booking nearby accommodation, or arranging a ride-share with local guests."
      },
      { title: "Getting there", text: "[Directions, nearest airport or station]", links: [] },
      { title: "Parking", text: "[Where to park, and any drop-off point]", links: [] },
      { title: "Where to stay", text: "[Suggested places to stay near the venue]", links: [] },
    ],
  },
];

// One invitation link per group: <site address>/?invite=<code>
// Each link shows, and takes RSVPs for, only the events listed. Changing a code
// breaks links already sent. The plain address asks guests to use their link.
export const INVITES = [
  { code: "mfmkm7wb5k", events: ["july10", "december"] },
  { code: "s9qaps3ndh", events: ["july10"] },
  { code: "jd5nnh96r9", events: ["december"] },
];

// `events` is optional: it limits a question to guests invited to those events.
// Any answer that names one celebration needs it.
export const FAQS = [
  { q: "Can I change my RSVP later?", a: "Yes. Enter the same name in the RSVP form, and we will find your response so you can update it." },
  { q: "Can I bring a plus-one?", a: "Please note we have sent invitations to all guests individually. Should you wish to bring a plus-one, please contact us" },
  { events: ["july10"], q: "Are children welcome?", a: "Kids above 12 years of age are welcome to the celebration on the 10th of July, please reach out to us directly so we can account for the children" },
  { q: "What should I wear?", a: "Please see the dress code in the celebration details above." },
  { q: "Do you have a gift registry?", a: "We are very fortunate to have most of what we need. If you do wish to gift us, a monetary donation would be appreciated." },
];
