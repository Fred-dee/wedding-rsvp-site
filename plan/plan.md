# Fred & Jamie — Wedding RSVP Website

A refined single-page wedding site where guests read a short welcome, look at a few story moments and RSVP for one or both celebrations.
Responses go straight into a Google Sheet through the couple's own Google Apps Script. Returning guests are recognised by name and can update their answer.

## Who it's for
- **Guests**: want to RSVP quickly on a phone or laptop and change their answer later without making a duplicate.
- **Fred & Jamie (hosts)**: want every response in one Google Sheet, one row per guest, always current.

## Core features and experience
- **Hero**: "Fred & Jamie", a one-line welcome and a framed couple-photo placeholder.
- **Our Story / Gallery**: 3 framed photo placeholders, each with a short caption. They sit side by side on desktop and stack on phones.
- **RSVP form**:
    - First Name and Surname (both required).
    - Attendance checkboxes: "July 10, 2027" and "December 2027 (Date TBC)". At least one must be ticked.
    - Clear inline messages if anything is missing.
- **Automatic lookup**: once a guest has typed both names and moves on (or stops typing for a moment), the site quietly checks the sheet. If they already responded, their saved choices are ticked, a small note says "Welcome back — we found your RSVP", and the button changes to **"Update RSVP"**.
- **Duplicate protection**: if a guest submits and a matching name already exists (and they haven't confirmed an update), an inline prompt shows their previous choices with an **"Update My RSVP"** button that resends with the update confirmed.
- **Submit feedback**: the button shows a loading state while sending. A confirmation then shows the guest's name and the event(s) they chose, and says clearly whether it was a **new RSVP** or an **updated RSVP**.
- **Error handling**: if the sheet can't be reached, a short "Something went wrong, please try again" message shows and the form keeps what the guest entered.
- **Ready-to-paste Google Apps Script**: a script and step-by-step setup notes for the couple's Google Sheet. It handles the lookup, the duplicate check (names matched without regard to case or extra spaces) and the insert or update, using the exact request and response formats in the brief.

## User flow
1. A guest opens the site, sees Fred & Jamie and the welcome line, and scrolls through the story.
2. In the RSVP section they type their first name and surname.
3. The site checks for an existing response. If one is found, it ticks their previous choices and the button reads "Update RSVP".
4. They tick one or both events and submit, and see a loading state.
5. They see a confirmation, for example "Thank you, Jamie Smith — your RSVP for July 10, 2027 is confirmed" (or "updated").
6. If the sheet reports a duplicate, they see their previous choices, tap "Update My RSVP" and then see the "updated" confirmation.

## UI/UX feel
- Warm paper/parchment background. Royal blue for headings and main elements, burnt orange for small accents and buttons.
- Elegant serif type throughout, like a well-set book.
- Sections are introduced like book chapters ("Chapter I — The Beginning", "Chapter II — Our Story", "Chapter III — Join Us"), with thin rule dividers.
- Small, sparse star and petal motifs hint at anime without clutter. A few petals may drift gently in the hero only.
- Lots of white space, minimal copy and soft fade-in on scroll. All content stays readable without animation.
- Fully responsive and lightweight: no extra libraries beyond what's needed.

## Implementation phases
- **Phase 1 — MVP (built now)**: the whole single-page site (hero, story/gallery, RSVP form with validation), automatic lookup and pre-fill, duplicate prompt and update flow, loading, success and error states, the ready-to-paste Apps Script with setup notes, and a single clearly marked spot for the endpoint URL.
- **Phase 2**: real photos and captions, final copy, venue/date details for December once confirmed, optional fields (guest count, dietary notes).
- **Phase 3**: extras such as a schedule/venue map, add-to-calendar links and a simple host view of totals per event.

## Assumptions
- Couple names shown as "Fred & Jamie". The welcome line and captions are short editable placeholders, and no story facts are invented.
- The endpoint stays as `[YOUR_APPS_SCRIPT_WEB_APP_URL]` until the real URL is provided. Until then, the site shows a polite "RSVP not connected yet" message instead of failing silently. The form is never faked.
- The site talks to the Apps Script directly from the browser (GET for lookup, POST with `text/plain;charset=utf-8`), exactly as specified. No separate server or database is used.
- Lookup is automatic only. No separate "Already RSVPed?" link (as chosen).
- Photo spots are elegant labelled empty frames (as chosen).
- Name matching ignores capitals and extra spaces. Two different guests with exactly the same full name would share one RSVP.
- The sheet stores first name, surname, the two attendance answers and the last-updated time.
- Chapter-style headings and the star/petal motifs are the only book/anime nods. No characters, logos or copyrighted artwork are used.
