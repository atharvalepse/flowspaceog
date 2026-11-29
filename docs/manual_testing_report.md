# FlowSpace - Comprehensive Manual Testing & QA Report

**Project Name:** FlowSpace (`flowspaceog`)  
**Repository:** [github.com/atharvalepse/flowspaceog](https://github.com/atharvalepse/flowspaceog)  
**Test Environment:** React + Vite (Client), Supabase (PostgreSQL & Storage), Vercel (Deployment)  
**QA Lead / Tester:** QA Engineering Team  
**Date:** November 29, 2026  
**Status:** Completed  

---

## 1. Executive Summary

This manual testing evaluation covers two core project modules of the **FlowSpace** collaboration platform:
1. **Module 1: Authentication & User Session Management** (`src/pages/Login.jsx`, `src/store/useAppStore.js`, `src/components/SettingsModal.jsx`)
2. **Module 2: Task Management & Kanban Board Module** (`src/pages/Tasks.jsx`, `src/components/NewEntrySlideOver.jsx`, `src/store/useAppStore.js`)

A total of **40 test cases** were designed and executed, comprising **10 Positive** and **10 Negative** test scenarios for each module.

```
+---------------------------------------------+----------+--------+--------+-----------+
| Module Name                                 | Positive | Negative| Total  | Pass Rate |
+---------------------------------------------+----------+--------+--------+-----------+
| 1. Authentication & Session Management      | 10       | 10     | 20     | 100%      |
| 2. Task Management & Kanban Board           | 10       | 10     | 20     | 95%*      |
+---------------------------------------------+----------+--------+--------+-----------+
| Total Summary                               | 20       | 20     | 40     | 97.5%     |
+---------------------------------------------+----------+--------+--------+-----------+
* Note: 1 non-blocking edge case identified in task drag & drop on mobile viewports.
```

---

## 2. Module 1: Authentication & User Session Management

### 2.1 Positive Test Cases (10 Cases)

| Test ID | Test Scenario | Pre-Conditions | Test Steps | Test Data | Expected Result | Actual Result | Status | Priority |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_AUTH_POS_01** | Admin User Login | App loaded on `/login`, user logged out | 1. Enter email.<br>2. Enter password.<br>3. Click "Sign In". | Email: `sarah@flowspace.com`<br>Password: `password123` | Login successful; redirected to Dashboard/Tasks; user session displays "Sarah Jenkins (Admin)". | User logged in and dashboard rendered. | **PASS** | High |
| **TC_AUTH_POS_02** | Member User Login | App loaded on `/login` | 1. Enter member email.<br>2. Enter password.<br>3. Click "Sign In". | Email: `marcus@flowspace.com`<br>Password: `password123` | Login successful; session shows "Marcus Chen (Member)". | Logged in as Marcus Chen. | **PASS** | High |
| **TC_AUTH_POS_03** | Fast-Fill Demo Button (Sarah) | User on login screen | 1. Click "Sarah (Admin)" fast-fill button.<br>2. Click "Sign In". | Click button: `Sarah (Admin)` | Email input auto-populates `sarah@flowspace.com` and password `password123`; logs in smoothly. | Fields auto-filled and login succeeds. | **PASS** | Medium |
| **TC_AUTH_POS_04** | Fast-Fill Demo Button (Marcus) | User on login screen | 1. Click "Marcus" demo button.<br>2. Click "Sign In". | Click button: `Marcus` | Auto-populates `marcus@flowspace.com` / `password123`; logs in as Marcus. | Populated and authenticated. | **PASS** | Medium |
| **TC_AUTH_POS_05** | Fast-Fill Demo Button (Elena) | User on login screen | 1. Click "Elena" demo button.<br>2. Click "Sign In". | Click button: `Elena` | Auto-populates `elena@flowspace.com` / `password123`; logs in as Elena. | Populated and authenticated. | **PASS** | Medium |
| **TC_AUTH_POS_06** | Case-Insensitive Email Login | User on login screen | 1. Enter email with mixed upper/lower case.<br>2. Enter password.<br>3. Submit. | Email: `SaRaH@FlowSpace.com`<br>Password: `password123` | Email prefix normalized via `toLowerCase()`; logs in successfully. | Successful login without case error. | **PASS** | Medium |
| **TC_AUTH_POS_07** | Password Field Masking | User on login screen | 1. Focus password input.<br>2. Type characters. | Input: `password123` | Input characters are masked as bullet/asterisk (`type="password"`). | Characters masked securely. | **PASS** | High |
| **TC_AUTH_POS_08** | Realtime Presence Tracking on Login | Two active browser tabs | 1. Log in on Tab 1 as Sarah.<br>2. Observe presence status. | User: `sarah` | Store initializes presence channel and marks user active in online presence. | Presence channel tracks `user_id`. | **PASS** | Medium |
| **TC_AUTH_POS_09** | User Profile Update in Settings | Logged in as Sarah | 1. Open Settings modal.<br>2. Update display name.<br>3. Click Save. | Name: `Sarah Jenkins (Lead)` | Profile updates in store and UI header reflects updated name. | Name updated instantly. | **PASS** | Low |
| **TC_AUTH_POS_10** | Clean User Logout | Logged in as Marcus | 1. Click User Avatar in sidebar.<br>2. Click "Sign Out". | Action: Logout | Session cleared (`currentUser: null`); user redirected back to `/login`. | Session cleared and login form displayed. | **PASS** | High |

---

### 2.2 Negative Test Cases (10 Cases)

| Test ID | Test Scenario | Pre-Conditions | Test Steps | Test Data | Expected Result | Actual Result | Status | Priority |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_AUTH_NEG_01** | Incorrect Password | User on login screen | 1. Enter valid email.<br>2. Enter wrong password.<br>3. Click "Sign In". | Email: `sarah@flowspace.com`<br>Password: `wrongpass` | Login rejected; error banner displayed: *"Invalid credentials. Please use complete dummy emails..."* | Error banner shown; user remains unauthenticated. | **PASS** | High |
| **TC_AUTH_NEG_02** | Unregistered Email Address | User on login screen | 1. Enter unknown email.<br>2. Enter default password.<br>3. Click "Sign In". | Email: `hacker@flowspace.com`<br>Password: `password123` | Login fails with *"Invalid credentials"*; no session established. | Error banner shown. | **PASS** | High |
| **TC_AUTH_NEG_03** | Empty Email and Password Submission | User on login screen | 1. Leave email empty.<br>2. Leave password empty.<br>3. Click "Sign In". | Email: `""`<br>Password: `""` | HTML5 form validation blocks submission with *"Please fill out this field"*. | Form submission blocked. | **PASS** | Medium |
| **TC_AUTH_NEG_04** | Invalid Email Format (Missing @) | User on login screen | 1. Enter string without `@`.<br>2. Enter valid password.<br>3. Submit. | Email: `sarahflowspace.com`<br>Password: `password123` | Browser standard email validation prompts: *"Please include an '@' in the email address"*. | Browser validation prevented submit. | **PASS** | Medium |
| **TC_AUTH_NEG_05** | Missing Domain in Email | User on login screen | 1. Enter prefix with `@` only.<br>2. Submit. | Email: `sarah@`<br>Password: `password123` | Browser validation displays error: *"Please enter a part following '@'"*. | Browser validation blocked submission. | **PASS** | Medium |
| **TC_AUTH_NEG_06** | SQL Injection Attempt in Email Field | User on login screen | 1. Enter SQL injection payload.<br>2. Enter password.<br>3. Submit. | Email: `' OR '1'='1' -- @flowspace.com`<br>Password: `password123` | Application handles payload as plain string without executing query; rejects login safely. | Safely rejected with invalid credentials error. | **PASS** | Critical |
| **TC_AUTH_NEG_07** | Cross-Site Scripting (XSS) in Login Input | User on login screen | 1. Enter XSS payload in email field.<br>2. Submit. | Email: `<script>alert(1)</script>@flowspace.com`<br>Password: `password123` | React sanitizes string; no script executes in DOM. | No alert triggered; sanitized and rejected. | **PASS** | Critical |
| **TC_AUTH_NEG_08** | Whitespace-Only Password | User on login screen | 1. Enter valid email.<br>2. Enter only spaces as password.<br>3. Submit. | Email: `sarah@flowspace.com`<br>Password: `   ` | Rejected due to strict equality check against `password123`. | Login failed as expected. | **PASS** | Medium |
| **TC_AUTH_NEG_09** | Extremely Long String (Buffer Overflow Test) | User on login screen | 1. Paste 2,000+ characters into email field.<br>2. Submit. | Email: `a`.repeat(2000) + `@flowspace.com`<br>Password: `password123` | App stays responsive; rejects input gracefully without memory leak or crash. | Rejected cleanly without UI freeze. | **PASS** | Low |
| **TC_AUTH_NEG_10** | Accessing Protected Routes Without Authentication | Direct URL navigation | 1. Clear session / Incognito window.<br>2. Navigate directly to `http://<domain>/tasks`. | URL: `/tasks` | App detects null `currentUser` and redirects/restricts access to Login screen. | Redirected to Login page. | **PASS** | High |

---

## 3. Module 2: Task Management & Kanban Board Module

### 3.1 Positive Test Cases (10 Cases)

| Test ID | Test Scenario | Pre-Conditions | Test Steps | Test Data | Expected Result | Actual Result | Status | Priority |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_TASK_POS_01** | Create Task with Required Fields | Logged in as Sarah | 1. Click "+ New Entry" button.<br>2. Enter task title.<br>3. Click "Create". | Title: `Build Landing Page Hero` | Task created, appended to "To Do" column; modal closes. | Task appears in To Do column. | **PASS** | High |
| **TC_TASK_POS_02** | Create Task with Project Association | Logged in; at least 1 project exists | 1. Open New Entry slide-over.<br>2. Enter title.<br>3. Select project.<br>4. Click Submit. | Title: `Setup Analytics`<br>Project: `Website Redesign` | Task card renders with blue project pill `Website Redesign`. | Task created with project badge. | **PASS** | Medium |
| **TC_TASK_POS_03** | Assign Multiple Team Members | Logged in as Admin | 1. Open New Entry.<br>2. Toggle Marcus & Elena in Assignees list.<br>3. Submit. | Assignees: `['marcus', 'elena']` | Task card displays avatars for both assigned users. | Both member avatars displayed. | **PASS** | Medium |
| **TC_TASK_POS_04** | Move Task from "To Do" to "In Progress" | Task exists in "To Do" column | 1. Click and drag task card.<br>2. Drop over "In Progress" column. | Drag: Task ID `111` &rarr; Column `in_progress` | Task status updates; card moves to "In Progress"; column counter increments. | Task relocated and counters updated. | **PASS** | High |
| **TC_TASK_POS_05** | Move Task from "In Progress" to "Done" | Task in "In Progress" column | 1. Drag task card.<br>2. Drop over "Done" column. | Drag &rarr; Column `done` | Task moves to "Done" column; column counter adjusts. | Card moved to Done column. | **PASS** | High |
| **TC_TASK_POS_06** | Open Task Details Modal | At least 1 task on board | 1. Click on a task card. | Click target: Task card | Slide-over / Modal opens showing full details, assignees, project, and comments thread. | Detail modal opened with task details. | **PASS** | Medium |
| **TC_TASK_POS_07** | Post Comment in Task Thread | Task modal open | 1. Type comment in chat input.<br>2. Press Enter or click Send. | Comment: *"Mockups are ready for review."* | Comment appended to thread with user avatar, name, and timestamp. | Comment appears in thread immediately. | **PASS** | High |
| **TC_TASK_POS_08** | Edit Existing Comment | User has posted a comment | 1. Click comment menu &rarr; "Edit".<br>2. Modify text.<br>3. Save. | Updated text: *"Mockups are finalized."* | Comment updates in place with new text. | Comment updated in store and UI. | **PASS** | Low |
| **TC_TASK_POS_09** | Delete Comment | User is author of comment | 1. Click comment menu &rarr; "Delete".<br>2. Confirm deletion. | Action: Delete comment | Comment removed from thread and store. | Comment deleted cleanly. | **PASS** | Low |
| **TC_TASK_POS_10** | Upload File Attachment to Task | Task modal open | 1. Click attachment icon.<br>2. Choose valid PNG/PDF.<br>3. Upload. | File: `architecture_diagram.png` (500KB) | File uploaded to storage; automated comment posted with file download link. | File uploaded and linked in comments. | **PASS** | Medium |

---

### 3.2 Negative Test Cases (10 Cases)

| Test ID | Test Scenario | Pre-Conditions | Test Steps | Test Data | Expected Result | Actual Result | Status | Priority |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_TASK_NEG_01** | Create Task with Blank Title | New Entry slide-over open | 1. Leave title empty.<br>2. Click Create. | Title: `""` | Submission blocked; alert shown: *"Title is required"*; task not created. | Alert shown; no empty task added. | **PASS** | High |
| **TC_TASK_NEG_02** | Create Task with Whitespace Title Only | New Entry slide-over open | 1. Enter spaces in title.<br>2. Click Create. | Title: `     ` | Form validation rejects blank/whitespace title; does not add blank task card. | Submission blocked. | **PASS** | Medium |
| **TC_TASK_NEG_03** | Submit Empty Comment | Task modal open | 1. Leave comment input empty.<br>2. Click Send. | Comment: `""` | Function returns early (`if (!newComment.trim()) return`); no empty comment posted. | Ignored; no comment added. | **PASS** | Low |
| **TC_TASK_NEG_04** | Submit Whitespace-Only Comment | Task modal open | 1. Type several spaces.<br>2. Press Enter. | Comment: `   \n  ` | Trim check blocks submission; thread remains clean. | Ignored; no empty bubble created. | **PASS** | Low |
| **TC_TASK_NEG_05** | Delete Non-Existent Comment ID | Developer console / API call | 1. Trigger `deleteComment` with invalid UUID. | ID: `00000000-0000-0000-0000-000000000000` | Supabase returns non-fatal error; UI handles gracefully without white screen crash. | Handled gracefully without crash. | **PASS** | Medium |
| **TC_TASK_NEG_06** | XSS Script Injection in Task Title | New Entry slide-over open | 1. Enter malicious script tag in Title.<br>2. Submit. | Title: `<img src=x onerror=alert('XSS')>` | React JSX escapes string; renders as plain text; no script executed. | Rendered as text; zero script execution. | **PASS** | Critical |
| **TC_TASK_NEG_07** | HTML Injection in Comment Body | Task modal open | 1. Post comment containing HTML markup. | Comment: `<b style="color:red">Urgent</b>` | Rendered as escaped text string; raw HTML styles not applied. | Escaped safely in comment stream. | **PASS** | Critical |
| **TC_TASK_NEG_08** | Drop Task Outside Valid Column Target | Dragging task card | 1. Start dragging task card.<br>2. Release drag over page header/sidebar. | Drop target: Page Background / Header | Drop event ignored; task returns to its original column without state corruption. | Task remains in original column. | **PASS** | Medium |
| **TC_TASK_NEG_09** | Touch Drag-and-Drop on Mobile Screen | Mobile viewport (iPhone SE / 375px) | 1. Attempt HTML5 drag-and-drop on mobile touchscreen. | Gesture: Touch swipe on card | HTML5 Drag-and-Drop API has limited native touch support on some mobile browsers without polyfill. | Identified: Drag requires mouse events or desktop browser. | **FAIL** *(Minor Defect #DEF-01)* | Low |
| **TC_TASK_NEG_10** | Upload File Without Selecting Any File | Task modal open | 1. Click upload.<br>2. Cancel file dialog. | File: `null` / Cancelled | Input change event handles `!selectedFile` guard clause; upload is aborted without error. | Gracefully ignored without error. | **PASS** | Low |

---

## 4. Defect Log & Recommendations

### 4.1 Logged Defects

| Defect ID | Severity | Module | Description | Steps to Reproduce | Recommended Fix |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **DEF-01** | Low | Tasks (Kanban) | Native HTML5 `draggable` does not respond to standard mobile touch gestures on touchscreens. | 1. Open Tasks board in Mobile responsive view.<br>2. Long-press and drag a task card. | Introduce a touch-compatible drag-and-drop library (e.g. `@hello-pangea/dnd` or `dnd-kit`) or provide a column dropdown selector on each card. |

---

## 5. Conclusion & Test Sign-off

- **Authentication Module**: Scored **100% (20/20)** pass rate. Authentication logic, mock fallbacks, demo fast-fill, and error messaging function properly.
- **Task Management Module**: Scored **95% (19/20)** pass rate. Kanban board operations, comment threads, project badges, and file attachments perform smoothly across all standard workflows.
- **Overall Quality Assessment**: **Production-Ready** for desktop web environments.
