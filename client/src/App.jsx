import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import DashboardLayout from './components/Layout/DashboardLayout';
import Login from './pages/Auth/Login';
import Signup from './pages/Auth/Signup';
import Overview from './pages/Dashboard/Overview';
import Tasks from './pages/Dashboard/Tasks';


const PrivateRoute = ({ children }) => {
    const { token } = useSelector((state) => state.auth);
    return token ? children : <Navigate to="/login" />;
};

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                
                <Route path="/" element={
                    <PrivateRoute>
                        <DashboardLayout>
                            <Overview />
                        </DashboardLayout>
                    </PrivateRoute>
                } />

                <Route path="/tasks" element={
                    <PrivateRoute>
                        <DashboardLayout>
                            <Tasks />
                        </DashboardLayout>
                    </PrivateRoute>
                } />

                {/* Add more routes here */}

                <Route path="/projects" element={
                    <PrivateRoute>
                        <DashboardLayout>
                            <div style={{ color: 'white' }}>Projects Page (Coming Soon)</div>
                        </DashboardLayout>
                    </PrivateRoute>
                } />
            </Routes>
        </Router>
    );
}

export default App;
