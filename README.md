# Fred & Jamie — Wedding RSVP Website

## Project Overview

This is a responsive, single-page wedding RSVP website built to provide an elegant user experience for guests and hosts. Guests can RSVP for events, update their responses, and enjoy a beautiful interface with subtle animations and minimalist design. Data is securely stored in a Google Sheet using Google Apps Script as the backend/middleware for API calls.

---

## Current Features

### 1. **Frontend**
- Built with **React** and styled using **Tailwind CSS** for a modern and responsive user interface.
- Key sections:
  - **Hero**: A beautiful intro with a photo frame of the couple and subtle ornaments.
  - **Our Story / Gallery**: Three framed photos with captions.
  - **Celebrations**: A card per event with time, venue and dress code, with a clickable address and an add-to-calendar button once those details are set.
  - **More details**: A pop-up per event with its own schedule and travel notes, which can be shared directly by adding `#july10` or `#december` to the end of an invitation link.
  - **FAQ**.
  - **RSVP Form**:
    - Users can RSVP by submitting their first name, last name, and event attendance preferences, or by letting the couple know they can't attend.
    - Attending guests can add a phone number or email and dietary needs. Both are optional and are never shown back on the site.
    - Guests can prefill their previous responses using an automatic look-up system.
    - Error handling for invalid inputs or missing selections.
    - Real-time form feedback with clear inline messages, duplicate prompts, and confirmation messages.
  - **Interactive UI Components:** Input fields, calendars, checkboxes, toast notifications, and more make the experience seamless and user-friendly.
- Fully responsive across devices (desktop, tablet, and mobile).

### 2. **Middleware (Google Apps Script)**
- Replaces traditional backend functionality by:
  - Fetching (GET) existing RSVP details from a Google Sheet based on guest names.
  - Storing or updating (POST) new RSVP responses.
- Lightweight integration ensuring fast and secure communication between the frontend and Google Sheets database.

### 3. **Dynamic Petals Animation**
- An interactive animation of petals flowing across the screen, with randomized placement and movement for a visually dynamic experience.

---

## Technologies Used

### Frontend
- **React**: Component-driven UI.
- **Tailwind CSS**: Utility-first CSS framework for styling.
- **JavaScript (ES6+ features)**.

### Middleware
- **Google Apps Script**: API handling and direct integration with Google Sheets for data storage.

### Build/Configuration Tools
- **Craco**: Configuration override for Create React App (`craco.config.js`).
- **PostCSS**: CSS transformations for styling enhancements.
- **Yarn**: For dependency and package management.

---

## How It Works

1. **RSVP Process**:
   - Guests fill in their first name, last name, and attendance preferences in the form.
   - The app checks with Google Apps Script for an existing RSVP:
     - If found, previous details prefill the form and guests can update their response.
     - If not, a new RSVP is submitted.
   - The form validates all inputs and ensures the guest has chosen an event or declined.
   - Feedback is provided via loading states, success confirmations, and error messages.

2. **Data Handling**:
   - RSVP data (first name, surname, attendance prefs) is securely stored in a Google Sheet.
   - Input sanitization and duplicate protection ensure data integrity.

3. **Animation**:
   - Subtle petal animations visually enhance the website, with fully randomized placement and motion.

---

## Folder Structure

The current structure reflects the separation of concerns with clearly defined modules and responsibilities:
- **Google Apps Script setup**: With Google Sheets, you’ll need to configure the backend as detailed in `/apps-script/SETUP.md`.

---

### Frontend Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd wedding-rsvp-site/frontend
   ```

2. **Install dependencies with Yarn:**
   ```bash
   yarn install
   ```

3. **Configure environment variables:**
   - Create a `.env` file in the `frontend` folder.
   - Add your Google Apps Script Web App URL for the RSVP backend:
     ```env
     REACT_APP_RSVP_ENDPOINT=[YOUR_APPS_SCRIPT_WEB_APP_URL]
     ```

4. **Start the development server:**
   ```bash
   yarn start
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser to view the site.

---

### Editing the Content

Story photos and captions, event details, the RSVP-by date (`RSVP_BY`), the schedule, travel notes and FAQs all live in `frontend/src/config.js`. Photo files go in `frontend/public`, which is published: use web-sized copies with location data removed, and keep originals in the git-ignored `photos-original/` folder. Text in `[square brackets]` is a placeholder to replace.

---

### Invitation Links

Each group of guests has its own link, `<site address>/?invite=<code>`, which shows and takes RSVPs for only the events that group is invited to. The codes and their events are in `INVITES` in `frontend/src/config.js`. Without a valid code, the site shows the story and asks guests to open the link from their invitation.

The links hide events on the page only: both events and all codes can still be found in the site's code. A link also works for anyone it is forwarded to.

In components, use `GUEST_EVENTS` from `frontend/src/lib/invite.js` rather than `EVENTS`, so guests don't see an event they aren't invited to.

---

### Backend Setup

Setup for the backend is handled through Google Apps Script. Refer to the `/apps-script/SETUP.md` file for detailed instructions on:
- Setting up the Google Sheet
- Copying and pasting the `/apps-script/Code.gs` file
- Deploying the script as a web application
- Acquiring the Web App URL to use in the frontend

---

### Build and Deployment

#### Frontend Deployment
1. **Build the production-ready files:**
   ```bash
   yarn build
   ```
   This will generate files in the `build` directory.

2. Host your files:
   - Upload to your preferred hosting provider (e.g., Vercel, Netlify, AWS S3, or Firebase Hosting).

#### Backend Deployment
Once the Google Apps Script is deployed, the endpoint URL will serve as the backend for RSVP lookups and submissions.

---

### Project Structure

Below is the high-level structure of the project: