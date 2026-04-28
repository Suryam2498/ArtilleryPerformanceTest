# Test Cases: Activity Center Dashboard

| Field | Value |
|-------|-------|
| **Version** | 1.0 |
| **Author** | Auto-generated |
| **Date** | 2026-04-20 |
| **Total Test Cases** | 7 |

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

### TC-001: Pending Complaints tile count matches table row count
| Field | Value |
|-------|-------|
| **TC ID** | TC-001 |
| **Title** | Pending Complaints tile count matches table row count |
| **Preconditions** | User is logged in and on the Activity Center page |
| **Steps** | 1. Observe the count on the “Pending Complaints” tile.<br>2. Click the tile.<br>3. Count the number of rows in the “Pending Complaints List” table. |
| **Expected Result** | The number on the tile matches the number of rows in the table. |
| **Priority** | High |
| **Category** | Functional |
| **Spec File** | tests/test-1.spec.ts |

### TC-001-Fail: Pending Complaints tile and table count mismatch
| Field | Value |
|-------|-------|
| **TC ID** | TC-001-Fail |
| **Title** | Pending Complaints tile and table count mismatch |
| **Preconditions** | User is logged in and on the Activity Center page |
| **Steps** | 1. Observe the “Pending Complaints” tile shows 90.<br>2. Click the tile.<br>3. The table shows only 50 rows. |
| **Expected Result** | The tile and table counts should match.<br>**Actual:** Tile shows 90, table shows 50. |
| **Priority** | High |
| **Category** | Negative |
| **Spec File** | tests/test-1.spec.ts |

### TC-002: Rectified Complaints tile count matches table row count
| Field | Value |
|-------|-------|
| **TC ID** | TC-002 |
| **Title** | Rectified Complaints tile count matches table row count |
| **Preconditions** | User is logged in and on the Activity Center page |
| **Steps** | 1. Observe the count on the “Rectified Complaints” tile.<br>2. Click the tile.<br>3. Count the number of rows in the “Rectified Complaints List” table. |
| **Expected Result** | The number on the tile matches the number of rows in the table. |
| **Priority** | High |
| **Category** | Functional |
| **Spec File** | tests/test-1.spec.ts |

### TC-003: Verification tile count matches table row count
| Field | Value |
|-------|-------|
| **TC ID** | TC-003 |
| **Title** | Verification tile count matches table row count |
| **Preconditions** | User is logged in and on the Activity Center page |
| **Steps** | 1. Observe the count on the “Verification” tile.<br>2. Click the tile.<br>3. Count the number of rows in the “Verification List” table. |
| **Expected Result** | The number on the tile matches the number of rows in the table. |
| **Priority** | Medium |
| **Category** | Functional |
| **Spec File** | tests/test-1.spec.ts |

### TC-004: Inspection Pending tile count matches table row count
| Field | Value |
|-------|-------|
| **TC ID** | TC-004 |
| **Title** | Inspection Pending tile count matches table row count |
| **Preconditions** | User is logged in and on the Activity Center page |
| **Steps** | 1. Observe the count on the “Inspection Pending” tile.<br>2. Click the tile.<br>3. Count the number of rows in the “Inspection Pending List” table. |
| **Expected Result** | The number on the tile matches the number of rows in the table. |
| **Priority** | Medium |
| **Category** | Functional |
| **Spec File** | tests/test-1.spec.ts |

### TC-005: Payment Due tile count matches table row count
| Field | Value |
|-------|-------|
| **TC ID** | TC-005 |
| **Title** | Payment Due tile count matches table row count |
| **Preconditions** | User is logged in and on the Activity Center page |
| **Steps** | 1. Observe the count on the “Payment Due” tile.<br>2. Click the tile.<br>3. Count the number of rows in the “Payment Due List” table. |
| **Expected Result** | The number on the tile matches the number of rows in the table. |
| **Priority** | Medium |
| **Category** | Functional |
| **Spec File** | tests/test-1.spec.ts |

### TC-006: Escalations tile count matches table row count
| Field | Value |
|-------|-------|
| **TC ID** | TC-006 |
| **Title** | Escalations tile count matches table row count |
| **Preconditions** | User is logged in and on the Activity Center page |
| **Steps** | 1. Observe the count on the “Escalations” tile.<br>2. Click the tile.<br>3. Count the number of rows in the “Escalations List” table. |
| **Expected Result** | The number on the tile matches the number of rows in the table. |
| **Priority** | Medium |
| **Category** | Functional |
| **Spec File** | tests/test-1.spec.ts |

### TC-007: Dashboard tiles dynamic count matches table total
| Field | Value |
|-------|-------|
| **TC ID** | TC-007 |
| **Title** | Dashboard tiles with numbers match their data table total |
| **Preconditions** | User is logged in and on the Activity Center page |
| **Steps** | 1. For each dashboard tile, if the tile shows a number (not empty), click the tile.<br>2. After navigation, get the total count from the data table (from summary/footer or by counting rows).<br>3. Compare the tile number with the table total. |
| **Expected Result** | The number on each tile matches the total count in the corresponding data table. Tiles with no number are skipped. |
| **Priority** | High |
| **Category** | Functional |
| **Spec File** | tests/dashboard-tiles-dynamic.spec.ts |

---

## Summary

| Priority | Count |
|----------|-------|
| High     | 2     |
| Medium   | 4     |
| Low      | 0     |
| **Total**| **6** |

| Category   | Count |
|------------|-------|
| Functional | 5     |
| Negative   | 1     |
| Smoke      | 0     |
