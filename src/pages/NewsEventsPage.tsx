import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { fetchNews, fetchEvents } from '../api/api';

interface NewsArticle {
    id: number;
    title: string;
    content: string;
    author_id: number;
    publish_date: string;
    featured_image_url: string;
    category: string;
    is_featured: boolean;
}

interface Event {
    id: number;
    title: string;
    description: string;
    event_date: string;
    event_time: string;
    location: string;
    featured_image_url: string;
}

const NewsEventsPage: React.FC = () => {
    const [news, setNews] = useState<NewsArticle[]>([]);
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<'news' | 'events'>('news');
    const [hoveredNews, setHoveredNews] = useState<number | null>(null);
    const [hoveredEvent, setHoveredEvent] = useState<number | null>(null);

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                const [newsResponse, eventsResponse] = await Promise.all([
                    fetchNews(),
                    fetchEvents({ upcoming: true })
                ]);

                // Type assertion for the response data
                const newsData = newsResponse.data as NewsArticle[];
                const eventsData = eventsResponse.data as Event[];

                setNews(newsData);
                setEvents(eventsData);
            } catch (err) {
                setError('Failed to load news and events. Please try again later.');
                console.error('Error loading data:', err);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const formatTime = (timeString: string) => {
        return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (loading) {
        return (
            <>
                <Header />
                <div className="min-h-screen flex items-center justify-center">
                    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
                </div>
                <Footer />
            </>
        );
    }

    if (error) {
        return (
            <>
                <Header />
                <div className="min-h-screen flex items-center justify-center">
                    <div className="text-center">
                        <h2 className="text-2xl font-bold text-red-600 mb-4">Error</h2>
                        <p className="text-gray-600">{error}</p>
                        <button
                            onClick={() => window.location.reload()}
                            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        >
                            Retry
                        </button>
                    </div>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Header />
            <main className="min-h-screen bg-gray-50">
                {/* Hero Section */}
                <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="text-4xl md:text-6xl font-bold mb-4">News & Events</h1>
                        <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
                            Stay updated with the latest happenings at Msasa Vocational Training College
                        </p>
                    </div>
                </section>

                {/* Tab Navigation */}
                <section className="bg-white shadow-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex space-x-8 border-b">
                            <button
                                onClick={() => setActiveTab('news')}
                                className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'news'
                                    ? 'border-blue-500 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                                    }`}
                            >
                                News Articles ({news.length})
                            </button>
                            <button
                                onClick={() => setActiveTab('events')}
                                className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'events'
                                    ? 'border-blue-500 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                                    }`}
                            >
                                Upcoming Events ({events.length})
                            </button>
                        </div>
                    </div>
                </section>

                {/* Content */}
                <section className="py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        {activeTab === 'news' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {news.map((article) => {
                                    const isHovered = hoveredNews === article.id;
                                    return (
                                        <article
                                            key={article.id}
                                            className={`group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden border border-gray-100 flex flex-col ${isHovered ? 'max-h-[700px]' : 'max-h-[420px]'}`}
                                            style={{ transitionProperty: 'box-shadow, transform, max-height', width: '100%' }}
                                            onMouseEnter={() => setHoveredNews(article.id)}
                                            onMouseLeave={() => setHoveredNews(null)}
                                        >
                                            {/* Featured Badge */}
                                            {article.is_featured && (
                                                <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                                                    ⭐ FEATURED
                                                </div>
                                            )}

                                            {/* Image Container */}
                                            <div className="relative h-48 overflow-hidden">
                                                <img
                                                    src={article.featured_image_url}
                                                    alt={article.title}
                                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                                />
                                                {/* Gradient Overlay */}
                                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>

                                                {/* Category Badge */}
                                                <div className="absolute bottom-4 left-4 bg-white bg-opacity-20 backdrop-blur-sm text-white text-sm px-3 py-1 rounded-full">
                                                    {article.category || 'General'}
                                                </div>
                                            </div>

                                            {/* Content */}
                                            <div className="p-6 relative flex-1 flex flex-col">
                                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300 line-clamp-2">
                                                    {article.title}
                                                </h3>

                                                {/* Short Description (Hide on Hover) */}
                                                {!isHovered && (
                                                    <p className="text-gray-600 text-sm mb-4 transition-opacity duration-300 line-clamp-3">
                                                        {article.content.substring(0, 150)}...
                                                    </p>
                                                )}

                                                {/* Full Description & CTA (Visible on Hover) */}
                                                {isHovered && (
                                                    <div className="transition-all duration-300">
                                                        <p className="text-gray-700 text-sm leading-relaxed mb-4">
                                                            {article.content}
                                                        </p>
                                                        <div className="flex gap-2">
                                                            <Link
                                                                to={`/news/${article.id}`}
                                                                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4 rounded-lg font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105 text-sm text-center"
                                                            >
                                                                Read More
                                                            </Link>
                                                        </div>
                                                    </div>
                                                )}

                                                <div className="flex items-center justify-between text-sm text-gray-500 mt-2">
                                                    <span>{formatDate(article.publish_date)}</span>
                                                </div>
                                            </div>

                                            {/* Decorative Elements */}
                                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                                        </article>
                                    );
                                })}
                            </div>
                        )}

                        {activeTab === 'events' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {events.map((event) => {
                                    const isHovered = hoveredEvent === event.id;
                                    return (
                                        <div
                                            key={event.id}
                                            className={`group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden border border-gray-100 flex flex-col ${isHovered ? 'max-h-[700px]' : 'max-h-[420px]'}`}
                                            style={{ transitionProperty: 'box-shadow, transform, max-height', width: '100%' }}
                                            onMouseEnter={() => setHoveredEvent(event.id)}
                                            onMouseLeave={() => setHoveredEvent(null)}
                                        >
                                            {/* Image Container */}
                                            <div className="relative h-48 overflow-hidden">
                                                <img
                                                    src={event.featured_image_url}
                                                    alt={event.title}
                                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                                />
                                                {/* Gradient Overlay */}
                                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                                            </div>

                                            {/* Content */}
                                            <div className="p-6 relative flex-1 flex flex-col">
                                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors duration-300 line-clamp-2">
                                                    {event.title}
                                                </h3>

                                                {/* Short Description (Hide on Hover) */}
                                                {!isHovered && (
                                                    <p className="text-gray-600 text-sm mb-4 transition-opacity duration-300 line-clamp-3">
                                                        {event.description.substring(0, 120)}...
                                                    </p>
                                                )}

                                                {/* Full Description & CTA (Visible on Hover) */}
                                                {isHovered && (
                                                    <div className="transition-all duration-300">
                                                        <p className="text-gray-700 text-sm leading-relaxed mb-4">
                                                            {event.description}
                                                        </p>
                                                        <div className="flex gap-2">
                                                            <a
                                                                href="#"
                                                                className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105 text-sm text-center"
                                                            >
                                                                Add to Calendar
                                                            </a>
                                                        </div>
                                                    </div>
                                                )}

                                                <div className="space-y-2 text-sm text-gray-500 mt-2">
                                                    <div className="flex items-center">
                                                        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                                            <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                                                        </svg>
                                                        {formatDate(event.event_date)}
                                                    </div>
                                                    <div className="flex items-center">
                                                        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                                        </svg>
                                                        {formatTime(event.event_time)}
                                                    </div>
                                                    <div className="flex items-center">
                                                        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                                        </svg>
                                                        {event.location}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Decorative Elements */}
                                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}

                        {activeTab === 'news' && news.length === 0 && (
                            <div className="text-center py-12">
                                <div className="text-gray-400 text-6xl mb-4">📰</div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">No News Articles</h3>
                                <p className="text-gray-600">Check back later for the latest updates.</p>
                            </div>
                        )}

                        {activeTab === 'events' && events.length === 0 && (
                            <div className="text-center py-12">
                                <div className="text-gray-400 text-6xl mb-4">📅</div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">No Upcoming Events</h3>
                                <p className="text-gray-600">Stay tuned for upcoming events and activities.</p>
                            </div>
                        )}
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
};

export default NewsEventsPage;
