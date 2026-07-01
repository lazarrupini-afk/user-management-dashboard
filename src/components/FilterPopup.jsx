import { useState, useEffect } from "react";

// A popup (modal) with one text field per filterable column.
// It keeps its own "draft" state so the user can type freely and only
// apply the filters when they click "Apply" (not on every keystroke).
export default function FilterPopup({ initialFilters, onApply, onClose }) {
  const [draft, setDraft] = useState(initialFilters);

  useEffect(() => {
    setDraft(initialFilters);
  }, [initialFilters]);

  const handleChange = (field, value) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
  };

  const handleClear = () => {
    const cleared = {
      firstName: "",
      lastName: "",
      email: "",
      department: "",
    };
    setDraft(cleared);
    onApply(cleared);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Filter Users</h2>

        <div className="form-field">
          <label htmlFor="filter-firstName">First Name</label>
          <input
            id="filter-firstName"
            type="text"
            value={draft.firstName}
            onChange={(e) => handleChange("firstName", e.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="filter-lastName">Last Name</label>
          <input
            id="filter-lastName"
            type="text"
            value={draft.lastName}
            onChange={(e) => handleChange("lastName", e.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="filter-email">Email</label>
          <input
            id="filter-email"
            type="text"
            value={draft.email}
            onChange={(e) => handleChange("email", e.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="filter-department">Department</label>
          <input
            id="filter-department"
            type="text"
            value={draft.department}
            onChange={(e) => handleChange("department", e.target.value)}
          />
        </div>

        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={handleClear}>
            Clear
          </button>
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button
            className="btn btn-primary"
            onClick={() => {
              onApply(draft);
              onClose();
            }}
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}
