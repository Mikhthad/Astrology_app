import React, { useEffect, useState } from "react";
import API from "../api/axios";
import './Project.css'

function Projects(){
    const [projects, setProjects] = useState([])
    const [editingProject, setEditingProject] = useState(null)
    const [formData, setFormData] = useState({
        name:'',
        description:''
    })
    const [newProject, setNewProject] = useState({
        name:'',
        description:''
    })

    const fetchProjects = () =>{
        API.get('projects/')
            .then((res)=>setProjects(res.data))
            .catch(()=> alert('Error loading projects'))
    }

    useEffect(()=>{
        fetchProjects()
    }, [])

    const handleNewChange = (e)=>{
        setNewProject({
            ...newProject,
            [e.target.name]: e.target.value
        })
    }

    const handleAddProject = () =>{
        API.post('add_project/', newProject)
            .then(()=>{
                alert('Project added successfully')
                setNewProject({name:'', description:''})
                fetchProjects()
            })
            .catch(()=>alert('Failed to add project'))
    }

    const handleDelete = (id)=>{
        if (!window.confirm('Are you sure?'))return;

        API.delete(`projects/delete/${id}/`)
            .then(()=>{
                alert('Deleted Successfully')
                fetchProjects()
            })
            .catch(()=>alert('Delete failed'))
    }

    const handleEditClick = (project)=>{
        setEditingProject(project.id)
        setFormData({
            name:project.name,
            description:project.description
        })
    }

    const handleChange = (e)=>{
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleUpdate = (id)=>{
        API.put(`projects/${id}/`, formData)
            .then(()=>{
                alert('Updated successfully')
                setEditingProject(null)
                fetchProjects()
            })
            .catch(()=>alert('Update failed'))
    }

    return (
        <div className="page-wrapper">

            <h2>Projects</h2>

            {/* ADD BUTTON */}
            <button onClick={() => setEditingProject("modal")}>
                + New Project
            </button>

            <hr />

            {/* PROJECT LIST */}
            {projects.length === 0 ? (
                <p className="empty-state">No projects found</p>
            ) : (
                projects.map((p) => (
                    <div key={p.id} className="task-card">

                        {editingProject === p.id ? (
                            <div className="edit-form">
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Project Name"
                                />

                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="Description"
                                />

                                <div className="card-actions">
                                    <button className="btn-save" onClick={() => handleUpdate(p.id)}>Save</button>
                                    <button className="btn-cancel" onClick={() => setEditingProject(null)}>Cancel</button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <h4>{p.name}</h4>
                                <p className="project-desc">{p.description}</p>

                                <div className="card-actions">
                                    <button className="btn-edit" onClick={() => handleEditClick(p)}>Edit</button>
                                    <button className="btn-delete" onClick={() => handleDelete(p.id)}>Delete</button>
                                </div>
                            </>
                        )}
                    </div>
                ))
            )}

            {/* ===== MODAL ===== */}
            {editingProject === "modal" && (
                <div className="modal-overlay">
                    <div className="modal">
                        <h3>Add Project</h3>

                        <input
                            type="text"
                            name="name"
                            placeholder="Project Name"
                            value={newProject.name}
                            onChange={handleNewChange}
                        />

                        <textarea
                            name="description"
                            placeholder="Project Description"
                            value={newProject.description}
                            onChange={handleNewChange}
                        />

                        <div className="modal-actions">
                            <button onClick={handleAddProject}>Save</button>
                            <button className="btn-cancel" onClick={() => setEditingProject(null)}>Cancel</button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}

export default Projects;