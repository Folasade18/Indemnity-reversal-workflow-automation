# Implementation Guide: Indemnity Reversal Workflow Automation

## 1. Introduction

This guide outlines a proposed implementation of an automated indemnity reversal request workflow using Microsoft Power Automate, Microsoft Forms, Outlook and Excel.

The implementation is a portfolio demonstration based on a professional workflow automation project. It is not a copy of the original banking environment.

## 2. Tools and Components

| Component | Function |
|---|---|
| Microsoft Forms | Collects request details and transaction application IDs |
| Power Automate | Coordinates workflow execution and routing |
| Microsoft Excel | Stores reviewer-to-approver mapping information |
| Microsoft Outlook | Delivers automated email notifications |

## 3. Workflow Implementation

### Stage 1: Initial Request Submission

- Create a Microsoft Form for indemnity reversal requests.
- Capture the required request information.
- Configure Power Automate to respond when a new form submission is received.
- Retrieve the submitted response details.

### Stage 2: Reviewer Notification

- Identify the designated reviewer for the request.
- Use Outlook to send an email notification.
- Include relevant request information and instructions for the reviewer.

### Stage 3: Transaction Initiation

- The reviewer initiates the transaction in the core banking application.
- After initiation, the reviewer obtains the transaction application ID.

### Stage 4: Application ID Submission

- The reviewer completes a second Microsoft Form.
- The form captures the application ID and reviewer identification details.
- Power Automate retrieves the submitted response.

### Stage 5: Dynamic Approver Identification

- Access the Excel reviewer-to-approver mapping table.
- Locate the reviewer using a unique identifier.
- Retrieve the corresponding approver's email address.
- Validate that a matching approver record exists.

### Stage 6: Approver Notification

- Use Microsoft Outlook to send an email notification to the identified approver.
- Include the relevant application ID and request details.
- Ensure the notification is routed to the correct recipient.

## 4. Error Handling Considerations

A reliable workflow should account for situations such as:

- Missing reviewer records.
- Missing approver email addresses.
- Invalid application IDs.
- Duplicate form submissions.
- Failed email delivery.
- Excel lookup failures.

Where a matching approver cannot be identified, the workflow should flag the request for manual investigation rather than sending it to an unintended recipient.

## 5. Testing Considerations

The demonstration should be tested using fictional reviewer records and application IDs.

Testing should cover:

- Successful reviewer identification.
- Successful approver identification.
- Correct email recipient selection.
- Missing mapping records.
- Invalid or incomplete form submissions.
- Duplicate submissions.

## 6. Security Considerations

- Use fictional names and email addresses.
- Do not include real banking customer information.
- Do not publish internal banking application details.
- Restrict access to workflow credentials and configuration files.
- Use appropriate permissions for the Excel mapping source.

## 7. Expected Outcome

The proposed implementation demonstrates how automated request routing, structured data collection and dynamic recipient identification can reduce manual coordination and improve operational consistency.

---

**Author:** Folasade Ayeni

**Project:** Indemnity Reversal Request Workflow Automation

**Portfolio Category:** Business Process Automation
