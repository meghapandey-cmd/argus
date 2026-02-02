# ARGUS Design Screen Pages - Information Specification

## Overview
This document defines the information and content that appears on each page/tab in the ARGUS compliance monitoring system.

---

## 1. **Regulations Page** (RegulationIntegrationTab)
### Purpose
Manage and integrate compliance regulations into the system

### Key Information Displayed
- **Regulation List Table:**
  - Regulation ID (e.g., REG-001)
  - Title (e.g., GDPR 2018, HIPAA, PCI-DSS)
  - Version number
  - Current status (Active/Draft)
  - Upload date
  - Total obligations count

- **Summary Metrics:**
  - Total regulations uploaded
  - Active vs. Draft regulations
  - Total obligations extracted

- **Upload/Integration Section:**
  - File upload area (drag & drop enabled)
  - Regulation metadata form:
    - Title
    - Jurisdiction
    - Regulation type
    - Effective date
    - Primary articles
  - Upload progress bar (0-100%)
  - Processing progress indicator with elapsed time

- **Filtering & Sorting Options:**
  - Search by regulation title
  - Filter by status (Active/Draft/All)
  - Sort by: Upload date, Title, Status

- **Detail View Options:**
  - Document preview
  - Obligations list
  - Upload history/revision log

---

## 2. **Obligation Review Page** (ObligationReviewTab)
### Purpose
Review and manage regulatory obligations extracted from regulations

### Key Information Displayed
- **Summary Header Card:**
  - Regulation name (e.g., GDPR)
  - Article reference range (e.g., Art. 5-39)
  - Extraction timestamp
  - Total obligations count
  - Pending review count

- **Obligation List Table:**
  - Obligation ID (e.g., OBL-001)
  - Obligation statement/description
  - Confidence score (percentage)
  - Status (Pending/Reviewed)
  - Version number
  - Article reference (e.g., Art. 28)

- **Filtering & Search Options:**
  - Filter by status (All/Pending/Reviewed)
  - Filter by confidence level (All/High/Medium/Low)
  - Text search by obligation statement or ID

- **Review Modal/Panel:**
  - Full obligation text
  - Related articles
  - Confidence assessment
  - Approval/Rejection options
  - Comments/notes field
  - Trigger type options (Scheduled, On-Demand, Threshold-based, Event-based)

---

## 3. **Mapping Editor Page** (MappingEditorTab)
### Purpose
Create and configure control mappings that validate obligations against data sources

### Key Information Displayed
- **Mapping List View:**
  - Mapping ID (e.g., MAP-001)
  - Linked obligation ID
  - Obligation statement
  - Control pattern type (Threshold Check, Formula Check, Timeliness Check)
  - Data source name
  - Execution frequency (Daily/Weekly/Monthly)
  - Priority level (Critical/High)
  - Last executed timestamp
  - Execution status (Success/Failed)

- **Wizard/Configuration View:**
  - Step progress indicator (1-4):
    - Step 1: Pattern Recognition (AI recommends control pattern)
    - Step 2: Data Connection (Select data source)
    - Step 3: Validation (Set parameters and test)
    - Step 4: Summary (Review and activate)
  - Step-by-step detailed information
  - Visual completion status for each step

- **Pattern Type Options:**
  - Threshold Check: Monitor metrics against defined thresholds
  - Formula Check: Validate data using complex formulas
  - Timeliness Check: Check compliance with time-based requirements

- **Configuration Details:**
  - Selected obligation
  - Pattern type selection
  - Data source selection/connection
  - Validation parameters
  - Frequency settings

---

## 4. **Execution & Job History Page** (ExecutionsTab)
### Purpose
View and manage execution runs of compliance checks across institutions

### Key Information Displayed
- **Execution Trigger Section:**
  - Institution selection dropdown
  - Execution date picker
  - Regulation selection (multi-select)
  - Execution mode options (Standard/Advanced)
  - Date range filter (All/Today/This Week/This Month)
  - Status filter (All/Completed/Failed/In Progress)

