# RBAC Admin Test Cases

## TC-RBAC-001: Admin can create a new request type ("New" action)
| Field | Value |
|-------|-------|
| **TC ID** | TC-RBAC-001 |
| **Title** | Admin can create a new request type using the "New" action |
| **Preconditions** | Admin user is logged in and on the relevant RBAC management page |
| **Steps** | 1. Click the "New" button.<br>2. Fill in the required fields for a new request type.<br>3. (Do not save yet) |
| **Expected Result** | The form for creating a new request type is displayed and fields are editable. |
| **Priority** | High |
| **Category** | Functional |
| **Spec File** | tests/rbac-admin.spec.ts |

---

## TC-RBAC-002: Admin can save a new request type ("Save" action)
| Field | Value |
|-------|-------|
| **TC ID** | TC-RBAC-002 |
| **Title** | Admin can save a new request type using the "Save" action |
| **Preconditions** | Admin user is on the "New Request Type" form with valid data entered |
| **Steps** | 1. Click the "Save" button.<br>2. Observe the system response. |
| **Expected Result** | The new request type is saved and appears in the list. A success message is shown. |
| **Priority** | High |
| **Category** | Functional |
| **Spec File** | tests/rbac-admin.spec.ts |
