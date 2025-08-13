import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { fetchNews, createNews, updateNews, deleteNews } from '../../api/api';
import NewsForm from './NewsForm';

interface NewsItem {
    id: number;
    title: string;
    content: string;
    featured_image_url: string;
    category: string;
    publish_date: string;
    is_featured: boolean;
    author_id?: number;
}

const NewsManagement: React.FC = () => {
    const { user } = useAuth();
    const [news, setNews] = useState<NewsItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
    const [filter, setFilter] = useState({ category: '', dateRange: '' });

    useEffect(() => {
        loadNews();
    }, []);

    const loadNews = async () => {
        try {
            const response = await fetchNews();
            setNews(response.data as NewsItem[]);
        } catch (error) {
            console.error('Error loading news:', error);
        } finally {
            setLoading(false);
        }
    };
    const handleSubmit = async (formData: FormData) => {
        try {
            // Add required fields for backend
            if (!user) {
                throw new Error('User not authenticated');
            }

            formData.append('author_id', user.id);
            formData.append('publish_date', new Date().toISOString().split('T')[0]);

            if (selectedNews) {
                // Update existing news
                await updateNews(selectedNews.id, formData);
                // Refresh the news list
                const response = await fetchNews();
                setNews(response.data as NewsItem[]);
            } else {
                // Create new news
                await createNews(formData);
                // Refresh the news list
                const response = await fetchNews();
                setNews(response.data as NewsItem[]);
            }
            setIsModalOpen(false);
            setSelectedNews(null);
        } catch (error) {
            console.error('Error saving news:', error);
            // You might want to show an error message to the user here
        }
    };

    const handleEdit = (item: NewsItem) => {
        setSelectedNews(item);
        setIsModalOpen(true);
    };

    const handleDelete = async (id: number) => {
        if (window.confirm('Are you sure you want to delete this news item?')) {
            try {
                await deleteNews(id);
                setNews(news.filter(item => item.id !== id));
            } catch (error) {
                console.error('Error deleting news:', error);
                // You might want to show an error message to the user here
            }
        }
    };

    if (loading) {
        return <div className="flex justify-center items-center h-64">Loading...</div>;
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">News Management</h2>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                    Add News
                </button>
            </div>

            {/* Filters */}
            <div className="flex gap-4 bg-white p-4 rounded-lg shadow">
                <select
                    className="border rounded-lg px-3 py-2"
                    value={filter.category}
                    onChange={(e) => setFilter({ ...filter, category: e.target.value })}
                >
                    <option value="">All Categories</option>
                    <option value="academic">Academic</option>
                    <option value="events">Events</option>
                    <option value="announcements">Announcements</option>
                </select>
                <input
                    type="date"
                    className="border rounded-lg px-3 py-2"
                    value={filter.dateRange}
                    onChange={(e) => setFilter({ ...filter, dateRange: e.target.value })}
                />
            </div>

            {/* News Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {news.map((item) => (
                    <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                        <img
                            src={`${item.featured_image_url}?t=${new Date().getTime()}`}
                            alt={item.title}
                            className="w-full h-48 object-cover"
                        />

                        <div className="p-4">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-lg font-semibold">{item.title}</h3>
                                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                                    {item.category}
                                </span>
                            </div>
                            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.content}</p>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-500">
                                    {new Date(item.publish_date).toLocaleDateString()}
                                </span>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleEdit(item)}
                                        className="text-blue-600 hover:text-blue-800"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(item.id)}
                                        className="text-red-600 hover:text-red-800"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add/Edit Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold">
                                {selectedNews ? 'Edit News' : 'Add News'}
                            </h3>
                            <button
                                onClick={() => {
                                    setIsModalOpen(false);
                                    setSelectedNews(null);
                                }}
                                className="text-gray-500 hover:text-gray-700"
                            >
                                ×
                            </button>
                        </div>
                        <NewsForm
                            initialData={selectedNews || undefined}
                            onSubmit={handleSubmit}
                            onCancel={() => {
                                setIsModalOpen(false);
                                setSelectedNews(null);
                            }}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default NewsManagement;