- **Job History Table:**
  - Run ID (e.g., RUN-001)
  - Institution name
  - Execution date
  - Start time
  - Duration (e.g., 2m 45s)
  - Overall status
  - Total executed count
  - Passed count
  - Failed count
  - Error count
  - Associated regulations

- **Live Progress Panel (During Execution):**
  - Progress percentage (0-100%)
  - Items completed / Total items count
  - Passed count (real-time)
  - Failed count (real-time)
  - Start time
  - Elapsed time

- **Detailed Run Information:**
  - Execution metadata
  - Individual control results
  - Error details
  - Timeline view

---

## 5. **Results & Exceptions Page** (ResultsTab)
### Purpose
Display execution results and manage compliance exceptions/failures

### Key Information Displayed
- **Execution Summary Card:**
  - Institution name
  - Execution date
  - Executed timestamp
  - Total execution duration
  - Overall status

- **Results Summary Metrics:**
  - Total executed count
  - Passed count
  - Failed count
  - Errors count
  - Pass rate percentage

- **Control Results Table:**
  - Control ID (e.g., CTL-001)
  - Obligation ID
  - Obligation statement
  - Article reference
  - Execution timestamp
  - Execution duration
  - Status (Passed/Failed)
  - Control pattern type
  - Data source used
  - Evidence/Results (JSON format with metrics)

- **Result Filtering:**
  - Filter view: All / Failed Only / Passed Only

- **Exception Management Modal:**
  - Exception action options (Request Remediation, Accept Risk, etc.)
  - Justification text area
  - Remediation deadline date picker
  - Responsible party assignment
  - Approval requirements:
    - Manager approval (checkbox)
    - CFO approval (checkbox)
    - Compliance officer approval (checkbox)

- **Action Buttons:**
  - Download Full Report
  - Export to Excel
  - View Audit Trail

---

## 6. **Audit Export Page** (AuditExportTab)
### Purpose
Generate and manage audit/compliance report bundles for external stakeholders

### Section A: Create New Bundle
**Form Fields:**
- Bundle Name (text input)
- Institution (dropdown)
- Date Range From (date picker)
- Date Range To (date picker)
- Regulations to Include (checkboxes)
- Include in Bundle (checkboxes for each component):
  - Execution Summary
  - Control Results
  - Exceptions
  - Audit Trail
  - Statistics
  - Traceability
- Export Format (radio buttons: PDF/Excel/JSON)
- Generated For (dropdown: Internal Use/External Auditor/Board/Regulatory Body/etc.)
- Notes (text area, optional)
- Estimated Size (read-only display)
- Estimated Generation Time (read-only display)
- Cancel button
- Generate Bundle button

### Section B: Bundle Generation Progress (Modal)
**Display Elements:**
- Bundle Name
- Progress bar (percentage, 0-100%)
- Current Step (text description)
- Elapsed Time (counter)
- List of steps with completion status:
  - Initializing bundle generation
  - Gathering execution data
  - Processing control results
  - Compiling exception records
  - Generating audit trail
  - Creating summary report
  - Verifying bundle integrity
  - Finalizing bundle
- Cancel button

### Section C: Bundle Library
**Filters:**
- Search box (search by bundle name)
- Institution (dropdown filter)
- Date Range (from/to date filter)

**Table or Cards Display:**
Each bundle entry shows:
1. Bundle Name
2. Generated timestamp
3. Generated By (User)
4. Generated For (Recipient/Purpose)
5. Coverage Period
6. Institution
7. Regulations list
8. Executions count
9. Obligations count
10. Bundle Size
11. Content Hash (truncated display)
12. Actions (Download ZIP, View Summary, Verify Integrity)

**Bundle Contents (Expandable Section):**
- List of files with count and size for each:
  - File name
  - Record count
  - File size

