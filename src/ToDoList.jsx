import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import './index.css';

function ToDoList({ token, onLogout }) {
    const navigate = useNavigate();
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTasks] = useState("");

    useEffect(() => {
        if (!token) return;

        const loadTasks = async () => {
            try {
                const res = await fetch('/auth/tasks', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                const data = await res.json();
                setTasks(data || []);
            } catch (err) {
                console.error('Failed to load tasks', err);
            }
        };

        loadTasks();
    }, [token]);

    function handleLogout() {
        onLogout();
        navigate("/login");
    }

    function handleInputChange(event) {
        setNewTasks(event.target.value);
    }

    async function addTask() {
        if (!newTask.trim()) return;

        try {
            const res = await fetch('/auth/tasks', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ text: newTask })
            });

            const data = await res.json();
            setTasks(data || []);
            setNewTasks('');
        } catch (err) {
            console.error('Failed to add task', err);
        }
    }

    async function deleteTask(id) {
        try {
            const res = await fetch(`/auth/tasks/${id}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            const data = await res.json();
            setTasks(data || []);
        } catch (err) {
            console.error('Failed to delete task', err);
        }
    }

    function moveTaskUp(index) {
        if (index <= 0) return;
        const updatedTasks = [...tasks];
        [updatedTasks[index - 1], updatedTasks[index]] = [updatedTasks[index], updatedTasks[index - 1]];
        setTasks(updatedTasks);
    }

    function moveTaskDown(index) {
        if (index >= tasks.length - 1) return;
        const updatedTasks = [...tasks];
        [updatedTasks[index + 1], updatedTasks[index]] = [updatedTasks[index], updatedTasks[index + 1]];
        setTasks(updatedTasks);
    }

    return (
        <div className='to-do-list'>
            <button onClick={handleLogout} className="logout-button">Logout</button>
            <h1>To-Do-List</h1>
            <div>
                <input
                    type="text"
                    placeholder='Your task'
                    value={newTask}
                    onChange={handleInputChange}
                />
                <button className='add-button' onClick={addTask}>Add</button>
            </div>
            <ol>
                {tasks.map((task, index) => (
                    <li key={task._id || index}>
                        <span className='text'>{task.text}</span>
                        <div className='move-buttons'>
                            <button className='up-button' onClick={() => moveTaskUp(index)}>up</button>
                            <button className='down-button' onClick={() => moveTaskDown(index)}>down</button>
                        </div>
                        <button className='delete-button' onClick={() => deleteTask(task._id)}>Delete</button>
                    </li>
                ))}
            </ol>
        </div>
    );
};

export default ToDoList;