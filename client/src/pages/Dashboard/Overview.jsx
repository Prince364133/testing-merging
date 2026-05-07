import React, { useState } from 'react';
import { useGetProjectsQuery, useCreateProjectMutation } from '../../services/api';
import { LayoutDashboard, Briefcase, CheckSquare, Clock } from 'lucide-react';

const StatCard = ({ title, value, icon, color }) => (
    <div className="glass" style={{ padding: '1.5rem', borderRadius: '20px', flex: 1, minWidth: '200px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <div style={{ padding: '0.8rem', background: `${color}20`, borderRadius: '12px', color: color }}>
                {icon}
            </div>
        </div>
        <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{title}</h3>
        <p style={{ fontSize: '1.8rem', fontWeight: '700' }}>{value}</p>
    </div>
);

const Overview = () => {
    const { data: projects, isLoading } = useGetProjectsQuery();
    const [createProject] = useCreateProjectMutation();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({ title: '', description: '', deadline: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createProject(formData).unwrap();
            setIsModalOpen(false);
            setFormData({ title: '', description: '', deadline: '' });
        } catch (err) {
            alert('Failed to create project: ' + err.data?.message);
        }
    };

    if (isLoading) return <div style={{ color: 'white' }}>Loading dashboard...</div>;

    const stats = [
        { title: 'Total Projects', value: projects?.length || 0, icon: <Briefcase size={24} />, color: '#6366f1' },
        { title: 'Active Tasks', value: 12, icon: <CheckSquare size={24} />, color: '#ec4899' },
        { title: 'Pending Deadlines', value: 3, icon: <Clock size={24} />, color: '#f59e0b' },
        { title: 'Team Members', value: 8, icon: <LayoutDashboard size={24} />, color: '#10b981' },
    ];

    return (
        <div className="animate-in">
            <header style={{ marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '700' }}>Dashboard Overview</h1>
                <p style={{ color: 'var(--text-muted)' }}>Welcome back! Here's what's happening with your projects today.</p>
            </header>

            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
                {stats.map((stat, i) => <StatCard key={i} {...stat} />)}
            </div>

            <section>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2 style={{ fontSize: '1.5rem' }}>Recent Projects</h2>
                    <button className="btn-primary" onClick={() => setIsModalOpen(true)}>New Project</button>
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                    {projects?.map((project) => (
                        <div key={project._id} className="glass" style={{ padding: '1.5rem', borderRadius: '20px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '20px', fontSize: '0.8rem', color: 'var(--primary)' }}>
                                    {project.status}
                                </span>
                            </div>
                            <h3 style={{ marginBottom: '0.5rem' }}>{project.title}</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem', height: '3rem', overflow: 'hidden' }}>
                                {project.description}
                            </p>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <div style={{ width: '24px', height: '24px', background: '#ccc', borderRadius: '50%' }}></div>
                                    <span style={{ fontSize: '0.8rem' }}>{project.owner?.name}</span>
                                </div>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>12 Tasks</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {isModalOpen && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.8)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
                    <div className="glass" style={{ width: '450px', padding: '2rem', borderRadius: '24px' }}>
                        <h2 style={{ marginBottom: '1.5rem' }}>Create New Project</h2>
                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Project Title</label>
                                <input 
                                    type="text" 
                                    required
                                    value={formData.title}
                                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                                    placeholder="Enter project name"
                                />
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Description</label>
                                <textarea 
                                    required
                                    value={formData.description}
                                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                                    placeholder="Briefly describe the project"
                                    style={{ height: '100px' }}
                                />
                            </div>
                            <div style={{ marginBottom: '2rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Deadline</label>
                                <input 
                                    type="date" 
                                    required
                                    value={formData.deadline}
                                    onChange={(e) => setFormData({...formData, deadline: e.target.value})}
                                />
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button type="button" onClick={() => setIsModalOpen(false)} style={{ flex: 1, background: 'rgba(255,255,255,0.05)', color: 'white' }}>Cancel</button>
                                <button type="submit" className="btn-primary" style={{ flex: 1 }}>Create Project</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Overview;
