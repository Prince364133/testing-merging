import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Briefcase, CheckSquare, Users, Settings, LogOut } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { logout } from '../../features/authSlice';

const Sidebar = () => {
    const dispatch = useDispatch();

    const menuItems = [
        { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
        { name: 'Projects', icon: <Briefcase size={20} />, path: '/projects' },
        { name: 'Tasks', icon: <CheckSquare size={20} />, path: '/tasks' },
        { name: 'Team', icon: <Users size={20} />, path: '/team' },
        { name: 'Settings', icon: <Settings size={20} />, path: '/settings' },
    ];

    return (
        <aside className="sidebar glass" style={{ width: '260px', height: '100vh', padding: '2rem 1rem', position: 'sticky', top: 0 }}>
            <div className="logo" style={{ marginBottom: '3rem', paddingLeft: '1rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '700', background: 'linear-gradient(to right, #6366f1, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    ProManage
                </h2>
            </div>
            
            <nav>
                <ul style={{ listStyle: 'none' }}>
                    {menuItems.map((item) => (
                        <li key={item.name} style={{ marginBottom: '0.5rem' }}>
                            <NavLink 
                                to={item.path}
                                style={({ isActive }) => ({
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    padding: '0.8rem 1rem',
                                    textDecoration: 'none',
                                    color: isActive ? 'white' : '#94a3b8',
                                    background: isActive ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                                    borderRadius: '12px',
                                    transition: 'all 0.3s ease',
                                    border: isActive ? '1px solid rgba(99, 102, 241, 0.2)' : '1px solid transparent'
                                })}
                            >
                                {item.icon}
                                <span style={{ fontWeight: '500' }}>{item.name}</span>
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>

            <div style={{ marginTop: 'auto', paddingTop: '2rem' }}>
                <button 
                    onClick={() => dispatch(logout())}
                    style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '1rem', 
                        width: '100%', 
                        padding: '0.8rem 1rem', 
                        background: 'transparent', 
                        color: '#94a3b8',
                        textAlign: 'left'
                    }}
                >
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