### Section D: Bundle Summary (Modal)
**Display Elements:**
- Bundle Name
- Download Full Bundle button
- Summary text (scrollable) containing:
  - Executive Summary
  - Regulatory Scope
  - Obligations list
  - Execution Summary
  - Exception Management details
  - Traceability example
  - Bundle Integrity info

---

## 7. **Dashboard Overview Page** (OverviewTab)
### Purpose
Display real-time system health and compliance metrics

### Key Information Displayed
- **Key Metrics Cards:**
  - CPU Usage (percentage, trend)
  - Memory usage (percentage, trend)
  - Network I/O (Mbps, trend)
  - Active users count (trend)
  - Each metric shows icon and color-coded trend

- **AI Predictions Section:**
  - Peak load expected timing with confidence score
  - Capacity planning recommendations
  - Cost savings opportunities
  - Real-time metric updates (refreshes every 5 seconds)

---

## 8. **Alerts & Incidents Page** (AlertsTab)
### Purpose
Monitor and manage system alerts and anomalies detected by AI

### Key Information Displayed
- **Active Alerts List:**
  - Alert ID
  - Alert type (Critical/Warning/Info)
  - Alert title/description
  - Time since alert was triggered
  - Alert severity icon and color coding
  - Alert category color background

- **Alert Details:**
  - Full alert description
  - Affected system/component
  - Current status
  - Historical context if available

- **AI Analysis Section:**
  - AI analysis results for selected alert
  - Anomaly detection findings
  - Recommended actions
  - Confidence scores

- **Actions:**
  - Trigger AI analysis button
  - Acknowledge/Dismiss alert
  - Escalate alert
  - View related incidents

---

## 9. **Analytics & Insights Page** (AnalyticsTab)
### Purpose
Provide predictive analytics and AI-powered trend analysis

### Key Information Displayed
- **Historical Trends:**
  - CPU trend chart (24-hour view with hourly bars)
  - Average and peak values
  - Trend visualization

- **AI Predictions Panel:**
  - Peak load expected timing and confidence
  - Capacity planning recommendations
  - Cost savings opportunities
  - Confidence percentage for each prediction

- **Additional Analytics:**
  - Compliance trend analysis
  - Regulation coverage over time
  - Risk score evolution
  - Performance benchmarks

---

## 10. **Welcome/Key Metrics Section** (Dashboard Header)
### Purpose
Provide at-a-glance overview of system health and compliance status

### Key Information Displayed
- **Greeting:**
  - Welcome message with user name

- **Key Performance Metrics:**
  - System Health percentage (e.g., 98.2%) with trend
  - Active Alerts count (e.g., 12) with trend direction
  - Compliance Score percentage (e.g., 94%) with trend
  - Infrastructure Assets count (e.g., 247) with trend
  - Each metric includes trend indicator, icon, and color-coded status

---

## Cross-Page Common Elements

### Top Header (All Pages)
- **Page Title** - Matches active tab name
- **Notifications Panel:**
  - Notification count badge
  - List of recent AI insights/notifications
  - Timestamp for each notification
  - Maximum 5 notifications displayed
- **User Profile Menu:**
  - User avatar with initials
  - User name and role display
  - Account settings link
  - Activity log link
  - Help & support link
  - Sign out button
  - User email display in profile card

### Common UI Patterns
- **Progress Indicators:**
  - Linear progress bars (file uploads, processing)
  - Step progress indicators (wizards)
  - Multi-stat progress bars (execution results)

- **Status Colors:**
  - Success/Passed: Green
  - Error/Failed: Red
  - Warning: Yellow/Orange
  - Info/Primary: Blue
  - Neutral: Gray

- **Data Tables:**
  - Sortable columns
  - Search/filter capabilities
  - Pagination or scroll loading
  - Row expansion for details
  - Action buttons (Edit, Delete, Review, etc.)

---

## Notes
- All timestamps are displayed in local user timezone
- Compliance scores are calculated from passed/executed control results
- Confidence scores are AI-generated based on extraction algorithms
- Real-time metrics update at 5-second intervals
- Progress indicators support both file uploads and long-running processes
