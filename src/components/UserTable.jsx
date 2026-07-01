// Purely presentational: it just renders whatever rows it's given.
// It doesn't know about filtering, sorting, or pagination — that logic
// lives in App.jsx, which keeps this component simple and reusable.

export default function UserTable({ users, onEdit, onDelete }) {
  if (users.length === 0) {
    return <p className="empty-state">No users match your search or filters.</p>;
  }

  return (
    <div className="table-wrapper">
      <table className="user-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td data-label="ID">{user.id}</td>
              <td data-label="First Name">{user.firstName}</td>
              <td data-label="Last Name">{user.lastName}</td>
              <td data-label="Email">{user.email}</td>
              <td data-label="Department">{user.department}</td>
              <td data-label="Actions" className="actions-cell">
                <button className="btn btn-small" onClick={() => onEdit(user)}>
                  Edit
                </button>
                <button
                  className="btn btn-small btn-danger"
                  onClick={() => onDelete(user)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
