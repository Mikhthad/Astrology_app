import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";
import './Users.css'

function Users() {
    const [users, setUsers] = useState([]);

    const [newUser, setNewUser] = useState({
        username: "",
        password: "",
        role: ""
    });

    const [selectedUser, setSelectedUser] = useState(null);
    const [userTasks, setUserTasks] = useState([]);
    const [userProjects, setUserProjects] = useState([]);

    // ✅ FETCH USERS
    const fetchUsers = () => {
        API.get("users/")
            .then((res) => setUsers(res.data))
            .catch((error) => {
                console.log(error.response?.data);
                alert("Only admin can view users");
            });
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // ✅ HANDLE INPUT
    const handleChange = (e) => {
        setNewUser({
            ...newUser,
            [e.target.name]: e.target.value
        });
    };

    // ✅ ADD USER
    const handleAddUser = () => {
        if (!newUser.username || !newUser.password || !newUser.role) {
            alert("All fields required");
            return;
        }

        API.post("create_user/", newUser)
            .then(() => {
                alert("User created successfully");
                setNewUser({
                    username: "",
                    password: "",
                    role: ""
                });
                fetchUsers();
            })
            .catch((error) => {
                console.log(error.response?.data);

                if (error.response?.status === 403) {
                    alert("Only admin can create users");
                } else {
                    alert("Failed to create user");
                }
            });
    };

    // ✅ CLICK USER → LOAD TASKS & PROJECTS
    const handleUserClick = (user) => {
        if (user.role !== "developer") {
            alert("Only developer data allowed");
            return;
        }

        setSelectedUser(user);

        // 🔥 FETCH TASKS
        API.get(`tasks/?user=${user.id}`)
            .then((res) => setUserTasks(res.data))
            .catch(() => alert("Error loading tasks"));

        // 🔥 FETCH PROJECTS
        API.get(`projects/?user=${user.id}`)
            .then((res) => setUserProjects(res.data))
            .catch(() => alert("Error loading projects"));
    };

    return (
        <div className="page-wrapper">
            <h2>Users Panel</h2>

            <div className="nav-buttons">
                <Link to="/tasks">
                    <button>Add Task</button>
                </Link>

                <Link to="/projects" style={{ marginLeft: "10px" }}>
                    <button>Add Project</button>
                </Link>
            </div>

            <h3>Add Developer / Admin</h3>

            <input
                type="text"
                name="username"
                placeholder="Username"
                value={newUser.username}
                onChange={handleChange}
            />
            <br />

            <input
                type="password"
                name="password"
                placeholder="Password"
                value={newUser.password}
                onChange={handleChange}
            />
            <br />

            <select name="role" value={newUser.role} onChange={handleChange}>
                <option value="">Select Role</option>
                <option value="admin">Admin</option>
                <option value="developer">Developer</option>
            </select>
            <br />

            <button onClick={handleAddUser}>Add User</button>

            <hr />

            <h3>Developer List</h3>

            {users.length === 0 ? (
                <p>No users found</p>
            ) : (
                users.map((u) => (
                    <div key={u.id} className="user-card">
 
                        <div className="user-avatar">
                            {u.username.charAt(0).toUpperCase()}
                        </div>
 
                        <div className="user-info">
                            <h4 className="user-name" onClick={() => handleUserClick(u)}>
                                {u.username}
                            </h4>
                            <span className={`role-badge role-${u.role}`}>{u.role}</span>
 
                            {selectedUser && selectedUser.id === u.id && (
                                <div className="user-work-panel">
                                    <div className="work-section">
                                        <h5>Projects</h5>
                                        {userProjects.length === 0 ? (
                                            <p>No projects</p>
                                        ) : (
                                            userProjects.map((p) => (
                                                <p key={p.id} className="work-item">• {p.name}</p>
                                            ))
                                        )}
                                    </div>
 
                                    <div className="work-section">
                                        <h5>Tasks</h5>
                                        {userTasks.length === 0 ? (
                                            <p>No tasks</p>
                                        ) : (
                                            userTasks.map((t) => (
                                                <p key={t.id} className={`work-item status-${t.status}`}>
                                                    • {t.title} —&nbsp;
                                                    {t.status === "done" && "✅ Completed"}
                                                    {t.status === "in_progress" && "🟡 In Progress"}
                                                    {t.status === "todo" && "🔴 To Do"}
                                                </p>
                                            ))
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                ))
            )}
        </div>
    );
}

export default Users;