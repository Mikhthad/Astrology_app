import React, {useEffect, useState} from "react";
import API from "../api/axios";
import './Developer.css'

function DeveloperDashboard(){
    const [tasks, setTasks] = useState([])
    const [projects, setProjects] = useState([])
    
    const userId = localStorage.getItem('user_id')

    const fetchData = ()=>{
        API.get(`tasks/?user = ${userId}`)
            .then(res => setTasks(res.data))
            .catch(()=>alert('Error loading tasks'))

        API.get(`projects/?user=${userId}`)
            .then(res => setProjects(res.data))
            .catch(() => alert("Error loading projects"))
    }

    useEffect(()=>{
        fetchData()
    }, [])

    const markAsDone = (taskId) =>{
        API.put(`tasks/${taskId}/`, {status: 'done'})
            .then(()=>{
                alert('Task Completed')
                fetchData()
            })
            .catch(()=>alert('Failed to update task'))
    }

    return (
        <div className="page-wrapper">

            <h2>Developer Dashboard</h2>

            <h3>My Projects</h3>

            {projects.length === 0 ? (
                <p className="empty-state">No Projects assigned</p>
            ) : (
                projects.map((p) => (
                    <div key={p.id} className="task-card">
                        <div className="task-header">
                            <h4>{p.name}</h4>
                        </div>
                        <p className="project-desc">{p.description}</p>
                    </div>
                ))
            )}

            <hr />

            <h3>My Tasks</h3>

            {tasks.length === 0 ? (
                <p className="empty-state">No tasks assigned</p>
            ) : (
                tasks.map((t) => (
                    <div key={t.id} className="task-card">

                        <div className="task-header">
                            <h4>{t.title}</h4>

                            <span className={`status-badge status-${t.status}`}>
                                {t.status === "done" && "✅ Done"}
                                {t.status === "in_progress" && "🟡 In Progress"}
                                {t.status === "todo" && "🔴 To Do"}
                            </span>
                        </div>

                        <div className="task-meta">
                            <span>Due: {t.due_date}</span>
                        </div>

                        <div className="card-actions">
                            {t.status !== "done" ? (
                                <button
                                    className="btn-save"
                                    onClick={() => markAsDone(t.id)}
                                >
                                    Mark as Done
                                </button>
                            ) : (
                                <span className="done-text">✔ Completed</span>
                            )}
                        </div>

                    </div>
                ))
            )}
        </div>
    );
}

export default DeveloperDashboard;
