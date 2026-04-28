# Test Cases: Registration Form

| Field | Value |
|-------|-------|
| **Version** | 1.0 |
| **Author** | Auto-generated |
| **Date** | 2026-04-21 |
| **Total Test Cases** | 12 |

---

## Test Case Format

| Field | Description |
|-------|-------------|
| **TC ID** | Unique identifier (TC-001, TC-002, ...) |
| **Title** | Brief description of what is tested |
| **Preconditions** | What must be true before the test |
| **Steps** | Step-by-step instructions |
| **Expected Result** | What should happen |
| **Priority** | High / Medium / Low |
| **Category** | Smoke / Functional / Negative |
| **Spec File** | Corresponding Playwright spec file |

---

## Test Cases

### TC-REG-001: Successful registration with all valid mandatory fields
| Field | Value |
|-------|-------|
| **TC ID** | TC-REG-001 |
| **Title** | Successful registration with all valid mandatory fields |
| **Preconditions** | Registration page is open |
| **Steps** | 1. Fill all mandatory fields with valid data.<br>2. Click Save. |
| **Expected Result** | Registration is successful. Confirmation message is shown. |
| **Priority** | High |
| **Category** | Smoke, Functional |
| **Spec File** | tests/registration.spec.ts |

### TC-REG-002: Attempt registration with all mandatory fields empty
| Field | Value |
|-------|-------|
| **TC ID** | TC-REG-002 |
| **Title** | Attempt registration with all mandatory fields empty |
| **Preconditions** | Registration page is open |
| **Steps** | 1. Leave all mandatory fields empty.<br>2. Click Save. |
| **Expected Result** | Validation errors are shown for all required fields. Registration is not submitted. |
| **Priority** | High |
| **Category** | Negative |
| **Spec File** | tests/registration.spec.ts |

### TC-REG-003: Attempt registration with only some mandatory fields filled
| Field | Value |
|-------|-------|
| **TC ID** | TC-REG-003 |
| **Title** | Attempt registration with only some mandatory fields filled |
| **Preconditions** | Registration page is open |
| **Steps** | 1. Fill only a subset of mandatory fields.<br>2. Leave at least one required field empty.<br>3. Click Save. |
| **Expected Result** | Validation errors are shown for missing required fields. Registration is not submitted. |
| **Priority** | High |
| **Category** | Negative |
| **Spec File** | tests/registration.spec.ts |

### TC-REG-004: Attempt registration with invalid data in fields
| Field | Value |
|-------|-------|
| **TC ID** | TC-REG-004 |
| **Title** | Attempt registration with invalid data in fields |
| **Preconditions** | Registration page is open |
| **Steps** | 1. Enter invalid data in one or more fields (e.g., special characters in House No, numbers in Name, etc.).<br>2. Click Save. |
| **Expected Result** | Validation errors are shown for fields with invalid data. Registration is not submitted. |
| **Priority** | High |
| **Category** | Negative |
| **Spec File** | tests/registration.spec.ts |

### TC-REG-005: Reset button clears all fields
| Field | Value |
|-------|-------|
| **TC ID** | TC-REG-005 |
| **Title** | Reset button clears all fields |
| **Preconditions** | Registration page is open. Some fields are filled. |
| **Steps** | 1. Fill some or all fields.<br>2. Click Reset. |
| **Expected Result** | All fields are cleared. Form returns to initial state. |
| **Priority** | Medium |
| **Category** | Functional |
| **Spec File** | tests/registration.spec.ts |

### TC-REG-006: Save button is disabled until all mandatory fields are filled
| Field | Value |
|-------|-------|
| **TC ID** | TC-REG-006 |
| **Title** | Save button is disabled until all mandatory fields are filled |
| **Preconditions** | Registration page is open |
| **Steps** | 1. Leave one or more mandatory fields empty.<br>2. Observe the Save button state. |
| **Expected Result** | Save button is disabled or form cannot be submitted until all required fields are filled. |
| **Priority** | Medium |
| **Category** | Functional |
| **Spec File** | tests/registration.spec.ts |

