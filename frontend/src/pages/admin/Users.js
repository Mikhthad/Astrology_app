import { useEffect, useState } from "react";
import API from "../../api/api";
import './Users.css'

const Users = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  const [editUser, setEditUser] = useState(null);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    user_type: "",
  });

  const fetchUsers = async () => {
    try {
      const res = await API.get("admin/users/");
      setUsers(res.data);
    } catch (err) {
      setError("Failed to load users");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await API.delete(`admin/user/delete/${id}/`);
      fetchUsers();
    } catch (err) {
      alert("Delete failed");
    }
  };

  const handleEdit = (user) => {
    setEditUser(user.id);
    setFormData({
      username: user.username,
      email: user.email,
      phone: user.phone,
      user_type: user.user_type,
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async () => {
    if (!formData.username || !formData.email) {
      alert("Username and Email required");
      return;
    }

    try {
      await API.put(`admin/user/update/${editUser}/`, formData);
      setEditUser(null);
      fetchUsers();
    } catch (err) {
      alert("Update failed");
    }
  };

  return (
    <div className="users-container">
      <h2 className="users-title">👥 Users</h2>

      {error && <p className="users-error">{error}</p>}

      <table className="users-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>Phone</th>
            <th>User Type</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>
                {editUser === user.id ? (
                  <input name="username" value={formData.username} onChange={handleChange}/>
                ) : (
                  user.username
                )}
              </td>
              <td>
                {editUser === user.id ? (
                  <input name="email" value={formData.email} onChange={handleChange}/>
                ) : (
                  user.email
                )}
              </td>
              <td>
                {editUser === user.id ? (
                  <input name="phone" value={formData.phone} onChange={handleChange}/>
                ) : (
                  user.phone
                )}
              </td>
              <td>
                {editUser === user.id ? (
                  <select name="user_type" value={formData.user_type} onChange={handleChange}>
                    <option value="USER">USER</option>
                    <option value="ADMIN">ADMIN</option>
                    <option value="ASTROLOGER">ASTROLOGER</option>
                  </select>
                ) : (
                  user.user_type
                )}
              </td>
              <td>
                {editUser === user.id ? (
                  <>
                    <button className="btn btn-save" onClick={handleUpdate}>Save</button>
                    <button className="btn btn-cancel" onClick={() => setEditUser(null)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button className="btn btn-edit" onClick={() => handleEdit(user)}>Edit</button>
                    <button className="btn btn-delete" onClick={() => handleDelete(user.id)}>
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Users;