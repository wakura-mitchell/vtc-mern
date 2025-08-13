import React, { useState, useEffect } from 'react';
import api from '../../api/api';
import AlbumFormModal from './AlbumFormModal';

interface Album {
    id: number;
    name: string;
    description?: string;
    cover_image_url?: string;
    created_date: string;
}

interface MediaItem {
    id: number;
    album_id: number;
    media_url: string;
    media_type: 'image' | 'video';
    caption?: string;
    order_index: number;
}

const GalleryManagement: React.FC = () => {
    const [albums, setAlbums] = useState<Album[]>([]);
    const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null);
    const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        loadAlbums();
    }, []);

    const loadAlbums = async () => {
        try {
            const response = await api.get<Album[]>('/gallery/albums');
            setAlbums(response.data);
        } catch (error) {
            console.error('Error loading albums:', error);
        } finally {
            setLoading(false);
        }
    };

    const loadMediaItems = async (albumId: number) => {
        try {
            const response = await api.get<MediaItem[]>(`/gallery/media/${albumId}`);
            setMediaItems(response.data);
        } catch (error) {
            console.error('Error loading media items:', error);
        }
    };

    const handleCreateAlbum = () => {
        setSelectedAlbum(null);
        setIsModalOpen(true);
    };

    const handleEditAlbum = (album: Album) => {
        setSelectedAlbum(album);
        setIsModalOpen(true);
    };

    const handleDeleteAlbum = async (albumId: number) => {
        if (window.confirm('Are you sure you want to delete this album? All media items in this album will also be deleted.')) {
            try {
                await api.delete(`/gallery/albums/${albumId}`);
                setAlbums(albums.filter(album => album.id !== albumId));
            } catch (error) {
                console.error('Error deleting album:', error);
            }
        }
    };

    const handleSubmitAlbum = async (formData: FormData) => {
        try {
            if (selectedAlbum) {
                await api.put(`/gallery/albums/${selectedAlbum.id}`, formData);
            } else {
                await api.post('/gallery/albums', formData);
            }
            loadAlbums();
            setIsModalOpen(false);
        } catch (error) {
            console.error('Error saving album:', error);
        }
    };

    const handleUploadMedia = async (albumId: number, files: FileList) => {
        const formData = new FormData();
        Array.from(files).forEach(file => {
            formData.append('media', file);
        });
        formData.append('album_id', albumId.toString());

        try {
            await api.post('/gallery/media', formData);
            loadMediaItems(albumId);
        } catch (error) {
            console.error('Error uploading media:', error);
        }
    };

    if (loading) {
        return <div className="flex justify-center items-center h-64">Loading...</div>;
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Gallery Management</h2>
                <button
                    onClick={handleCreateAlbum}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                    Create New Album
                </button>
            </div>

            {/* Albums Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {albums.map(album => (
                    <div key={album.id} className="bg-white rounded-lg shadow p-4">
                        {album.cover_image_url && (
                            <img
                                src={album.cover_image_url}
                                alt={album.name}
                                className="w-full h-48 object-cover rounded mb-4"
                            />
                        )}
                        <h3 className="text-lg font-semibold mb-2">{album.name}</h3>
                        {album.description && (
                            <p className="text-gray-600 mb-4">{album.description}</p>
                        )}
                        <div className="flex justify-between items-center">
                            <div className="space-x-2">
                                <button
                                    onClick={() => handleEditAlbum(album)}
                                    className="px-3 py-1 bg-blue-100 text-blue-600 rounded hover:bg-blue-200"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDeleteAlbum(album.id)}
                                    className="px-3 py-1 bg-red-100 text-red-600 rounded hover:bg-red-200"
                                >
                                    Delete
                                </button>
                            </div>
                            <input
                                type="file"
                                multiple
                                accept="image/*,video/*"
                                onChange={(e) => e.target.files && handleUploadMedia(album.id, e.target.files)}
                                className="hidden"
                                id={`media-upload-${album.id}`}
                            />
                            <label
                                htmlFor={`media-upload-${album.id}`}
                                className="px-3 py-1 bg-green-100 text-green-600 rounded hover:bg-green-200 cursor-pointer"
                            >
                                Upload Media
                            </label>
                        </div>
                    </div>
                ))}
            </div>

            {/* Album Form Modal */}
            {isModalOpen && (
                <AlbumFormModal
                    initialData={selectedAlbum}
                    onSubmit={handleSubmitAlbum}
                    onCancel={() => setIsModalOpen(false)}
                />
            )}
        </div>
    );
};

export default GalleryManagement;