### TC-REG-007: Field-specific validation for Complaint/Request Type
| Field | Value |
|-------|-------|
| **TC ID** | TC-REG-007 |
| **Title** | Field-specific validation for Complaint/Request Type |
| **Preconditions** | Registration page is open |
| **Steps** | 1. Leave Complaint/Request Type unselected.<br>2. Click Save. |
| **Expected Result** | Validation error is shown for Complaint/Request Type. |
| **Priority** | High |
| **Category** | Negative |
| **Spec File** | tests/registration.spec.ts |

### TC-REG-008: Field-specific validation for Complaint Request Nature
| Field | Value |
|-------|-------|
| **TC ID** | TC-REG-008 |
| **Title** | Field-specific validation for Complaint Request Nature |
| **Preconditions** | Registration page is open |
| **Steps** | 1. Leave Complaint Request Nature unselected.<br>2. Click Save. |
| **Expected Result** | Validation error is shown for Complaint Request Nature. |
| **Priority** | High |
| **Category** | Negative |
| **Spec File** | tests/registration.spec.ts |

### TC-REG-009: Field-specific validation for Complaint/Request Area
| Field | Value |
|-------|-------|
| **TC ID** | TC-REG-009 |
| **Title** | Field-specific validation for Complaint/Request Area |
| **Preconditions** | Registration page is open |
| **Steps** | 1. Leave Complaint/Request Area unselected.<br>2. Click Save. |
| **Expected Result** | Validation error is shown for Complaint/Request Area. |
| **Priority** | High |
| **Category** | Negative |
| **Spec File** | tests/registration.spec.ts |

### TC-REG-010: Field-specific validation for Complainant Name
| Field | Value |
|-------|-------|
| **TC ID** | TC-REG-010 |
| **Title** | Field-specific validation for Complainant Name |
| **Preconditions** | Registration page is open |
| **Steps** | 1. Leave Complainant Name empty.<br>2. Click Save. |
| **Expected Result** | Validation error is shown for Complainant Name. |
| **Priority** | High |
| **Category** | Negative |
| **Spec File** | tests/registration.spec.ts |

### TC-REG-011: Field-specific validation for House No, Street Name, Nearest Landmark
| Field | Value |
|-------|-------|
| **TC ID** | TC-REG-011 |
| **Title** | Field-specific validation for House No, Street Name, Nearest Landmark |
| **Preconditions** | Registration page is open |
| **Steps** | 1. Leave House No, Street Name, or Nearest Landmark empty (one at a time).<br>2. Click Save. |
| **Expected Result** | Validation error is shown for each empty required field. |
| **Priority** | High |
| **Category** | Negative |
| **Spec File** | tests/registration.spec.ts |

### TC-REG-012: Registration with optional fields left empty
| Field | Value |
|-------|-------|
| **TC ID** | TC-REG-012 |
| **Title** | Registration with optional fields left empty |
| **Preconditions** | Registration page is open |
| **Steps** | 1. Fill all mandatory fields with valid data.<br>2. Leave optional fields (e.g., Colony Name, Complaint/Request Details) empty.<br>3. Click Save. |
| **Expected Result** | Registration is successful. Confirmation message is shown. |
| **Priority** | Medium |
| **Category** | Functional |
| **Spec File** | tests/registration.spec.ts |

---

## Test Data

- Create a test data file (e.g., `tests/test-data/registration.json`) with valid and invalid data sets for automated execution and future reference.
- Example structure:

```json
[
  {
    "ComplaintRequestType": "Service Request",
    "ComplaintRequestNature": "Water Supply",
    "ComplaintRequestArea": "Area 1",
    "ComplainantName": "John Doe",
    "HouseNo": "123",
    "StreetName": "Main Street",
    "NearestLandmark": "Near Park",
    "ColonyName": "Green Colony",
    "ComplaintRequestDetails": "No water supply since morning."
  },
  ...
]
```

---

## Summary

| Priority | Count |
|----------|-------|
| High     | 9     |
| Medium   | 3     |
| Low      | 0     |
| **Total**| **12** |

| Category   | Count |
|------------|-------|
| Functional | 4     |
| Negative   | 7     |
| Smoke      | 1     |
