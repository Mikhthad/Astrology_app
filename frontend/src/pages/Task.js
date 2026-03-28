import React, { useState, useEffect } from "react";
import API from "../api/axios";
import "./Task.css";

function Task() {
    const [tasks, setTasks] = useState([]);
    const [projects, setProjects] = useState([]);
    const [users, setUsers] = useState([]);

    const [newTask, setNewTask] = useState({
        title: "",
        description: "",  
        due_date: "",
        status: "",
        project: "",
        assigned_to: ""
    });

    const [editingTask, setEditingTask] = useState(null);

    const [formData, setFormData] = useState({
        title: "",
        status: "",
        project: "",
        assigned_to: ""
    });

    const [filters, setFilters] = useState({
        project: "",
        status: "",
        user: ""
    });

    // ================= FETCH =================
    const fetchTask = () => {
        let query = "";

        if (filters.project) query += `project=${filters.project}&`;
        if (filters.status) query += `status=${filters.status}&`;
        if (filters.user) query += `user=${filters.user}&`;

        API.get(`tasks/?${query}`)
            .then((res) => setTasks(res.data))
            .catch(() => alert("Error loading tasks"));
    };

    const fetchProjects = () => {
        API.get("projects/")
            .then((res) => setProjects(res.data))
            .catch(() => alert("Error loading projects"));
    };

    const fetchUsers = () => {
        API.get("users/")
            .then((res) => setUsers(res.data))
            .catch(() => alert("Error loading users"));
    };

    useEffect(() => {
        fetchTask();
        fetchProjects();
        fetchUsers();
    }, [filters]);

    const handleNewChange = (e) => {
        let value = e.target.value;

        if (e.target.name === "project" || e.target.name === "assigned_to") {
            value = Number(value);
        }

        setNewTask({
            ...newTask,
            [e.target.name]: value
        });
    };

    const handleAddTask = () => {
        API.post("tasks/create/", newTask)
            .then(() => {
                alert("Task Added");
                setNewTask({
                    title: "",
                    status: "",
                    project: "",
                    assigned_to: ""
                });
                fetchTask();
            })
            .catch((error) => {
                console.log(error.response?.data);   // 👈 IMPORTANT
                alert("Failed to add task");
            })
    };

    const handleDelete = (id) => {
        if (!window.confirm("Delete this task?")) return;

        API.delete(`tasks/delete/${id}/`)
            .then(() => {
                alert("Deleted");
                fetchTask();
            })
            .catch(() => alert("Delete failed"));
    };

    const handleEditClick = (task) => {
        setEditingTask(task.id);
        setFormData(task);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdate = (id) => {
        API.put(`tasks/${id}/`, formData)
            .then(() => {
                alert("Updated");
                setEditingTask(null);
                fetchTask();
            })
            .catch(() => alert("Update failed"));
    };

    const handleFilterChange = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value
        });
    };

    // ================= UI =================
    return (
        <div className="page-wrapper">
            <h2>Tasks</h2>

            {/* ===== FILTER ===== */}
            <h3>Filter</h3>
            <div className="input-row">
                <select name="project" onChange={handleFilterChange}>
                    <option value="">All Projects</option>
                    {projects.map((p) => (
                        <option key={p.id} value={p.id}>
                            {p.name}
                        </option>
                    ))}
                </select>

                <input
                    name="status"
                    placeholder="Status"
                    onChange={handleFilterChange}
                />

                <select name="user" onChange={handleFilterChange}>
                    <option value="">All Developers</option>
                    {users.map((u) => (
                        <option key={u.id} value={u.id}>
                            {u.username}
                        </option>
                    ))}
                </select>
            </div>

            <hr />

            <h3>Add Task</h3>
            <div className="input-row">
                <input
                    name="title"
                    placeholder="Title"
                    value={newTask.title}
                    onChange={handleNewChange}
                />

                <input
                    name="status"
                    placeholder="Status"
                    value={newTask.status}
                    onChange={handleNewChange}
                />

                <input
                    name="description"
                    placeholder="Description"
                    value={newTask.description}
                    onChange={handleNewChange}
                />

                <input
                    type="date"
                    name="due_date"
                    value={newTask.due_date}
                    onChange={handleNewChange}
                />

                <select
                    name="project"
                    value={newTask.project}
                    onChange={handleNewChange}
                >
                    <option value="">Select Project</option>
                    {projects.map((p) => (
                        <option key={p.id} value={p.id}>
                            {p.name}
                        </option>
                    ))}
                </select>

                <select
                    name="assigned_to"
                    value={newTask.assigned_to}
                    onChange={handleNewChange}
                >
                    <option value="">Select Developer</option>
                    {users.map((u) => (
                        <option key={u.id} value={u.id}>
                            {u.username}
                        </option>
                    ))}
                </select>
            </div>

            <br />
            <button onClick={handleAddTask}>Add Task</button>

            <hr />

            {tasks.length === 0 ? (
                <p className="empty-state">No tasks found</p>
            ) : (
                tasks.map((t) => (
                    <div key={t.id} className="task-card">
                        {editingTask === t.id ? (
                            <div className="edit-form">
                                <div className="input-row">
                                    <input
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                    />

                                    <input
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                    />
                                    <input
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                    />

                                    <input
                                        type="date"
                                        name="due_date"
                                        value={formData.due_date}
                                        onChange={handleChange}
                                    />
                                    <select
                                        name="project"
                                        value={formData.project}
                                        onChange={handleChange}
                                    >
                                        {projects.map((p) => (
                                            <option key={p.id} value={p.id}>
                                                {p.name}
                                            </option>
                                        ))}
                                    </select>

                                    <select
                                        name="assigned_to"
                                        value={formData.assigned_to}
                                        onChange={handleChange}
                                    >
                                        {users.map((u) => (
                                            <option key={u.id} value={u.id}>
                                                {u.username}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="card-actions">
                                    <button
                                        className="btn-save"
                                        onClick={() => handleUpdate(t.id)}
                                    >
                                        Save
                                    </button>
                                    <button
                                        className="btn-cancel"
                                        onClick={() => setEditingTask(null)}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="task-header">
                                    <h4>{t.title}</h4>

                                    <span
                                        className={`status-badge status-${t.status}`}
                                    >
                                        {t.status}
                                    </span>
                                </div>

                                <div className="task-meta">
                                    <span>
                                        Project:{" "}
                                        {t.project_name || t.project}
                                    </span>
                                    <span>
                                        Developer:{" "}
                                        {t.developer_name ||
                                            t.assigned_to}
                                    </span>
                                </div>

                                <div className="card-actions">
                                    <button
                                        className="btn-edit"
                                        onClick={() => handleEditClick(t)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="btn-delete"
                                        onClick={() =>
                                            handleDelete(t.id)
                                        }
                                    >
                                        Delete
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                ))
            )}
        </div>
    );
}

export default Task;