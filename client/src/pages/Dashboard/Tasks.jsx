import React, { useState } from 'react';
import { Plus, Search, Filter, Clock, CheckCircle2, AlertCircle, MoreVertical } from 'lucide-react';

const Tasks = () => {
    const [tasks, setTasks] = useState([
        { id: 1, title: 'Design System Update', project: 'Mobile App', priority: 'High', status: 'In Progress', deadline: '2026-05-10' },
        { id: 2, title: 'API Integration', project: 'Web Dashboard', priority: 'Medium', status: 'To Do', deadline: '2026-05-15' },
        { id: 3, title: 'User Testing', project: 'E-commerce', priority: 'High', status: 'Completed', deadline: '2026-05-05' },
        { id: 4, title: 'Bug Fixes - UI', project: 'Mobile App', priority: 'Low', status: 'To Do', deadline: '2026-05-20' },
        { id: 5, title: 'Performance Optimization', project: 'Web Dashboard', priority: 'Medium', status: 'In Progress', deadline: '2026-05-12' },
    ]);

    const stats = [
        { label: 'To Do', count: tasks.filter(t => t.status === 'To Do').length, color: '#6366f1', icon: <AlertCircle size={20} /> },
        { label: 'In Progress', count: tasks.filter(t => t.status === 'In Progress').length, color: '#f59e0b', icon: <Clock size={20} /> },
        { label: 'Completed', count: tasks.filter(t => t.status === 'Completed').length, color: '#10b981', icon: <CheckCircle2 size={20} /> },
    ];

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'High': return '#ef4444';
            case 'Medium': return '#f59e0b';
            case 'Low': return '#10b981';
            default: return '#94a3b8';
        }
    };

    return (
        <div className="tasks-page" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: '700', color: 'white', marginBottom: '0.5rem' }}>Tasks Dashboard</h1>
                    <p style={{ color: '#94a3b8' }}>Manage and track your team's tasks and progress.</p>
                </div>
                <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.8rem 1.5rem', background: 'linear-gradient(to right, #6366f1, #ec4899)', color: 'white', borderRadius: '12px', fontWeight: '600' }}>
                    <Plus size={20} />
                    New Task
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
                {stats.map((stat) => (
                    <div key={stat.label} className="glass" style={{ padding: '1.5rem', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ padding: '1rem', background: `${stat.color}15`, color: stat.color, borderRadius: '12px' }}>
                            {stat.icon}
                        </div>
                        <div>
                            <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>{stat.label}</p>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'white' }}>{stat.count}</h3>
                        </div>
                    </div>
                ))}
            </div>

            <div className="glass" style={{ borderRadius: '16px', overflow: 'hidden' }}>
                <div style={{ padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <div style={{ position: 'relative' }}>
                            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                            <input 
                                type="text" 
                                placeholder="Search tasks..." 
                                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', padding: '0.6rem 1rem 0.6rem 2.5rem', color: 'white', width: '300px' }}
                            />
                        </div>
                        <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', color: '#94a3b8' }}>
                            <Filter size={18} />
                            Filter
                        </button>
                    </div>
                </div>

                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', color: '#64748b', fontSize: '0.875rem' }}>
                            <th style={{ padding: '1.2rem 1.5rem' }}>Task Name</th>
                            <th style={{ padding: '1.2rem 1.5rem' }}>Project</th>
                            <th style={{ padding: '1.2rem 1.5rem' }}>Priority</th>
                            <th style={{ padding: '1.2rem 1.5rem' }}>Status</th>
                            <th style={{ padding: '1.2rem 1.5rem' }}>Deadline</th>
                            <th style={{ padding: '1.2rem 1.5rem' }}></th>
                        </tr>
                    </thead>
                    <tbody>
                        {tasks.map((task) => (
                            <tr key={task.id} style={{ borderTop: '1px solid rgba(255,255,255,0.05)', color: 'white', transition: 'background 0.2s' }}>
                                <td style={{ padding: '1.2rem 1.5rem' }}>
                                    <div style={{ fontWeight: '500' }}>{task.title}</div>
                                </td>
                                <td style={{ padding: '1.2rem 1.5rem' }}>
                                    <span style={{ color: '#94a3b8', fontSize: '0.875rem' }}>{task.project}</span>
                                </td>
                                <td style={{ padding: '1.2rem 1.5rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: getPriorityColor(task.priority) }}></div>
                                        <span style={{ fontSize: '0.875rem' }}>{task.priority}</span>
                                    </div>
                                </td>
                                <td style={{ padding: '1.2rem 1.5rem' }}>
                                    <span style={{ 
                                        padding: '0.4rem 0.8rem', 
                                        borderRadius: '20px', 
                                        fontSize: '0.75rem', 
                                        fontWeight: '600',
                                        background: task.status === 'Completed' ? '#10b98120' : task.status === 'In Progress' ? '#f59e0b20' : '#6366f120',
                                        color: task.status === 'Completed' ? '#10b981' : task.status === 'In Progress' ? '#f59e0b' : '#6366f1',
                                    }}>
                                        {task.status}
                                    </span>
                                </td>
                                <td style={{ padding: '1.2rem 1.5rem' }}>
                                    <span style={{ color: '#94a3b8', fontSize: '0.875rem' }}>{task.deadline}</span>
                                </td>
                                <td style={{ padding: '1.2rem 1.5rem', textAlign: 'right' }}>
                                    <button style={{ color: '#64748b' }}><MoreVertical size={18} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Tasks;
