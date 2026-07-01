// A "custom hook" is just a reusable function that holds React state + logic.
// Any component can call useUsers() to get access to the user list and
// functions to add/edit/delete, without needing to know how it works inside.

import { useState, useEffect, useCallback } from "react";
import * as api from "../services/api";

export function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Runs once when the app first loads, to fetch the initial user list.
  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.fetchUsers();
      setUsers(data);
    } catch (err) {
      setError("Could not load users. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  // Add a user. JSONPlaceholder doesn't persist it, so we manually add it
  // to our local state after a successful response (this is called an
  // "optimistic-style" update after confirmation).
  const addUser = async (userData) => {
    try {
      const created = await api.createUser(userData);
      // JSONPlaceholder always returns id: 11 for new users, which would
      // collide across multiple adds. We generate a locally-unique id instead.
      const newUser = { ...created, id: Date.now() };
      setUsers((prev) => [newUser, ...prev]);
      return { success: true };
    } catch (err) {
      setError("Could not add user. Please try again.");
      return { success: false };
    }
  };

  // Edit a user. Same idea: call the API, then update local state so the
  // UI reflects the change immediately.
  const editUser = async (id, userData) => {
    try {
      await api.updateUser(id, userData);
      setUsers((prev) =>
        prev.map((u) => (u.id === id ? { ...u, ...userData } : u))
      );
      return { success: true };
    } catch (err) {
      setError("Could not update user. Please try again.");
      return { success: false };
    }
  };

  // Delete a user.
  const removeUser = async (id) => {
    try {
      await api.deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      return { success: true };
    } catch (err) {
      setError("Could not delete user. Please try again.");
      return { success: false };
    }
  };

  return {
    users,
    loading,
    error,
    setError,
    addUser,
    editUser,
    removeUser,
    reloadUsers: loadUsers,
  };
}
