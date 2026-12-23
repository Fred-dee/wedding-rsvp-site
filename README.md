# Fred & Jamie — Wedding RSVP Website

## Project Overview
This project is a responsive single-page RSVP website created for a wedding, featuring a beautiful modern design with refined aesthetics, smooth animations, and form validation. The backend is powered by Google Apps Script, while the frontend is built with React using Tailwind CSS.

### Features
- Hero section with animations and photo frame
- "Our Story" section with placeholders for gallery images and captions
- RSVP form with live lookup, validation, duplicate handling, and auto-updates
- Responsive design for mobile and desktop users
- Smooth scroll and elegant motion effects

## Technologies Used
- **Frontend:** React, Tailwind CSS, Framer Motion
- **Backend:** Google Apps Script
- **Deployment:** Google Sheets integration (for storing RSVPs)

---

## Getting Started

### Prerequisites
- **Node.js**: Version 16.x or greater
- **Yarn**: Install via `npm install -g yarn`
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