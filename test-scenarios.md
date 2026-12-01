# Workflow Testing Scenarios

## 1. Purpose

This document outlines test scenarios for the Indemnity Reversal Request Workflow Automation demonstration.

The objective is to verify that requests are processed correctly, reviewers are notified, and the corresponding approvers are identified through the Excel mapping table.

All test data is fictional.

## 2. Test Scenarios

| Test ID | Scenario | Expected Result |
|---|---|---|
| TC01 | Valid initial request submission | Request details are retrieved successfully |
| TC02 | Reviewer notification | Correct reviewer receives an email notification |
| TC03 | Valid application ID submission | Application ID is captured successfully |
| TC04 | Existing reviewer mapping | Correct approver is identified |
| TC05 | Approver notification | Correct approver receives an email notification |
| TC06 | Reviewer missing from mapping table | Workflow flags the request for investigation |
| TC07 | Missing approver email | Notification is not sent to an unintended recipient |
| TC08 | Incomplete form submission | Invalid or incomplete data is flagged |
| TC09 | Duplicate application ID | Duplicate submission is identified for review |
| TC10 | Email delivery failure | Failure is logged or escalated for investigation |

## 3. Sample Test Data

| Reviewer | Application ID | Expected Approver |
|---|---|---|
| Alex Morgan | DEMO-1001 | Jordan Lee |
| Taylor Reed | DEMO-1002 | Casey Park |
| Sam Rivera | DEMO-1003 | Jordan Lee |
| Jamie Quinn | DEMO-1004 | Morgan Blake |

All names and application IDs are fictional.

## 4. Testing Procedure

1. Submit a sample request using the demonstration form.
2. Confirm that the request details are captured.
3. Verify that the designated reviewer receives the notification.
4. Simulate the reviewer's application ID submission.
5. Verify that the reviewer can be matched against the Google Sheets mapping table.
6. Confirm that the correct approver is identified.
7. Verify the approver notification.
8. Repeat the process with missing and invalid mapping records.

## 5. Test Results

Actual test results should be recorded after executing the demonstration.

| Test ID | Status | Comments |
|---|---|---|
| TC01 | Passed | Request submitted and details captured successfully |
| TC02 | Passed | Assigned reviewer received email notification |
| TC03 | Passed | Reviewer application ID submission captured successfully |
| TC04 | Passed | Correct approver identified using reviewer mapping |
| TC05 | Passed | Corresponding approver received email notification |
| TC06 | Pending | Missing reviewer mapping test not yet performed |
| TC07 | Pending | Missing approver email test not yet performed |
| TC08 | Pending | Incomplete form submission test not yet performed |
| TC09 | Pending | Duplicate application ID test not yet performed |
| TC10 | Pending | Email delivery failure test not yet performed |


## 6. Conclusion

These test scenarios provide a structured approach to validating the workflow's routing logic, notification process and exception handling.

Successful testing should establish that requests are directed to the appropriate recipients and that exceptions are handled without unintended notifications.

**Author:** Folasade Ayeni
