# Test Plan: Activity Center Dashboard

**Objective:**
Verify that each dashboard tile (e.g., Pending Complaints, Rectified Complaints, etc.) displays a count that matches the number of records shown in the corresponding data table when clicked.

**Scope:**
- Dashboard tiles in the Activity Center (e.g., Pending Complaints, Rectified Complaints, Verification, Inspection Pending, etc.)
- Data tables displayed after clicking each tile

**Assumptions:**
- User is logged in and has access to the Activity Center.
- Data is loaded and visible for all tiles.

**Test Areas:**
- Tile count and table row count consistency
- Navigation from tile to table
- Negative case: mismatch between tile and table counts

**Related Spec:** tests/test-1.spec.ts
