function doPost(e) {
    try {
      var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
      var data = JSON.parse(e.postData.contents);
      
      // Append data into the sheet
      sheet.appendRow([data.name, data.score, new Date()]);
      
      return ContentService.createTextOutput("Saved Successfully!");
    } catch (err) {
      return ContentService.createTextOutput("Error: " + err.message);
    }
  }

  function doGet(e) {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var values = sheet.getDataRange().getValues();
    return HtmlService.createHtmlOutputFromFile('index');
  }