import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-blue-900 text-white p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                    <h3 className="text-xl font-bold">MVTC</h3>
                    <p className="mt-2">Empowering Zimbabwe's future artisans.</p>
                </div>
                <div>
                    <h3 className="text-lg font-semibold">Quick Links</h3>
                    <ul className="mt-2 space-y-1">
                        <li><a href="/about-us" className="hover:text-gray-300">About Us</a></li>
                        <li><a href="/admissions" className="hover:text-gray-300">Admissions</a></li>
                        <li><a href="/contact-us" className="hover:text-gray-300">Contact Us</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-lg font-semibold">Follow Us</h3>
                    <div className="mt-2 flex space-x-4">
                        <a href="#" className="hover:text-gray-300">Facebook</a>
                        <a href="#" className="hover:text-gray-300">Twitter</a>
                        <a href="#" className="hover:text-gray-300">LinkedIn</a>
                    </div>
                </div>
            </div>
            <div className="mt-8 text-center text-sm">
                <p>&copy; {new Date().getFullYear()} Msasa Industrial Training College. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
