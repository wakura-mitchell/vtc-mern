import React, { useState } from 'react';

interface EventFormProps {
    initialData?: {
        id?: number;
        title: string;
        description: string;
        event_date: string;
        event_time: string;
        location: string;
        featured_image_url?: string;
    };
    onSubmit: (formData: FormData) => Promise<void>;
    onCancel: () => void;
}

const EventForm: React.FC<EventFormProps> = ({ initialData, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState(() => ({
        title: initialData?.title || '',
        description: initialData?.description || '',
        event_date: initialData?.event_date || '',
        event_time: initialData?.event_time || '',
        location: initialData?.location || '',
        featured_image_url: initialData?.featured_image_url || ''
    }));
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        try {
            // Log form data for debugging
            console.log('Form Data:', {
                title: formData.title,
                description: formData.description,
                event_date: formData.event_date,
                event_time: formData.event_time,
                location: formData.location
            });

            // Validate required fields
            const requiredFields = [
                { name: 'title', value: formData.title },
                { name: 'description', value: formData.description },
                { name: 'event_date', value: formData.event_date },
                { name: 'event_time', value: formData.event_time },
                { name: 'location', value: formData.location }
            ];

            for (const field of requiredFields) {
                if (!field.value || !field.value.trim()) {
                    throw new Error(`${field.name.replace('_', ' ')} is required`);
                }
            }

            const form = new FormData();

            // Debug: Log the raw form data before processing
            console.log('Raw form data:', formData);

            // Add basic fields with proper formatting
            const formFields = {
                title: formData.title.trim(),
                description: formData.description.trim(),
                event_date: formData.event_date,
                event_time: formData.event_time,
                location: formData.location.trim()
            };

            // Debug: Log the processed fields
            console.log('Processed fields:', formFields);

            // Append all fields to FormData
            Object.entries(formFields).forEach(([key, value]) => {
                form.append(key, value);
            });

            // Handle image upload
            const imageInput = document.querySelector<HTMLInputElement>('input[name="featured_image"]');
            const imageFile = imageInput?.files?.[0];

            if (imageFile) {
                if (imageFile.size > 5 * 1024 * 1024) { // 5MB limit
                    throw new Error('Image file size must be less than 5MB');
                }
                // Debug: Log image file details
                console.log('Image file:', {
                    name: imageFile.name,
                    type: imageFile.type,
                    size: imageFile.size
                });
                // Use the correct field name as expected by the backend
                form.append('featured_image', imageFile);
            } else if (formData.featured_image_url) {
                form.append('featured_image_url', formData.featured_image_url);
            }

            // Log FormData for debugging
            console.log('FormData entries:');
            for (const pair of form.entries()) {
                console.log(pair[0], pair[1]);
            }

            await onSubmit(form);
        } catch (error) {
            console.error('Error submitting form:', error);
            if (error instanceof Error) {
                setError(error.message);
            } else {
                setError('Failed to save event. Please try again.');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Title
                </label>
                <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    required
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                </label>
                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    required
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Date
                    </label>
                    <input
                        type="date"
                        name="event_date"
                        value={formData.event_date}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Time
                    </label>
                    <input
                        type="time"
                        name="event_time"
                        value={formData.event_time}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                        required
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location
                </label>
                <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    required
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Featured Image
                </label>
                <input
                    type="file"
                    name="featured_image"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="w-full"
                />
                {(imagePreview || formData.featured_image_url) && (
                    <div className="mt-2">
                        <img
                            src={imagePreview || formData.featured_image_url}
                            alt="Preview"
                            className="w-48 h-32 object-cover rounded-lg"
                        />
                    </div>
                )}
            </div>

            {error && (
                <div className="p-3 text-red-500 bg-red-50 rounded-lg mb-4">
                    {error}
                </div>
            )}

            <div className="flex justify-end gap-4">
                <button
                    type="button"
                    onClick={onCancel}
                    className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                    disabled={isSubmitting}
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-400"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? 'Saving...' : initialData ? 'Update' : 'Create'}
                </button>
            </div>
        </form>
    );
};

export default EventForm;
