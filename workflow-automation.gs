
/*
 * INDEMNITY REVERSAL WORKFLOW AUTOMATION – DEMO
 *
 * Portfolio demonstration using:
 * Google Forms, Google Sheets, Google Apps Script and Gmail.
 *
 * All records and email addresses used in the demonstration
 * should be fictional.
 */

// 1. CONFIGURATION
// Replace these placeholders with your own spreadsheet IDs
// when setting up your private demonstration.
// Never publish your actual IDs in this public repository.

const MAPPING_SPREADSHEET_ID = 'YOUR_MAPPING_SPREADSHEET_ID';
const RESPONSE_SPREADSHEET_ID = 'YOUR_REVIEWER_RESPONSE_SPREADSHEET_ID';
const REQUEST_SPREADSHEET_ID = 'YOUR_REQUEST_RESPONSE_SPREADSHEET_ID';


// 2. HELPER FUNCTION: READ FORM ANSWERS
// Trims question-title whitespace to avoid matching errors.

function getFormAnswer(response, questionTitle) {
  const matchingKey = Object.keys(response).find(
    key => key.trim() === questionTitle
  );

  if (!matchingKey) return '';

  return String(response[matchingKey][0] || '')
    .trim()
    .replace(/^Application ID:\s*/i, '');
}


// 3. HELPER FUNCTION: FIND REVIEWER DETAILS
// Retrieves the reviewer's email and corresponding approver email.

function getReviewerDetails(reviewerName) {
  const spreadsheet = SpreadsheetApp.openById(MAPPING_SPREADSHEET_ID);
  const sheet = spreadsheet.getSheets()[0];
  const data = sheet.getDataRange().getValues();

  const headers = data[0].map(header => String(header).trim());

  const nameColumn = headers.indexOf('Reviewer Name');
  const reviewerEmailColumn = headers.indexOf('Reviewer Email');
  const approverEmailColumn = headers.indexOf('Approver Email');

  if (nameColumn === -1 || reviewerEmailColumn === -1 ||
      approverEmailColumn === -1) {
    throw new Error('Required mapping table columns were not found.');
  }

  const matchingRow = data.slice(1).find(row =>
    String(row[nameColumn]).trim().toLowerCase() ===
    reviewerName.trim().toLowerCase()
  );

  if (!matchingRow) {
    throw new Error('Reviewer was not found in the mapping table.');
  }

  return {
    reviewerEmail: String(matchingRow[reviewerEmailColumn]).trim(),
    approverEmail: String(matchingRow[approverEmailColumn]).trim()
  };
}


// 4. FIRST AUTOMATION STAGE
// A new request is submitted.
// The assigned reviewer receives an email notification.

function onIndemnityRequestSubmit(e) {
  const response = e.namedValues || {};

  const reviewerName = getFormAnswer(response, 'Assigned Reviewer');

  if (!reviewerName) {
    throw new Error('Assigned reviewer is missing.');
  }

  const reviewerDetails = getReviewerDetails(reviewerName);

  if (!reviewerDetails.reviewerEmail) {
    throw new Error('Reviewer email address is missing.');
  }

  const subject = 'New Indemnity Reversal Request – Demo';

  const message = `
Hello ${reviewerName},

A new indemnity reversal request has been submitted.

Request Details:

Requester: ${getFormAnswer(response, 'Requester Name')}
Customer: ${getFormAnswer(response, 'Customer Name (Fictional)')}
Customer Reference: ${getFormAnswer(response, 'Customer Reference (Fictional)')}
Transaction Reference: ${getFormAnswer(response, 'Transaction Reference (Fictional)')}
Transaction Date: ${getFormAnswer(response, 'Date of Transaction')}
Transaction Amount: ${getFormAnswer(response, 'Transaction Amount')}
Transaction Type: ${getFormAnswer(response, 'Transaction Type')}
RRN: ${getFormAnswer(response, 'RRN (Retrieval Reference Number)')}
STAN: ${getFormAnswer(response, 'STAN (System Trace Audit Number)')}
Masked Card PAN: ${getFormAnswer(response, 'Masked Card PAN (Last 4 Digits Visible)')}
Reason for Reversal: ${getFormAnswer(response, 'Reason for Reversal')}

Please review the request and proceed with the next step.

This is a fictional portfolio demonstration. No real banking or customer information is involved.
`;

  GmailApp.sendEmail(
    reviewerDetails.reviewerEmail,
    subject,
    message
  );
}


// 5. SECOND AUTOMATION STAGE
// The reviewer submits an application ID.
// The corresponding approver receives an email notification.

function onReviewerFormSubmit(e) {
  const response = e.namedValues || {};

  const reviewerName = getFormAnswer(response, 'Reviewer Name');
  const applicationId = getFormAnswer(response, 'Application ID');
  const transactionReference = getFormAnswer(response, 'Transaction Reference');
  const dateSubmitted = getFormAnswer(response, 'Date Submitted');

  if (!reviewerName || !applicationId || !transactionReference) {
    throw new Error('Required reviewer submission details are missing.');
  }

  const reviewerDetails = getReviewerDetails(reviewerName);

  if (!reviewerDetails.approverEmail) {
    throw new Error('Approver email address is missing.');
  }

  const subject = 'Indemnity Reversal Approval Notification – Demo';

  const message = `
Hello,

A reviewer has submitted an application ID for approval.

Submission Details:

Reviewer: ${reviewerName}
Application ID: ${applicationId}
Transaction Reference: ${transactionReference}
Date Submitted: ${dateSubmitted}

Please review the submission and take the appropriate action.

This is a fictional portfolio demonstration. No real banking or customer information is involved.
`;

  GmailApp.sendEmail(
    reviewerDetails.approverEmail,
    subject,
    message
  );
}


// 6. TRIGGER SETUP
// Run each setup function once to create the automatic triggers.

function createRequestSubmissionTrigger() {
  const spreadsheet = SpreadsheetApp.openById(REQUEST_SPREADSHEET_ID);

  ScriptApp.newTrigger('onIndemnityRequestSubmit')
    .forSpreadsheet(spreadsheet)
    .onFormSubmit()
    .create();

  Logger.log('Request submission trigger created successfully.');
}


function createReviewerSubmissionTrigger() {
  const spreadsheet = SpreadsheetApp.openById(RESPONSE_SPREADSHEET_ID);

  ScriptApp.newTrigger('onReviewerFormSubmit')
    .forSpreadsheet(spreadsheet)
    .onFormSubmit()
    .create();

  Logger.log('Reviewer submission trigger created successfully.');
}
