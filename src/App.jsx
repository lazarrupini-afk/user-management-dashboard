import { useState, useMemo } from "react";
import { useUsers } from "./hooks/useUsers";
import SearchSortBar from "./components/SearchSortBar";
import FilterPopup from "./components/FilterPopup";
import UserTable from "./components/UserTable";
import UserFormModal from "./components/UserFormModal";
import Pagination from "./components/Pagination";
import ErrorBanner from "./components/ErrorBanner";
import "./App.css";

const EMPTY_FILTERS = { firstName: "", lastName: "", email: "", department: "" };

export default function App() {
  const { users, loading, error, setError, addUser, editUser, removeUser } = useUsers();

  // --- Search / Sort / Filter state ---
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [showFilterPopup, setShowFilterPopup] = useState(false);

  // --- Pagination state ---
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // --- Modal state (Add/Edit form) ---
  const [editingUser, setEditingUser] = useState(null); // null = closed, {} = add, user = edit
  const [showForm, setShowForm] = useState(false);

  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  // useMemo recalculates this list only when its dependencies change,
  // instead of on every single render — a small performance habit worth
  // having even though this list is tiny.
  const processedUsers = useMemo(() => {
    let result = [...users];

    // 1. Search across name + email
    if (searchTerm.trim()) {
      const term = searchTerm.trim().toLowerCase();
      result = result.filter(
        (u) =>
          u.firstName.toLowerCase().includes(term) ||
          u.lastName.toLowerCase().includes(term) ||
          u.email.toLowerCase().includes(term)
      );
    }

    // 2. Filter popup fields (each is an independent "contains" match)
    Object.entries(filters).forEach(([field, value]) => {
      if (value.trim()) {
        result = result.filter((u) =>
          String(u[field]).toLowerCase().includes(value.trim().toLowerCase())
        );
      }
    });

    // 3. Sort
    if (sortBy) {
      const [field, direction] = sortBy.split("-");
      result.sort((a, b) => {
        const valA = String(a[field]).toLowerCase();
        const valB = String(b[field]).toLowerCase();
        if (valA < valB) return direction === "asc" ? -1 : 1;
        if (valA > valB) return direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [users, searchTerm, filters, sortBy]);

  // --- Pagination math, derived from the processed list ---
  const totalPages = Math.max(1, Math.ceil(processedUsers.length / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const paginatedUsers = processedUsers.slice(
    (safeCurrentPage - 1) * pageSize,
    safeCurrentPage * pageSize
  );

  // Any time search/filter/sort changes, jump back to page 1 so the user
  // doesn't land on an empty page.
  const updateSearch = (value) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };
  const updateFilters = (value) => {
    setFilters(value);
    setCurrentPage(1);
  };
  const updateSort = (value) => {
    setSortBy(value);
    setCurrentPage(1);
  };
  const updatePageSize = (size) => {
    setPageSize(size);
    setCurrentPage(1);
  };

  // --- Add / Edit / Delete handlers ---
  const openAddForm = () => {
    setEditingUser(null);
    setShowForm(true);
  };
  const openEditForm = (user) => {
    setEditingUser(user);
    setShowForm(true);
  };
  const handleSave = (payload) => {
    return editingUser ? editUser(editingUser.id, payload) : addUser(payload);
  };
  const handleDelete = async (user) => {
    const confirmed = window.confirm(
      `Delete ${user.firstName} ${user.lastName}? This cannot be undone.`
    );
    if (confirmed) {
      await removeUser(user.id);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>User Management Dashboard</h1>
        <button className="btn btn-primary" onClick={openAddForm}>
          + Add User
        </button>
      </header>

      <ErrorBanner message={error} onDismiss={() => setError(null)} />

      <SearchSortBar
        searchTerm={searchTerm}
        onSearchChange={updateSearch}
        sortBy={sortBy}
        onSortChange={updateSort}
        onOpenFilters={() => setShowFilterPopup(true)}
        activeFilterCount={activeFilterCount}
      />

      {loading ? (
        <p className="loading-state">Loading users...</p>
      ) : (
        <>
          <UserTable users={paginatedUsers} onEdit={openEditForm} onDelete={handleDelete} />
          <Pagination
            currentPage={safeCurrentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={processedUsers.length}
            onPageChange={setCurrentPage}
            onPageSizeChange={updatePageSize}
          />
        </>
      )}

      {showFilterPopup && (
        <FilterPopup
          initialFilters={filters}
          onApply={updateFilters}
          onClose={() => setShowFilterPopup(false)}
        />
      )}

      {showForm && (
        <UserFormModal
          user={editingUser}
          onSave={handleSave}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
