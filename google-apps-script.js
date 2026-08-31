/**
 * BBI - Build Bid India - Multi-Form Google Apps Script
 *
 * Spreadsheet: https://docs.google.com/spreadsheets/d/1gp8v5avRGgE5_Imw6muSsGlI_8F7TDNe9Jb-c5gLgmw
 * Folder:      https://drive.google.com/drive/folders/1rHO9iE0pzsLCbLgWa-ZfFjTkL8rb-DcF
 *
 * DEPLOYMENT:
 * 1. Paste into Code.gs at script.google.com
 * 2. Deploy -> New Deployment -> Web App
 *    Execute as: Me | Who has access: Anyone
 * 3. Copy Web App URL -> frontend/.env -> VITE_GOOGLE_SCRIPT_URL
 */

const SPREADSHEET_ID = "1gp8v5avRGgE5_Imw6muSsGlI_8F7TDNe9Jb-c5gLgmw";
const FOLDER_ID      = "1rHO9iE0pzsLCbLgWa-ZfFjTkL8rb-DcF";

const SHEET_CONFIG = {

  company: {
    sheetName: "Company Master",
    idPrefix:  "COMP",
    headers: [
      "ID", "Timestamp", "Status",
      "Company Name", "Company Type",
      "GST Number", "PAN Number", "CIN Number",
      "Establishment Year", "Website", "Company Address",
      "State", "City", "PIN Code",
      "Contact Person Name", "Designation",
      "Mobile", "WhatsApp", "Email",
      "Business Categories",
      "Annual Turnover", "Number of Employees",
      "GST Certificate URL", "PAN Document URL",
      "Company Profile URL", "Logo URL", "Visiting Card URL",
      "Declaration"
    ],
    getRow: function(id, ts, data) { return [
      id, ts, "Pending",
      data.companyName        || "",
      data.companyType        || "",
      data.gstNumber          || "",
      data.panNumber          || "",
      data.cinNumber          || "",
      data.establishmentYear  || "",
      data.website            || "",
      data.companyAddress     || "",
      data.state              || "",
      data.city               || "",
      data.pinCode            || "",
      data.contactName        || "",
      data.designation        || "",
      data.mobile             || "",
      data.whatsApp           || "",
      data.email              || "",
      Array.isArray(data.businessCategory) ? data.businessCategory.join(", ") : (data.businessCategory || ""),
      data.annualTurnover     || "",
      data.numberOfEmployees  || "",
      "", "", "", "", "",
      data.declaration ? "Yes" : "No"
    ]; },
    files: [
      { field: "gstCertificate", col: 23 },
      { field: "panDoc",         col: 24 },
      { field: "companyProfile", col: 25 },
      { field: "logo",           col: 26 },
      { field: "visitingCard",   col: 27 }
    ]
  },

  contractor: {
    sheetName: "Contractor Master",
    idPrefix:  "CONT",
    headers: [
      "ID", "Timestamp", "Status",
      "Company Name", "Proprietor / Director Name",
      "GST Number", "PAN Number",
      "Office Address", "State", "City",
      "Mobile", "WhatsApp", "Email",
      "Areas of Specialization",
      "Years in Business", "Average Project Value", "Completed Projects",
      "GST Certificate URL", "PAN Document URL",
      "Company Profile URL", "Experience Certificates URL", "Work Photos URL"
    ],
    getRow: function(id, ts, data) { return [
      id, ts, "Pending",
      data.companyName        || "",
      data.proprietorName     || "",
      data.gstNumber          || "",
      data.panNumber          || "",
      data.address            || "",
      data.state              || "",
      data.city               || "",
      data.mobile             || "",
      data.whatsApp           || "",
      data.email              || "",
      data.specializations    || "",
      data.yearsInBusiness    || "",
      data.avgProjectValue    || "",
      data.completedProjects  || "",
      "", "", "", "", ""
    ]; },
    files: [
      { field: "gstCertificate", col: 18 },
      { field: "panDoc",         col: 19 },
      { field: "companyProfile", col: 20 },
      { field: "experienceCert", col: 21 },
      { field: "workPhotos",     col: 22 }
    ]
  },

  manpower: {
    sheetName: "Manpower Requirements",
    idPrefix:  "REQ",
    headers: [
      "ID", "Timestamp", "Status",
      "Company Name", "Contact Person",
      "Project / Site Address",
      "Mobile", "WhatsApp", "Email",
      "Labour Categories Needed",
      "Number of Workers Needed", "Expected Daily Rate (INR)",
      "Needed Immediately", "Project Duration / Remarks"
    ],
    getRow: function(id, ts, data) { return [
      id, ts, "Pending",
      data.companyName       || "",
      data.contactPerson     || "",
      data.siteAddress       || "",
      data.mobile            || "",
      data.whatsApp          || "",
      data.email             || "",
      Array.isArray(data.categories) ? data.categories.join(", ") : (data.categories || ""),
      data.numWorkersNeeded  || "",
      data.expectedRate      || "",
      data.neededImmediately || "",
      data.duration          || ""
    ]; },
    files: []
  },

  labour: {
    sheetName: "Labour Master",
    idPrefix:  "LAB",
    headers: [
      "ID", "Timestamp", "Status",
      "Agency / Company Name", "Contact Person Name",
      "Office Address",
      "Mobile", "WhatsApp", "Email",
      "Labour Categories Provided",
      "Number of Workers Available", "Daily Rate (INR)",
      "Available Immediately", "Areas Served"
    ],
    getRow: function(id, ts, data) { return [
      id, ts, "Pending",
      data.companyName          || "",
      data.contactPerson        || "",
      data.address              || "",
      data.mobile               || "",
      data.whatsApp             || "",
      data.email                || "",
      Array.isArray(data.categories) ? data.categories.join(", ") : (data.categories || ""),
      data.numWorkers           || "",
      data.dailyRate            || "",
      data.availableImmediately || "",
      data.areasServed          || ""
    ]; },
    files: []
  },

  material: {
    sheetName: "Material Suppliers",
    idPrefix:  "MAT",
    headers: [
      "ID", "Timestamp", "Status",
      "Company Name", "Contact Person",
      "GST Number", "Mobile", "Email",
      "Materials Supplied",
      "Catalogue URL", "Price List URL", "GST Certificate URL"
    ],
    getRow: function(id, ts, data) { return [
      id, ts, "Pending",
      data.companyName   || "",
      data.contactPerson || "",
      data.gstNumber     || "",
      data.mobile        || "",
      data.email         || "",
      Array.isArray(data.materials) ? data.materials.join(", ") : (data.materials || ""),
      "", "", ""
    ]; },
    files: [
      { field: "catalogue",      col: 10 },
      { field: "priceList",      col: 11 },
      { field: "gstCertificate", col: 12 }
    ]
  },

  equipment: {
    sheetName: "Equipment Rentals",
    idPrefix:  "EQP",
    headers: [
      "ID", "Timestamp", "Status",
      "Company Name", "Contact Person", "Mobile",
      "Selected Equipment", "Equipment Detail Summary",
      "Email"
    ],
    getRow: function(id, ts, data) { return [
      id, ts, "Pending",
      data.companyName         || "",
      data.contactPerson       || "",
      data.mobile              || "",
      Array.isArray(data.selectedEquipment) ? data.selectedEquipment.join(", ") : (data.selectedEquipment || ""),
      data.equipmentSummary    || "",
      data.email               || ""
    ]; },
    files: []
  },

  consultant: {
    sheetName: "Consultants",
    idPrefix:  "CON",
    headers: [
      "ID", "Timestamp", "Status",
      "Company Name", "Consultant Type",
      "Mobile", "Email",
      "Profile / Credentials URL"
    ],
    getRow: function(id, ts, data) { return [
      id, ts, "Pending",
      data.companyName    || "",
      data.consultantType || "",
      data.mobile         || "",
      data.email          || "",
      ""
    ]; },
    files: [
      { field: "profile", col: 8 }
    ]
  },

  tender: {
    sheetName: "Tender Register",
    idPrefix:  "TND",
    headers: [
      "ID", "Timestamp", "Status",
      "Company Name", "Project Name", "Location",
      "Project Value (INR)", "Tender Category",
      "Contact Person Name",
      "Description of Work", "Special Conditions",
      "Tender Publish Date", "Tender Closing Date",
      "BOQ URL", "Project Drawings URL", "Technical Specifications URL",
      "Work Type", "Specification", "Quantity", "Unit", "Material / Product", "Size / Dimensions", "Additional Requirements",
      "Mobile", "Email"
    ],
    getRow: function(id, ts, data) { return [
      id, ts, data.status || "Pending",
      data.companyName       || "",
      data.projectName       || "",
      data.location          || "",
      data.projectValue      || "",
      data.tenderCategory    || "",
      data.contactPersonName || "",
      data.descriptionOfWork || "",
      data.specialConditions || "",
      data.tenderPublishDate || "",
      data.tenderClosingDate || "",
      "", "", "",
      data.workType          || "",
      data.specification     || "",
      data.quantity          || "",
      data.unit              || "",
      data.materialProduct   || "",
      data.sizeDimensions    || "",
      data.additionalReq     || "",
      data.mobile            || "",
      data.email             || ""
    ]; },
    files: [
      { field: "boq",                     col: 14 },
      { field: "projectDrawings",         col: 15 },
      { field: "technicalSpecifications", col: 16 }
    ]
  },

  bid: {
    sheetName: "Bid Register",
    idPrefix:  "BID",
    headers: [
      "ID", "Timestamp", "Status",
      "Tender Number", "Contractor Name",
      "Contact Person Name", "Mobile",
      "Bid Amount (INR)", "Completion Period", "Validity of Bid",
      "Remarks",
      "Commercial Bid URL", "Technical Bid URL", "Filled BOQ URL",
      "Email"
    ],
    getRow: function(id, ts, data) { return [
      id, ts, "Received",
      data.tenderNumber     || "",
      data.contractorName   || "",
      data.contactPerson    || "",
      data.mobile           || "",
      data.bidAmount        || "",
      data.completionPeriod || "",
      data.validity         || "",
      data.remarks          || "",
      "", "", "",
      data.email            || ""
    ]; },
    files: [
      { field: "commercialBid", col: 12 },
      { field: "technicalBid",  col: 13 },
      { field: "boq",           col: 14 }
    ]
  }

};

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(30000);

    var requestData;
    try {
      requestData = JSON.parse(e.postData.contents);
    } catch (parseErr) {
      throw new Error("Invalid JSON in request body.");
    }

    var formType = requestData.formType;
    var data     = requestData.data || {};

    if (!formType) throw new Error("Missing formType.");

    var config = SHEET_CONFIG[formType];
    if (!config)  throw new Error("Unknown formType: " + formType);

    var ss    = SpreadsheetApp.openById(SPREADSHEET_ID);
    var sheet = ss.getSheetByName(config.sheetName);

    if (!sheet) {
      sheet = ss.insertSheet(config.sheetName);
    }

    // Automatically write and format headers in row 1 to ensure new columns/headers are synced
    var headerRange = sheet.getRange(1, 1, 1, config.headers.length);
    headerRange.setValues([config.headers]);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#0E1F4B");
    headerRange.setFontColor("#FFFFFF");
    sheet.setFrozenRows(1);

    var nextNum  = 1;
    var lastRow  = sheet.getLastRow();
    if (lastRow > 1) {
      var ids = sheet.getRange(1, 1, lastRow, 1).getValues();
      var maxNum = 0;
      for (var i = 1; i < ids.length; i++) {
        var idStr = ids[i][0].toString();
        var match = idStr.match(/(\d+)$/);
        if (match) {
          var num = parseInt(match[1], 10);
          if (num > maxNum) maxNum = num;
        }
      }
      nextNum = maxNum + 1;
    }
    var newId     = config.idPrefix + String(nextNum).padStart(6, "0");
    var timestamp = new Date();

    var row = config.getRow(newId, timestamp, data);

    config.files.forEach(function(f) {
      var url  = safeUploadFile(data[f.field], newId + "_" + f.field);
      row[f.col - 1] = url;
    });

    if (row.length !== config.headers.length) {
      throw new Error(
        "Row length mismatch for " + config.sheetName +
        ". Expected " + config.headers.length +
        " columns, got " + row.length + "."
      );
    }

    sheet.appendRow(row);

    return jsonOk({ id: newId, message: "Submitted successfully." });

  } catch (err) {
    Logger.log("doPost error: " + err.message);
    return jsonError("Submission failed: " + err.message);
  } finally {
    try { lock.releaseLock(); } catch (e2) {}
  }
}

function doOptions(e) {
  return ContentService
    .createTextOutput("")
    .setMimeType(ContentService.MimeType.JSON);
}

function safeUploadFile(fileObj, prefix) {
  if (!fileObj || !fileObj.base64) return "";
  try {
    var folder    = DriveApp.getFolderById(FOLDER_ID);
    var rawBase64 = fileObj.base64.includes(",")
                    ? fileObj.base64.split(",")[1]
                    : fileObj.base64;
    var decoded   = Utilities.base64Decode(rawBase64);
    var blob      = Utilities.newBlob(decoded, fileObj.mimeType, prefix + "_" + fileObj.filename);
    var file      = folder.createFile(blob);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    return file.getUrl();
  } catch (err) {
    Logger.log("File upload failed [" + prefix + "]: " + err.message);
    return "";
  }
}

function jsonOk(extra) {
  var obj = { success: true };
  Object.keys(extra).forEach(function(k) { obj[k] = extra[k]; });
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function jsonError(message) {
  return ContentService
    .createTextOutput(JSON.stringify({ success: false, message: message }))
    .setMimeType(ContentService.MimeType.JSON);
}
