import React, { useState } from 'react';

interface Album {
    id?: number;
    name: string;
    description?: string;
    cover_image_url?: string;
}

interface AlbumFormModalProps {
    initialData?: Album;
    onSubmit: (formData: FormData) => Promise<void>;
    onCancel: () => void;
}

export const AlbumFormModal: React.FC<AlbumFormModalProps> = ({
    initialData,
    onSubmit,
    onCancel,
}) => {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        cover_image_url: '',
        ...initialData,
    });
    const [imagePreview, setImagePreview] = useState<string | null>(
        initialData?.cover_image_url || null
    );
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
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

        try {
            const form = new FormData();
            form.append('name', formData.name);
            if (formData.description) {
                form.append('description', formData.description);
            }

            const imageInput = document.querySelector<HTMLInputElement>(
                'input[type="file"]'
            );
            const imageFile = imageInput?.files?.[0];
            if (imageFile) {
                form.append('cover_image', imageFile);
            }

            await onSubmit(form);
        } catch (error) {
            console.error('Error submitting album:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
                <h3 className="text-xl font-semibold mb-4">
                    {initialData ? 'Edit Album' : 'Create New Album'}
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">
                            Album Name *
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="mt-1 block w-full rounded border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">
                            Description
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={3}
                            className="mt-1 block w-full rounded border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">
                            Cover Image
                        </label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="mt-1 block w-full"
                        />
                        {imagePreview && (
                            <img
                                src={imagePreview}
                                alt="Cover preview"
                                className="mt-2 h-32 w-full object-cover rounded"
                            />
                        )}
                    </div>

                    <div className="flex justify-end space-x-3 mt-6">
                        <button
                            type="button"
                            onClick={onCancel}
                            className="px-4 py-2 text-gray-600 hover:text-gray-800"
                            disabled={isSubmitting}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                            disabled={isSubmitting}
                        >
                            {isSubmitting
                                ? 'Saving...'
                                : initialData
                                    ? 'Save Changes'
                                    : 'Create Album'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AlbumFormModal;
