# Google Apps Script Backend Setup

This document provides step-by-step instructions to set up the backend for the Fred & Jamie RSVP website using Google Apps Script and Google Sheets.

---

## Prerequisites

1. **Google Account**: Ensure you have access to a Google account.
2. **Google Sheets**: You will create a new Google Sheet to store the RSVP data.
3. **Apps Script**: The Google Apps Script environment is integrated into Google Sheets.

---

## Steps to Set Up the Backend

### 1. Create a Google Sheet
1. Open [Google Sheets](https://sheets.google.com/).
2. Create a new spreadsheet.
3. Rename the spreadsheet to something meaningful, like `Wedding RSVP`.

---

### 2. Open Apps Script from the Sheet
1. In your Google Sheet, click on **Extensions → Apps Script** from the top menu.
2. A new tab will open in your browser, taking you to the Apps Script editor.

---

### 3. Add the Backend Code
1. Copy the contents of the `Code.gs` file provided in `/apps-script/Code.gs`.
2. Paste the code into the default script file named `Code.gs` in the Apps Script editor.
3. Save your script by clicking **File → Save**, and name your project, for instance, `Wedding RSVP Backend`.

---

### 4. Publish as a Web App
1. In the Apps Script editor, click on **Deploy → New deployment** in the top-right menu.
2. Select **Web app** as the deployment type.
3. Fill in the required information:
   - **Description**: Provide a meaningful description for the deployment (e.g., `RSVP Backend`).
   - **Execute as:** Select `Me` (your Google account).
   - **Who has access:** Set to `Anyone` if you want to make the API publicly accessible (ensure this matches your intended use case).

4. Click **Deploy** and authorize the script by following the prompts (you may need to grant permissions for the script to access your Google account resources).
5. Once deployed, you'll be provided with the **Web App URL**. Copy this URL.

---

### 5. Update the Frontend with the Backend URL
1. Navigate to the frontend of your project, specifically to the `.env` file.
2. Replace the placeholder `[YOUR_APPS_SCRIPT_WEB_APP_URL]` with the Web App URL you copied in Step 4:
   ```env
   REACT_APP_RSVP_ENDPOINT=<Web_App_URL>
   ```
3. Save the changes.

---

### 6. Test the API
- You can now test the backend API by sending GET or POST requests to the Web App URL.

#### Example GET Request (using a browser or tool like Postman):

# Connecting the RSVP form to Google Sheets

1. Create a new Google Sheet (any name).
2. In the sheet: **Extensions → Apps Script**. Delete the sample code and paste everything from `Code.gs`. Save.
3. Click **Deploy → New deployment** → type **Web app**.
    - Execute as: **Me**
    - Who has access: **Anyone**
4. Click **Deploy**, authorise when asked, and copy the **Web app URL** (ends in `/exec`).
5. Open `frontend/src/config.js` and replace `[YOUR_APPS_SCRIPT_WEB_APP_URL]` with that URL.

A tab called **RSVPs** is created automatically on the first request. One row per guest; names are matched ignoring capitals and extra spaces.

If you edit the script later, use **Deploy → Manage deployments → Edit → New version** so the same URL keeps working. Update the script **before** publishing a site version that sends new fields, or the old script will ignore them.

In the two event columns, **TRUE** means attending, **FALSE** means declined and **blank** means the guest's invitation link didn't include that event.

**Contact** and **Dietary** are optional and saved in columns H and I (added automatically to an existing sheet). The site never shows them back, because anyone can look up a name. If a returning guest leaves them blank, the saved details are kept.

## API
- `GET ?firstName=..&surname=..` → `{ found, july10, december }` (`null` = not asked)
- `POST` (body as `text/plain;charset=utf-8` JSON `{ firstName, surname, july10, december, contact, dietary, confirmUpdate }`; leave out events the guest isn't invited to)
  → `{ status: "created" }`, `{ status: "updated" }` or `{ status: "duplicate", existing: { july10, december } }`