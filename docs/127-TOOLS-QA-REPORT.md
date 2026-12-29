# 105 Active Tools — QA Report

## 1. Count & Integrity Verification
- **Active Categories**: **9**
- **Total Active Tools**: **105** (105 unique IDs; 0 duplicate IDs)
- **Removed from active catalogue**: 17 tools, including all 5 tools formerly in Forms & Data Extraction.
- **Historical master catalogue**: preserved separately and is not used by the active frontend catalogue.

## 2. Removed Tools and Category
- Removed tool IDs: PDF-004, PDF-005, PDF-007, PDF-011, PDF-013, PDF-014, PDF-016, PDF-022, PDF-036, PDF-038, PDF-044, PDF-045, FRM-001, FRM-002, FRM-003, FRM-004, FRM-005.
- Removed category: Forms & Data Extraction (code H).
- The active frontend catalogue no longer contains these IDs or the category.
- Shared PDF page editor and existing Merge PDF / Split PDF functionality must remain intact.

## 3. Build Verification
- Run `npm run build` from `frontend/` after pulling this commit.
- Verify Tools page shows 105 tools and 9 categories, and no removed tool or category appears in search, filters, cards, or dynamic catalogue routes.
