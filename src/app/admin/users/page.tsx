"use client";

import { useEffect, useState, useCallback } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface UserRow {
  _id: string;
  email: string;
  role: "user" | "admin";
  createdAt: string;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const authHeaders = () => ({
    Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
  });

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/users`, { headers: authHeaders() });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to load users");
      }
      setUsers(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load users");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const toggleRole = async (user: UserRow) => {
    const nextRole = user.role === "admin" ? "user" : "admin";
    const res = await fetch(`${API_URL}/users/${user._id}/role`, {
      method: "PATCH",
      headers: { ...authHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify({ role: nextRole }),
    });
    if (res.ok) {
      fetchUsers();
    }
  };

  const deleteUser = async (user: UserRow) => {
    if (!window.confirm(`Delete ${user.email}? This cannot be undone.`)) {
      return;
    }
    const res = await fetch(`${API_URL}/users/${user._id}`, {
      method: "DELETE",
      headers: authHeaders(),
    });
    if (res.ok) {
      fetchUsers();
    } else {
      const data = await res.json();
      setError(data.message || "Failed to delete user");
    }
  };

  if (loading) {
    return <p className="text-sm text-on-surface-variant">Loading users...</p>;
  }

  return (
    <div>
      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="text-left border-b border-outline-variant/30 text-on-surface-variant">
            <th className="py-2 pr-4">Email</th>
            <th className="py-2 pr-4">Role</th>
            <th className="py-2 pr-4">Created</th>
            <th className="py-2 pr-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="border-b border-outline-variant/20">
              <td className="py-2 pr-4">{user.email}</td>
              <td className="py-2 pr-4 capitalize">{user.role}</td>
              <td className="py-2 pr-4">{new Date(user.createdAt).toLocaleDateString()}</td>
              <td className="py-2 pr-4 flex gap-2">
                <button
                  onClick={() => toggleRole(user)}
                  className="px-3 py-1 rounded-full border border-outline-variant/30 text-on-surface-variant hover:bg-surface-elevated hover:text-primary transition-colors text-xs"
                >
                  {user.role === "admin" ? "Demote to user" : "Promote to admin"}
                </button>
                <button
                  onClick={() => deleteUser(user)}
                  className="px-3 py-1 rounded-full bg-red-600 text-white hover:bg-red-700 text-xs"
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
