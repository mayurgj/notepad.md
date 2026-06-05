const SPREADSHEET_ID = PropertiesService.getScriptProperties().getProperty('SHEET_ID')
const SHEET_NAME = 'Notes';

function doGet() {
  return HtmlService.createTemplateFromFile('index')
    .evaluate()
    .setTitle('notepad.md')
    .setFaviconUrl('https://img.icons8.com/parakeet/48/notepad.png')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

// Helper to get the Sheet instance
function getNotesSheet() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  return ss.getSheetByName(SHEET_NAME);
}

// Fetch all notes ordered by updated_at DESC
function getNotes() {
  try {
    const sheet = getNotesSheet();
    const data = sheet.getDataRange().getValues();
    if (data.length <= 1) return [];
    
    const headers = data[0];
    const notes = [];
    
    for (let i = 1; i < data.length; i++) {
      let row = data[i];
      let note = {};
      headers.forEach((header, index) => {
        note[header] = row[index];
      });
      // Convert dates to ISO strings for frontend compatibility
      if (note.updated_at instanceof Date) note.updated_at = note.updated_at.toISOString();
      if (note.created_at instanceof Date) note.created_at = note.created_at.toISOString();
      notes.push(note);
    }
    
    // Sort descending by updated_at
    return notes.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
  } catch (error) {
    Logger.log('Error fetching notes: ' + error.toString());
    throw new Error('Failed to load notes from database.');
  }
}

// Create or Update a note
function saveNote(noteObj) {
  try {
    const sheet = getNotesSheet();
    const data = sheet.getDataRange().getValues();
    const headers = data[0];
    const idIndex = headers.indexOf('id');
    
    const now = new Date();
    let rowIndex = -1;
    
    // Search for existing ID
    if (noteObj.id) {
      for (let i = 1; i < data.length; i++) {
        if (data[i][idIndex].toString() === noteObj.id.toString()) {
          rowIndex = i + 1;
          break;
        }
      }
    }
    
    if (rowIndex !== -1) {
      // Update existing record
      const rowData = headers.map(header => {
        if (header === 'title') return noteObj.title;
        if (header === 'content') return noteObj.content;
        if (header === 'updated_at') return now;
        return data[rowIndex - 1][headers.indexOf(header)]; // Keep old values for others
      });
      sheet.getRange(rowIndex, 1, 1, headers.length).setValues([rowData]);
      noteObj.updated_at = now.toISOString();
    } else {
      // Create new record
      const newId = Utilities.getUuid();
      const rowData = headers.map(header => {
        if (header === 'id') return newId;
        if (header === 'title') return noteObj.title || 'Untitled Note';
        if (header === 'content') return noteObj.content || '';
        if (header === 'created_at') return now;
        if (header === 'updated_at') return now;
        return '';
      });
      sheet.appendRow(rowData);
      noteObj.id = newId;
      noteObj.created_at = now.toISOString();
      noteObj.updated_at = now.toISOString();
    }
    
    return noteObj;
  } catch (error) {
    Logger.log('Error saving note: ' + error.toString());
    throw new Error('Failed to save your note.');
  }
}

// Delete a note
function deleteNote(id) {
  try {
    const sheet = getNotesSheet();
    const data = sheet.getDataRange().getValues();
    const headers = data[0];
    const idIndex = headers.indexOf('id');
    
    for (let i = 1; i < data.length; i++) {
      if (data[i][idIndex].toString() === id.toString()) {
        sheet.deleteRow(i + 1);
        return true;
      }
    }
    return false;
  } catch (error) {
    Logger.log('Error deleting note: ' + error.toString());
    throw new Error('Failed to delete the note.');
  }
}