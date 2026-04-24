const SS_ID = '1lyZ6Mq2mQ0Peajqow0x13_4nfD-Trv2YUrzcdxdS34o';

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.openById(SS_ID).getSheetByName('Sheet1');
    
    // Add headers if first row is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Name', 'Email', 'Phone Number', 'College', 'Course', 'Year', 'Date']);
    }
    
    // Parse the data
    const data = JSON.parse(e.parameter.data);
    
    // Append row
    sheet.appendRow([
      data.fullName || '',
      data.email || '',
      data.phone || '',
      data.college || '',
      data.course || '',
      data.year || '',
      new Date().toLocaleString()
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({success: true}));
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({success: false, error: error.message}));
  }
}

function doGet() {
  return ContentService.createTextOutput('Use POST method');
}