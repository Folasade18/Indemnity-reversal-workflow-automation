
# Google-Based Workflow Demonstration – Setup Guide

## 1. Overview

This guide explains how to set up the recreated indemnity reversal workflow demonstration using Google Forms, Google Sheets, Google Apps Script and Gmail.

The demonstration is based on a workflow I developed during my banking experience. It uses fictional data and is completely separate from the original banking environment.

## 2. Tools Used

- **Google Forms:** Captures indemnity reversal requests and reviewer submissions.
- **Google Sheets:** Stores form responses and reviewer-to-approver mapping records.
- **Google Apps Script:** Handles automated notifications and dynamic email identification.
- **Gmail:** Delivers email notifications to the assigned reviewer and corresponding approver.

## 3. Spreadsheet Setup

Create three Google spreadsheets:

1. **Demo Reviewer-Approver Mapping**
   - Reviewer Name
   - Reviewer Email
   - Approver Email

2. **Indemnity Reversal Requests – Demo**
   - Stores responses from the initial request form.

3. **Reviewer Application ID Submissions – Demo**
   - Stores reviewer-submitted application IDs.

Use fictional names and email addresses when creating sample records.

## 4. Form Setup

### Form 1: Indemnity Reversal Request – Demo

Create a Google Form to capture:

- Requester Name
- Customer Name (Fictional)
- Customer Reference (Fictional)
- Transaction Reference (Fictional)
- Reason for Reversal
- Assigned Reviewer
- Date of Transaction
- Transaction Amount
- Transaction Type
- RRN
- STAN
- Masked Card PAN (optional)

Link the form to the request response spreadsheet.

### Form 2: Indemnity Reversal – Reviewer Submission (Demo)

Create a second Google Form with these fields:

- Reviewer Name
- Application ID
- Transaction Reference
- Date Submitted

Link this form to the reviewer submission response spreadsheet.

## 5. Apps Script Configuration

Open the Google Apps Script project and add the automation code from `workflow-automation.gs`.

Configure the following spreadsheet ID constants in the private Apps Script project:

- `MAPPING_SPREADSHEET_ID`
- `RESPONSE_SPREADSHEET_ID`
- `REQUEST_SPREADSHEET_ID`

Use the actual spreadsheet IDs only in your private project. Do not publish them in the public repository.

## 6. Automation Process

### Stage 1: Request Submission

1. A requester submits the indemnity reversal request form.
2. The response is recorded in Google Sheets.
3. Apps Script identifies the assigned reviewer.
4. The reviewer email address is retrieved from the mapping spreadsheet.
5. Gmail sends an email notification containing the request details.

### Stage 2: Reviewer Submission and Approver Notification

1. The reviewer submits the application ID through the second form.
2. The response is recorded in Google Sheets.
3. Apps Script identifies the reviewer.
4. The corresponding approver email is retrieved dynamically from the mapping spreadsheet.
5. Gmail sends an approval notification to the corresponding approver.

## 7. Trigger Configuration

Run each trigger setup function once from the Apps Script editor:

- `createRequestSubmissionTrigger()`
- `createReviewerSubmissionTrigger()`

Authorise the requested Google permissions when prompted.

The triggers automatically run their respective functions when new form responses are submitted.

## 8. Testing

The demonstration has been tested using fictional records.

Successful tests include:

- Submitting a request and receiving an email notification as the assigned reviewer.
- Submitting an application ID and receiving an email notification as the corresponding approver.
- Testing dynamic approver identification using different reviewer records.

Additional test scenarios, including missing mappings and email delivery failures, remain available for further testing.

## 9. Security and Data Protection

- All demonstration records must be fictional.
- Do not use real customer names, account numbers or transaction details.
- Do not publish spreadsheet IDs, private email addresses or access credentials.
- Keep the actual Google Forms, spreadsheets and Apps Script project private unless access is intentionally granted.

## 10. Important Note

This is an independently recreated portfolio demonstration. It illustrates the workflow logic and automation concept but is not the original Sterling Bank implementation and is not connected to any bank's internal systems.
