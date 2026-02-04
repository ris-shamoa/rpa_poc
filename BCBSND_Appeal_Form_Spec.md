# BCBSND Provider Appeal Form Specification

## Overview
**Source URL:** `https://www.bcbsnd.com/providers/eligibility-claims/provider-appeal`
**Purpose:** Allows providers to submit appeals for claim determinations.
**Type:** Multi-step wizard form with client-side validation and conditional logic.

This document serves as a comprehensive specification for reproducing the form's functionality and design.

---

## 2. User Flow & Navigation
The form is divided into **6 sequential steps**. Navigation is controlled by "Next" and "Previous" buttons. A progress indicator (sidebar on desktop) visualizes the current step.

**Step Sequence:**
1.  **Start (Screening)**: Conditional questions to qualify the appeal.
2.  **Member Information**: identification of the patient.
3.  **Provider Information**: Identification of the medical provider.
4.  **Submitter Information**: Contact details for the person filling the form.
5.  **Appeal Information**: Specifics of the claim and dispute.
6.  **Appeals Documentation**: File uploads.
7.  **Review**: Summary of all entered data before submission.

---

## 3. Detailed Field Specifications

### Step 1: Start (Screening Logic)
**Header:** "Provider Appeal Form (Online Version)"
**Note:** "The appeal form should not be used to submit a claim correction or as a venue for submitting medical records or EOBs."

#### Question 1: Member Request
*   **Label:** "Are you submitting this appeal at the request of a member?"
*   **Type:** Radio Group (Yes / No)
*   **Validation:** Required.
*   **Logic (Conditional):**
    *   **If Yes:**
        *   **Sub-Question:** "Do you have an Authorization to Release Information (ARI) form completed for this member?" (Radio: Yes / No / I'm not sure)
        *   **If No/Unsure:** System blocks progress. *Message: "We cannot process this appeal without a signed ARI form."*
        *   **If Yes:**
            *   Show Field: "Date Member Signed ARI" (Date Picker)
            *   Show Field: "Attach a copy of the ARI form" (File Upload)
    *   **If No:** Proceed normally.

#### Question 2: Previous Claim
*   **Label:** "Has a claim already been submitted for the service you are appealing?"
*   **Type:** Radio Group (Yes / No)
*   **Validation:** Required.
*   **Logic (Conditional):**
    *   **If No:** System blocks progress. *Message: "Please submit the claim prior to submitting an appeal."*
    *   **If Yes:** User can proceed. Displays "Information you will need" list (Member ID, Claim #, Charge, Docs).

---

### Step 2: Member Information
*   **Member First Name**
    *   Type: Text Input
    *   Required: Yes
*   **MI (Middle Initial)**
    *   Type: Text Input (Short)
    *   Required: No
*   **Member Last Name**
    *   Type: Text Input
    *   Required: Yes
*   **Member Date of Birth**
    *   Type: Date Input
    *   Format: MM/DD/YYYY
    *   Functionality: Date picker calendar widget + manual entry.
    *   Required: Yes
*   **Member Phone Number**
    *   Type: Text Input
    *   Mask: `(###) ###-####` (Auto-formatting)
    *   Required: Yes
*   **Member ID Number**
    *   Type: Text Input
    *   Mask: `YQD` prefix is often standard or placeholder suggests format like `YQDxxxxxxxxxxxx`.
    *   Placeholder: `YQD _ _ _ _ _ _ _ _ _ _ _ _`
    *   Required: Yes

---

### Step 3: Provider Information
*   **Facility Name**
    *   Type: Text Input
    *   Required: Yes
*   **Provider First Name**
    *   Type: Text Input
    *   Required: Yes
*   **MI**
    *   Type: Text Input
    *   Required: No
*   **Provider Last Name**
    *   Type: Text Input
    *   Required: Yes
*   **Provider NPI (National Provider Identifier)**
    *   Type: Text Input
    *   Mask: 10 Digits
    *   Placeholder: `_ _ _ _ _ _ _ _ _ _`
    *   Required: Yes

---

### Step 4: Submitter Information
*   **Submitter Information same as Provider?** (Checkbox/Implied feature often present, but separate fields listed below as captured)
*   **Submitter First Name**
    *   Type: Text Input
    *   Required: Yes
*   **MI**
    *   Type: Text Input
    *   Required: No
*   **Submitter Last Name**
    *   Type: Text Input
    *   Required: Yes
*   **Address Line 1**
    *   Type: Text Input (with Address Autocomplete/Geopoint usually enabled)
    *   Required: Yes
*   **Address Line 2**
    *   Type: Text Input
    *   Required: No
*   **City**
    *   Type: Text Input
    *   Required: Yes
*   **State**
    *   Type: Dropdown Select
    *   Options: All US States (ND, MN, SD, etc.)
    *   Required: Yes
*   **ZIP Code**
    *   Type: Text Input
    *   Required: Yes
*   **Phone Number**
    *   Type: Text Input
    *   Mask: `(###) ###-####`
    *   Required: Yes
*   **Fax Number**
    *   Type: Text Input
    *   Mask: `(###) ###-####`
    *   Required: Yes

---

### Step 5: Appeal Information
*   **Reference Number**
    *   Type: Text Input
    *   Mask: 10 Digits (Claim # usually)
    *   Required: No (but heavily recommended)
*   **Date of Service**
    *   Type: Date Input (MM/DD/YYYY)
    *   Required: Yes
*   **Explanation / Reason for Appeal**
    *   Type: Textarea (Large text block)
    *   Label/Hint: "In fine detail, explain your disagreement and why you are requesting the determination to be reviewed."
    *   Required: Yes
*   **Total Charge Amount**
    *   Type: Currency Input
    *   Placeholder: `$0.00`
    *   Required: No

---

### Step 6: Appeals Documentation
*   **Instruction:** "Please attach supporting documentation such as physician's notes, operation reports, x-rays, lab results."
*   **Component:** File Uploader
*   **Constraints:**
    *   Max Size: 10MB
    *   Allowed Types: PDF (`.pdf`), Images (`.jpg`, `.png`, etc.)
*   **Action:** "Attach" button opens system file dialog.

---

### Step 7: Review & Submit
*   **Layout:** Read-only summary of all Steps 1-6.
*   **Interaction:** "Edit" button next to each section header allows user to jump back to that specific step to make changes.
*   **Disclaimer/Action:** "Print this page for your records before submitting the appeal."
*   **Primary Action:** "Submit" Button (Solid Blue).

---

## 4. UI/Design System Notes
*   **Colors:**
    *   Primary Blue (Buttons, Headers): Approx. BCBS brand blue (`#005eb8` or similar).
    *   Error Red: Standard validation red for text and field borders.
    *   Background: White content area on light grey page background.
*   **Components:**
    *   Inputs have floating labels or distinct top labels.
    *   Buttons: "Next" is Primary (Filled), "Previous" is Secondary (Outline).
    *   Progress Sidebar: Active step is highlighted; completed steps often have a checkmark.
