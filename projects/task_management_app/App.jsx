import React, { useState, useEffect } from 'react';

const TaskManagementApp = () => {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem('tasks');
        return saved ? JSON.parse(saved) : [
            { id: 1, title: 'Fix Network Latency', status: 'To Do', priority: 'High', category: 'Network' },
            { id: 2, title: 'Update React Components', status: 'In Progress', priority: 'Medium', category: 'Dev' },
            { id: 3, title: 'Submit Project Report', status: 'Done', priority: 'Low', category: 'Admin' }
        ];
    });

    const [newTask, setNewTask] = useState({ title: '', priority: 'Medium', category: 'Dev' });

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (e) => {
        e.preventDefault();
        if (!newTask.title.trim()) return;
        const task = { id: Date.now(), ...newTask, status: 'To Do' };
        setTasks([...tasks, task]);
        setNewTask({ title: '', priority: 'Medium', category: 'Dev' });
    };

    const onDragStart = (e, id) => {
        e.dataTransfer.setData("id", id);
    };

    const onDragOver = (e) => {
        e.preventDefault();
    };

    const onDrop = (e, status) => {
        const id = e.dataTransfer.getData("id");
        setTasks(tasks.map(t => t.id.toString() === id ? { ...t, status } : t));
    };

    const PriorityBadge = ({ level }) => {
        const colors = { High: '#ef4444', Medium: '#f59e0b', Low: '#10b981' };
        return <span style={{ fontSize: '0.7rem', padding: '2px 6px', borderRadius: '10px', background: colors[level], color: 'white', marginRight: '5px' }}>{level}</span>;
    };

    const StatusColumn = ({ status }) => (
        <div 
            onDragOver={onDragOver} 
            onDrop={(e) => onDrop(e, status)}
            style={{ flex: 1, background: '#f8fafc', padding: '15px', borderRadius: '12px', minHeight: '400px', border: '2px dashed #e2e8f0' }}
        >
            <h3 style={{ color: '#1e293b', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px' }}>{status}</h3>
            {tasks.filter(t => t.status === status).map(t => (
                <div 
                    key={t.id} 
                    draggable 
                    onDragStart={(e) => onDragStart(e, t.id)}
                    style={{ background: '#fff', padding: '15px', margin: '12px 0', borderRadius: '8px', cursor: 'grab', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', border: '1px solid #e2e8f0' }}
                >
                    <div style={{ marginBottom: '8px' }}>
                        <PriorityBadge level={t.priority} />
                        <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 'bold' }}>[{t.category}]</span>
                    </div>
                    <p style={{ margin: 0, fontWeight: '500', color: '#1e293b' }}>{t.title}</p>
                </div>
            ))}
        </div>
    );

    return (
        <div style={{ padding: '30px', fontFamily: 'Inter, sans-serif', maxWidth: '1200px', margin: 'auto' }}>
            <h1 style={{ color: '#0f172a', marginBottom: '30px' }}>Task Management <span style={{ fontSize: '1rem', fontWeight: 'normal', color: '#64748b' }}>(Drag & Drop enabled)</span></h1>
            
            <form onSubmit={addTask} style={{ marginBottom: '30px', display: 'flex', gap: '10px', background: '#f1f5f9', padding: '20px', borderRadius: '12px' }}>
                <input 
                    type="text" 
                    value={newTask.title} 
                    onChange={(e) => setNewTask({...newTask, title: e.target.value})} 
                    placeholder="What needs to be done?"
                    style={{ padding: '10px', flex: 1, borderRadius: '6px', border: '1px solid #cbd5e1' }}
                />
                <select 
                    value={newTask.priority} 
                    onChange={(e) => setNewTask({...newTask, priority: e.target.value})}
                    style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                </select>
                <button type="submit" style={{ padding: '10px 20px', background: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Add</button>
            </form>

            <div style={{ display: 'flex', gap: '20px' }}>
                <StatusColumn status="To Do" />
                <StatusColumn status="In Progress" />
                <StatusColumn status="Done" />
            </div>
        </div>
    );
};

export default TaskManagementApp;
