import React, { useEffect, useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { fetchNews, fetchEvents } from '../api/api';
import { useAuth } from '../context/AuthContext';
import NewsManagement from '../components/admin/NewsManagement';
import EventsManagement from '../components/admin/EventsManagement';
import GalleryManagement from '../components/admin/GalleryManagement';

const AdminDashboardPage: React.FC = () => {
    const [stats, setStats] = useState({ news: 0, events: 0, contacts: 0 });
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    useEffect(() => {
        // Fetch stats from backend
        Promise.all([fetchNews(), fetchEvents()])
            .then(([newsRes, eventsRes]) => {
                setStats({
                    news: newsRes.data.length,
                    events: eventsRes.data.length,
                    contacts: 0 // TODO: fetch contacts count
                });
            });
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white shadow-lg p-6">
                <h2 className="font-bold text-xl mb-6">Admin Panel</h2>
                <nav className="flex flex-col gap-4">
                    <button
                        className="px-4 py-2 text-left hover:bg-gray-100 rounded-lg transition-colors"
                        onClick={() => navigate('/admin/news')}
                    >
                        Manage News
                    </button>
                    <button
                        className="px-4 py-2 text-left hover:bg-gray-100 rounded-lg transition-colors"
                        onClick={() => navigate('/admin/events')}
                    >
                        Manage Events
                    </button>
                    <button
                        className="px-4 py-2 text-left hover:bg-gray-100 rounded-lg transition-colors"
                        onClick={() => navigate('/admin/gallery')}
                    >
                        Manage Gallery
                    </button>
                    <button
                        className="mt-auto px-4 py-2 text-left text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        onClick={logout}
                    >
                        Logout
                    </button>
                </nav>
            </aside>
            {/* Main Content */}
            <main className="flex-1 p-8">
                <Routes>
                    <Route path="/" element={
                        <>
                            <h1 className="text-3xl font-bold mb-8">Dashboard Overview</h1>
                            <div className="grid grid-cols-3 gap-8">
                                <div className="bg-white rounded-xl shadow p-6 text-center">
                                    <h2 className="text-lg font-semibold mb-2">Total News</h2>
                                    <p className="text-2xl font-bold">{stats.news}</p>
                                </div>
                                <div className="bg-white rounded-xl shadow p-6 text-center">
                                    <h2 className="text-lg font-semibold mb-2">Upcoming Events</h2>
                                    <p className="text-2xl font-bold">{stats.events}</p>
                                </div>
                                <div className="bg-white rounded-xl shadow p-6 text-center">
                                    <h2 className="text-lg font-semibold mb-2">Contact Submissions</h2>
                                    <p className="text-2xl font-bold">{stats.contacts}</p>
                                </div>
                            </div>
                        </>
                    } />
                    <Route path="/news" element={<NewsManagement />} />
                    <Route path="/events" element={<EventsManagement />} />
                    <Route path="/gallery" element={<GalleryManagement />} />
                </Routes>
            </main>
        </div>
    );
};

export default AdminDashboardPage;
