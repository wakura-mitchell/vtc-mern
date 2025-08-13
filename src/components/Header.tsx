import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import TopNav from './TopNav';

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <header className="bg-white shadow-md">
            {/* Top Navigation - Hidden on mobile */}
            <div className="hidden md:block">
                <TopNav />
            </div>

            {/* Main Header */}
            <div className="max-w-7xl mx-auto px-4 py-4">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <div className="flex items-center">
                        <div className="bg-blue-600 text-white font-bold text-xl p-2 rounded mr-2">MVTC</div>
                        <h1 className="text-2xl font-bold text-gray-800">Msasa Vocational Training College</h1>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex space-x-6">
                        <Link to="/" className="text-gray-600 hover:text-blue-600">Home</Link>
                        <Link to="/about-us" className="text-gray-600 hover:text-blue-600">About Us</Link>
                        <Link to="/academics" className="text-gray-600 hover:text-blue-600">Academics</Link>
                        <Link to="/admissions" className="text-gray-600 hover:text-blue-600">Admissions</Link>
                        <Link to="/news-events" className="text-gray-600 hover:text-blue-600">News & Events</Link>
                        <Link to="/gallery" className="text-gray-600 hover:text-blue-600">Gallery</Link>
                        <Link to="/contact-us" className="text-gray-600 hover:text-blue-600">Contact Us</Link>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={toggleMenu}
                        className="md:hidden text-gray-600 focus:outline-none"
                        aria-label="Toggle menu"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <nav className="md:hidden mt-4 pb-4">
                        <div className="flex flex-col space-y-4">
                            <Link to="/" className="text-gray-600 hover:text-blue-600" onClick={closeMenu}>Home</Link>
                            <Link to="/about-us" className="text-gray-600 hover:text-blue-600" onClick={closeMenu}>About Us</Link>
                            <Link to="/academics" className="text-gray-600 hover:text-blue-600" onClick={closeMenu}>Academics</Link>
                            <Link to="/admissions" className="text-gray-600 hover:text-blue-600" onClick={closeMenu}>Admissions</Link>
                            <Link to="/news-events" className="text-gray-600 hover:text-blue-600" onClick={closeMenu}>News & Events</Link>
                            <Link to="/gallery" className="text-gray-600 hover:text-blue-600" onClick={closeMenu}>Gallery</Link>
                            <Link to="/contact-us" className="text-gray-600 hover:text-blue-600" onClick={closeMenu}>Contact Us</Link>
                        </div>
                    </nav>
                )}
            </div>
        </header>
    );
};

export default Header;
