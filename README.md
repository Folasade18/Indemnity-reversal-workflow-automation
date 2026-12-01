# Indemnity Reversal Request Workflow Automation

### A Business Process Automation Case Study

## Project Overview

This project documents a workflow automation solution I developed during my time at Sterling Bank to improve the handling and routing of indemnity reversal requests.

The original process involved manual email forwarding between reviewers and approvers. I implemented a Microsoft Power Automate workflow integrated with Microsoft Forms, Outlook and Excel to streamline request routing and automate email notifications.

The project demonstrates how workflow automation can improve operational coordination and reduce repetitive administrative tasks.

## Business Problem

The previous process relied on manual email communication to coordinate indemnity reversal requests between reviewers and approvers.

This created an opportunity to improve request handling through automated notifications and structured routing.

## Solution

I developed a Microsoft Power Automate workflow that:

- Triggered notifications to designated reviewers.
- Integrated Microsoft Forms into the request submission process.
- Allowed reviewers to submit transaction application IDs through a second form.
- Used an Excel-based mapping table to identify the corresponding approver.
- Automatically notified the appropriate approver through Outlook.

## Workflow Process
![Indemnity Reversal Workflow Diagram](workflow-diagram.png)

1. An indemnity reversal request was submitted through Microsoft Forms.
2. Power Automate notified the designated reviewer via Outlook.
3. The reviewer initiated the transaction on the core banking application.
4. The reviewer submitted the transaction application ID through Microsoft Forms.
5. Power Automate referenced an Excel mapping table to identify the corresponding approver.
6. The identified approver received an automated email notification.

## Technology Stack

| Technology | Purpose |
|---|---|
| Microsoft Power Automate | Workflow automation and routing |
| Microsoft Forms | Request and application ID submission |
| Microsoft Outlook | Automated email notifications |
| Microsoft Excel | Reviewer-to-approver mapping |

## Skills Demonstrated

- Workflow automation
- Business process improvement
- Microsoft Power Automate
- Microsoft Forms integration
- Outlook email automation
- Excel-based lookup logic
- Dynamic recipient identification
- Process coordination

## Business Value

The solution replaced manual email forwarding with structured automated notifications and routing.

The workflow was designed to streamline communication between reviewers and approvers, support more consistent request handling and reduce repetitive administrative activities.

No quantified time or cost savings are claimed because historical performance measurements are not available.

## Portfolio Demonstration

The original workflow described above was developed during my banking experience using Microsoft Forms, Power Automate, Outlook and Excel.

To demonstrate the process without exposing confidential banking information, I recreated a separate working simulation using Google Forms, Google Sheets, Google Apps Script and Gmail. The demonstration uses fictional names, email addresses and transaction details.

The demonstration currently supports:

- Capturing indemnity reversal requests through a Google Form.
- Recording submitted requests in Google Sheets.
- Identifying the assigned reviewer from a mapping table and sending an email notification.
- Capturing reviewer-submitted application IDs through a second form.
- Identifying the corresponding approver dynamically and sending an email notification.

Both the reviewer and approver email notification stages have been tested successfully using fictional records.

This Google-based demonstration is a portfolio recreation. It is not the original Sterling Bank system and is not connected to any bank environment.

## Project Status

- Original workflow case study documented.
- Workflow diagram and supporting documentation added.
- Google-based portfolio demonstration built and tested.
- Reviewer notification automation tested successfully.
- Dynamic approver identification and notification tested successfully.
- Additional test scenarios and documentation are still in progress.
## Author

**Folasade Ayeni**

Customer Experience | Business Operations | Workflow Automation
