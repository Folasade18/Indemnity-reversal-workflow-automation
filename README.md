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

It helped streamline communication between reviewers and approvers, supported more consistent request handling and reduced repetitive administrative activities.

No quantified time or cost savings are claimed because historical performance measurements are not available.

## Portfolio Demonstration

This repository will also contain an independently recreated demonstration using fictional data.

The demonstration will include:

- A sample reviewer-to-approver mapping table.
- A simulated request submission process.
- Automated routing logic.
- Workflow documentation.
- Testing scenarios.

**Important:** The demonstration is separate from the original Sterling Bank implementation. No confidential banking information, internal configurations, customer records or proprietary documents are included.

## Project Status

Professional case study documented. Recreated demonstration and supporting project files are in development.

## Author

**Folasade Ayeni**

Customer Experience | Business Operations | Workflow Automation
