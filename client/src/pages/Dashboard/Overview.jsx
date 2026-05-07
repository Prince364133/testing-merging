import React from 'react';
import { useGetProjectsQuery } from '../../services/api';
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
                    <button className="btn-primary">New Project</button>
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
        </div>
    );
};

export default Overview;
