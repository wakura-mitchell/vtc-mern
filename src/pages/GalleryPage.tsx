import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import axios from 'axios';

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

const API_BASE_URL = 'http://localhost:5000/api/gallery';

const GalleryPage: React.FC = () => {
    const [albums, setAlbums] = useState<Album[]>([]);
    const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null);
    const [media, setMedia] = useState<MediaItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

    useEffect(() => {
        const fetchAlbums = async () => {
            try {
                const res = await axios.get(`${API_BASE_URL}/albums`);
                setAlbums(res.data);
                setLoading(false);
            } catch (err) {
                setError('Failed to load albums');
                setLoading(false);
            }
        };
        fetchAlbums();
    }, []);

    useEffect(() => {
        if (selectedAlbum) {
            setLoading(true);
            axios.get(`${API_BASE_URL}/media/${selectedAlbum.id}`)
                .then(res => {
                    setMedia(res.data);
                    setLoading(false);
                })
                .catch(() => {
                    setError('Failed to load media');
                    setLoading(false);
                });
        }
    }, [selectedAlbum]);

    const openLightbox = (idx: number) => setLightboxIndex(idx);
    const closeLightbox = () => setLightboxIndex(null);
    const nextLightbox = () => setLightboxIndex(lightboxIndex !== null ? (lightboxIndex + 1) % media.length : null);
    const prevLightbox = () => setLightboxIndex(lightboxIndex !== null ? (lightboxIndex - 1 + media.length) % media.length : null);

    return (
        <>
            <Header />
            <main className="container mx-auto px-4 py-8 min-h-screen">
                <section className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">Gallery</h1>
                    <p className="text-lg text-gray-600">Explore moments from our vibrant campus life</p>
                </section>

                {/* Album Filter Bar */}
                <div className="flex flex-wrap gap-4 justify-center mb-8">
                    {albums.map(album => (
                        <button
                            key={album.id}
                            className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 border ${selectedAlbum?.id === album.id ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-blue-600 border-blue-600 hover:bg-blue-50'}`}
                            onClick={() => setSelectedAlbum(album)}
                        >
                            {album.name}
                        </button>
                    ))}
                </div>

                {/* Gallery Grid */}
                <div className="min-h-[300px]">
                    {loading && <div className="text-center text-gray-500">Loading...</div>}
                    {error && <div className="text-center text-red-500">{error}</div>}
                    {!loading && !error && media.length === 0 && selectedAlbum && (
                        <div className="text-center text-gray-500">No media found for this album.</div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {media.map((item, idx) => (
                            <div
                                key={item.id}
                                className="relative group rounded-xl overflow-hidden shadow-lg cursor-pointer bg-white"
                                onClick={() => openLightbox(idx)}
                            >
                                {item.media_type === 'image' ? (
                                    <img
                                        src={item.media_url}
                                        alt={item.caption || 'Gallery image'}
                                        className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                ) : (
                                    <video
                                        src={item.media_url}
                                        controls
                                        className="w-full h-56 object-cover"
                                    />
                                )}
                                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent px-4 py-2 text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    {item.caption}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Lightbox Modal */}
                {lightboxIndex !== null && media[lightboxIndex] && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80">
                        <button className="absolute top-8 right-8 text-white text-3xl" onClick={closeLightbox}>&times;</button>
                        <div className="max-w-3xl w-full flex flex-col items-center">
                            {media[lightboxIndex].media_type === 'image' ? (
                                <img src={media[lightboxIndex].media_url} alt={media[lightboxIndex].caption || ''} className="rounded-lg max-h-[70vh] mb-4" />
                            ) : (
                                <video src={media[lightboxIndex].media_url} controls className="rounded-lg max-h-[70vh] mb-4" />
                            )}
                            <div className="text-white text-lg mb-2">{media[lightboxIndex].caption}</div>
                            <div className="flex gap-6 mt-2">
                                <button className="text-white text-2xl" onClick={prevLightbox}>&larr;</button>
                                <button className="text-white text-2xl" onClick={nextLightbox}>&rarr;</button>
                            </div>
                        </div>
                    </div>
                )}
            </main>
            <Footer />
        </>
    );
};

export default GalleryPage;
