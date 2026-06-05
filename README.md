# notepad.md

A lightweight, premium, and fully-featured Markdown editor built directly as a Google Apps Script Web App. It auto-saves your notes directly to a Google Sheets database, supports responsive split-pane preview, customizable accent colors, global keyboard shortcuts, and standard document imports/exports.

🚀 **[Try the Live Web App](https://script.google.com/macros/s/AKfycbxd5zcwwNm_GyGqqe9HZEUVEHcLKPngMioW4afMcjAZOlh4nhGOtvzQ_u9GTlvaAV_X2g/exec)**

---

## Key Features

- **Triple Layout Modes**: Toggle seamlessly between **Split View**, **Editor Only**, and **Preview Only** layouts.
- **Collapsible Sidebar**: A smooth-sliding files manager listing all your saved notes. Collapsed states are animated and persisted globally in `localStorage`.
- **Markdown Insert Actions**:
  - **Inline Toolbar**: Injected directly above the editor pane for one-click access to markdown formatting elements.
  - **Insert Menu**: Dropdown in the top navigation bar containing blockquotes, codeblocks, media (links, images), headers, lists, and layout dividers.
  - **Smart Selection Highlights**: Inserting links or images automatically wraps the active text selection and highlights placeholder URLs (`https://example.com`) for immediate typing.
- **Custom Undo & Redo Stacks**:
  - Custom Vue-level reactive history stacks bypass browser-level history truncation during programmatic text area manipulation.
  - Automatically captures snapshots on word boundaries, spaces, newlines, copy-pastes, formatting insertions, and after a 1-second pause.
  - Full cursor position and selection range restoration upon undo/redo.
- **Near Real-Time Google Sheets Syncing**:
  - Smart 10-second polling interval query syncs note updates in the background.
  - Conflict-free merging only overwrites local copy if the user is not actively typing or saving.
- **Keyboard Shortcuts**:
  - `Ctrl + \` : Toggle Sidebar collapse state
  - `Ctrl + S` : Trigger manual save immediately (showing the saving loader)
  - `Alt + N` : Create a new note (bypasses browser "New Window" action)
  - `Ctrl + Z` : Undo editor changes
  - `Ctrl + Y` or `Ctrl + Shift + Z` : Redo editor changes
  - `Ctrl + B` : Make selection Bold (`**text**`)
  - `Ctrl + I` : Make selection Italic (`*text*`)
- **Personalized Themes**: Built-in support for **Light** and **Dark** modes, along with a custom Accent Color picker to style active UI nodes.
- **Import / Export**:
  - Import raw `.md` or `.txt` files directly into the editor.
  - Export your formatted notes as `.md` files or compile them as standalone `.html` pages.

---

## Technology Stack

- **Frontend**: Vue 3 (Global Composition API), Tailwind CSS (Runtime styling engine), marked.js (Markdown parsing), Material Design Icons (Font Icons).
- **Backend / Database**: Google Apps Script (`HtmlService`), Google Sheets (acting as a relational database table).
- **Tooling**: Google Clasp (`@google/clasp`) for local codebase syncing and deployment.

---

## File Structure

```
├── .clasp.json          # Clasp configuration containing the script ID
├── README.md            # Project documentation
└── src/
    ├── app.js           # Server-side Apps Script codebase (Google Sheets CRUD database functions)
    ├── appsscript.json  # Apps Script runtime configuration manifest
    └── index.html       # Client-side SPA markup, stylesheet layers, and Vue/Pinia logic
```

---

## Setup & Deployment

### 1. Create Database Sheet
1. Create a new Google Sheet.
2. Name the sheet/tab **`Notes`**.
3. Set up the required column headers in the first row (**Row 1**):
   ```text
   id	title	content	updated_at	created_at
   ```
4. Copy the **Spreadsheet ID** from the Sheet's URL (the long string of characters between `/d/` and `/edit`).

### 2. Deploy Codebase with Clasp
1. Authenticate with Clasp if you haven't: `clasp login`
2. Clone or bind to your script: `clasp clone <scriptId>` (Script ID is listed in `.clasp.json`).
3. Push files to the Apps Script cloud:
   ```bash
   clasp push
   ```

### 3. Configure Spreadsheet ID (Script Properties)
To avoid hardcoding credentials inside the repository, the Spreadsheet ID is retrieved dynamically from the Google Apps Script project properties under the key **`S`** (defined in [src/app.js](file:///d:/Projects/notepad.md/src/app.js) line 1).

Set up this property:
1. Open your Google Apps Script project console.
2. Go to **Project Settings** (gear icon in the left menu sidebar).
3. Scroll down to **Script Properties**.
4. Click **Add script property**.
5. Set the Property key to **`S`** and paste your copied Google Sheet ID as the Value.
6. Click **Save script properties**.

### 4. Publish Web App
1. Open the Apps Script editor online.
2. Go to **Deploy** > **New Deployment**.
3. Select **Web App** as the deployment type.
4. Configure to execute as: **Me** (or **User accessing the web app**).
5. Set access permissions: **Anyone** (or **Anyone with a Google Account**).
6. Deploy, authorize permissions, and open the generated Web App URL.