 import React, { useEffect, useState } from "react";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "./userService";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({ username: "", password: "", role: "USER" });
  const [editingId, setEditingId] = useState(null);

  // Simulate stored role (ADMIN or USER)
  const role = localStorage.getItem("role") || "ADMIN";

  const fetchUsers = async () => {
    try {
      const res = await getUsers();
      setUsers(res.data);
    } catch (err) {
      alert("Failed to load users");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateUser(editingId, formData);
      } else {
        await createUser(formData);
      }
      setFormData({ username: "", password: "", role: "USER" });
      setEditingId(null);
      fetchUsers();
    } catch (err) {
      alert("Failed to save user");
    }
  };

  const handleEdit = (user) => {
    setEditingId(user.id);
    setFormData({ username: user.username, password: "", role: user.role });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this user?")) {
      await deleteUser(id);
      fetchUsers();
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-blue-700">User Management</h1>

      {/* ✅ Admin Form */}
      {role === "ADMIN" && (
        <form onSubmit={handleSubmit} className="mb-6 space-y-4 border p-4 rounded shadow bg-white">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              className="border px-4 py-2 rounded w-full"
              type="text"
              placeholder="Username"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              required
            />
            <input
              className="border px-4 py-2 rounded w-full"
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required={!editingId}
            />
            <select
              className="border px-4 py-2 rounded w-full"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            >
              <option value="USER">USER</option>
              <option value="ADMIN">ADMIN</option>
            </select>
          </div>
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
          >
            {editingId ? "Update User" : "Create User"}
          </button>
        </form>
      )}

      {/* ✅ User Table */}
      <table className="w-full border-collapse border border-gray-300">
        <thead className="bg-gray-100 text-left">
          <tr>
            <th className="p-3 border">ID</th>
            <th className="p-3 border">Username</th>
            <th className="p-3 border">Role</th>
            {role === "ADMIN" && <th className="p-3 border">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-gray-50">
              <td className="p-3 border">{user.id}</td>
              <td className="p-3 border">{user.username}</td>
              <td className="p-3 border">{user.role}</td>
              {role === "ADMIN" && (
                <td className="p-3 border">
                  <button
                    onClick={() => handleEdit(user)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(user.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Users;
