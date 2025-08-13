import React, { useState, useEffect } from 'react';
import { fetchEvents, createEvent, updateEvent, deleteEvent } from '../../api/api';
import type { Event } from '../../types';
import EventForm from './EventForm';

const EventsManagement: React.FC = (): JSX.Element => {
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

    useEffect(() => {
        loadEvents();
    }, []);

    const [error, setError] = useState<string | null>(null);

    const loadEvents = async () => {
        try {
            setError(null);
            setLoading(true);
            const response = await fetchEvents();
            setEvents(response.data as Event[]);
        } catch (error) {
            console.error('Error loading events:', error);
            setError('Failed to load events. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            setError(null);

            // Debug: Log the incoming FormData
            console.log('Submitting event with data:', Array.from(formData.entries()));

            // Validate required fields and their formats
            const requiredFields = ['title', 'description', 'event_date', 'event_time'];
            const fieldValidation: { [key: string]: (value: string) => boolean } = {
                event_date: (value) => /^\d{4}-\d{2}-\d{2}$/.test(value),
                event_time: (value) => /^\d{2}:\d{2}$/.test(value),
            };

            for (const field of requiredFields) {
                const value = formData.get(field);
                if (!value) {
                    throw new Error(`${field.replace('_', ' ')} is required`);
                }

                // Validate format if there's a validation rule
                if (fieldValidation[field] && !fieldValidation[field](value as string)) {
                    throw new Error(`Invalid format for ${field.replace('_', ' ')}`);
                }
            }

            if (selectedEvent) {
                // Update existing event
                await updateEvent(selectedEvent.id, formData);
                console.log('Event updated successfully');
            } else {
                // Create new event
                await createEvent(formData);
                console.log('Event created successfully');
            }

            // Refresh the events list
            const response = await fetchEvents();
            setEvents(response.data as Event[]);
            setIsModalOpen(false);
            setSelectedEvent(null);
        } catch (error) {
            console.error('Error saving event:', error);

            // Handle all types of errors
            let errorMessage = 'Failed to save event. Please try again.';

            if (error instanceof Error) {
                const err = error as { response?: { data?: { message?: string } } };
                errorMessage = err.response?.data?.message || error.message;
            }

            setError(errorMessage);
        }
    };

    const handleEdit = (event: Event) => {
        setSelectedEvent(event);
        setIsModalOpen(true);
    };

    const handleDelete = async (id: number) => {
        if (window.confirm('Are you sure you want to delete this event?')) {
            try {
                await deleteEvent(id);
                setEvents(events.filter(event => event.id !== id));
            } catch (error) {
                console.error('Error deleting event:', error);
            }
        }
    };

    if (loading) {
        return <div className="flex justify-center items-center h-64">Loading...</div>;
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center h-64">
                <p className="text-red-600 mb-4">{error}</p>
                <button
                    onClick={loadEvents}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                    Retry
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Events Management</h2>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                    Add Event
                </button>
            </div>

            {/* Events List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((event) => (
                    <div key={event.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                        <img
                            src={event.featured_image_url}
                            alt={event.title}
                            className="w-full h-48 object-cover"
                        />
                        <div className="p-4">
                            <h3 className="text-lg font-semibold mb-2">{event.title}</h3>
                            <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                                {event.description}
                            </p>
                            <div className="space-y-2 mb-4">
                                <div className="flex items-center text-sm text-gray-500">
                                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    {new Date(event.event_date).toLocaleDateString()}
                                </div>
                                <div className="flex items-center text-sm text-gray-500">
                                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    {event.event_time}
                                </div>
                                <div className="flex items-center text-sm text-gray-500">
                                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    {event.location}
                                </div>
                            </div>
                            <div className="flex justify-end gap-2">
                                <button
                                    onClick={() => handleEdit(event)}
                                    className="text-blue-600 hover:text-blue-800"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(event.id)}
                                    className="text-red-600 hover:text-red-800"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add/Edit Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-lg p-6 w-full max-w-2xl">
                        <h3 className="text-xl font-bold mb-4">
                            {selectedEvent ? 'Edit Event' : 'Add Event'}
                        </h3>
                        <EventForm
                            initialData={selectedEvent || undefined}
                            onSubmit={handleSubmit}
                            onCancel={() => {
                                setIsModalOpen(false);
                                setSelectedEvent(null);
                            }}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default EventsManagement;
