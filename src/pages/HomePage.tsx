import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroSection from '../components/HeroSection';
import Departments from '../components/Departments';

const HomePage: React.FC = () => {
    const courses = [
        {
            id: 1,
            title: "National Certificate in Mechanical Engineering",
            shortDesc: "A comprehensive one-year program covering fundamental mechanical engineering principles.",
            fullDesc: "Master the fundamentals of mechanical engineering through hands-on workshops, theoretical studies, and real-world projects. This nationally recognized certificate prepares you for immediate employment or further studies.",
            image: "https://images.unsplash.com/photo-1565043666747-69f6646db940?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            level: "Certificate",
            duration: "1 Year",
            mode: "Full-time",
            price: "$1,200",
            rating: 4.8,
            students: 45,
            featured: true,
            category: "Engineering"
        },
        {
            id: 2,
            title: "Advanced Electrical Systems",
            shortDesc: "Upgrade your skills with our advanced electrical systems training program.",
            fullDesc: "Dive deep into modern electrical systems, automation, and renewable energy technologies. Perfect for working professionals looking to advance their careers in the electrical industry.",
            image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            level: "Advanced",
            duration: "6 Months",
            mode: "Part-time",
            price: "$800",
            rating: 4.9,
            students: 32,
            featured: true,
            category: "Electrical"
        },
        {
            id: 3,
            title: "Automotive Technology Apprenticeship",
            shortDesc: "Combine on-the-job training with classroom instruction for practical experience.",
            fullDesc: "A comprehensive 2-year apprenticeship program combining theoretical knowledge with practical experience at leading automotive companies. Guaranteed job placement upon completion.",
            image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            level: "Apprenticeship",
            duration: "2 Years",
            mode: "Work-Study",
            price: "$2,000",
            rating: 4.7,
            students: 28,
            featured: false,
            category: "Automotive"
        },
        {
            id: 4,
            title: "Construction Project Management",
            shortDesc: "Learn to manage construction projects from planning to completion.",
            fullDesc: "Develop essential project management skills specific to the construction industry. Learn planning, budgeting, quality control, and team leadership in construction environments.",
            image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            level: "Diploma",
            duration: "18 Months",
            mode: "Flexible",
            price: "$1,500",
            rating: 4.6,
            students: 38,
            featured: false,
            category: "Construction"
        },
        {
            id: 5,
            title: "Industrial Automation & Robotics",
            shortDesc: "Master the future of manufacturing with automation and robotics training.",
            fullDesc: "Explore cutting-edge automation technologies, programmable logic controllers (PLCs), and industrial robotics. Prepare for the future of manufacturing and Industry 4.0.",
            image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            level: "Advanced",
            duration: "1 Year",
            mode: "Full-time",
            price: "$1,800",
            rating: 4.9,
            students: 25,
            featured: true,
            category: "Technology"
        },
        {
            id: 6,
            title: "Welding & Fabrication Specialist",
            shortDesc: "Become a certified welding specialist with advanced fabrication skills.",
            fullDesc: "Master various welding techniques including MIG, TIG, and arc welding. Learn metal fabrication, blueprint reading, and quality control in our state-of-the-art welding lab.",
            image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            level: "Certificate",
            duration: "8 Months",
            mode: "Full-time",
            price: "$1,000",
            rating: 4.8,
            students: 35,
            featured: false,
            category: "Manufacturing"
        }
    ];

    const [hoveredCard, setHoveredCard] = useState<number | null>(null);

    return (
        <>
            <Header />
            <HeroSection />
            <main className="container mx-auto p-4">
                {/* Courses Section */}
                <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white to-gray-50">
                    <div className="max-w-7xl mx-auto">
                        {/* Section Header */}
                        <div className="text-center mb-16">
                            <div className="inline-flex items-center px-4 py-2 rounded-full bg-purple-100 text-purple-800 text-sm font-medium mb-4">
                                📚 Quality Education
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                                Featured <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Courses</span>
                            </h2>
                            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                                Choose from our carefully curated selection of industry-leading courses designed to fast-track your career.
                            </p>
                        </div>

                        {/* Courses Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {courses.map((course) => {
                                const isHovered = hoveredCard === course.id;
                                return (
                                    <div
                                        key={course.id}
                                        className={`group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 overflow-hidden border border-gray-100 flex flex-col ${isHovered ? 'max-h-[700px]' : 'max-h-[420px]'}`}
                                        style={{ transitionProperty: 'box-shadow, transform, max-height', width: '100%' }}
                                        onMouseEnter={() => setHoveredCard(course.id)}
                                        onMouseLeave={() => setHoveredCard(null)}
                                    >
                                        {/* Featured Badge */}
                                        {course.featured && (
                                            <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                                                ⭐ FEATURED
                                            </div>
                                        )}

                                        {/* Image Container */}
                                        <div className="relative h-48 overflow-hidden">
                                            <img
                                                src={course.image}
                                                alt={course.title}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            />
                                            {/* Gradient Overlay */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>

                                            {/* Category Badge */}
                                            <div className="absolute bottom-4 left-4 bg-white bg-opacity-20 backdrop-blur-sm text-white text-sm px-3 py-1 rounded-full">
                                                {course.category}
                                            </div>

                                            {/* Rating */}
                                            <div className="absolute bottom-4 right-4 flex items-center bg-white bg-opacity-20 backdrop-blur-sm text-white text-sm px-2 py-1 rounded-full">
                                                <span className="text-yellow-400 mr-1">★</span>
                                                {course.rating}
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="p-6 relative flex-1 flex flex-col">
                                            {/* Course Info */}
                                            <div className="flex items-center gap-2 mb-3">
                                                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">{course.level}</span>
                                                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">{course.duration}</span>
                                                <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full">{course.mode}</span>
                                            </div>

                                            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors duration-300 line-clamp-2">
                                                {course.title}
                                            </h3>

                                            {/* Short Description (Hide on Hover) */}
                                            {!isHovered && (
                                                <p className="text-gray-600 text-sm mb-4 transition-opacity duration-300 line-clamp-3">
                                                    {course.shortDesc}
                                                </p>
                                            )}

                                            {/* Course Stats (Hide on Hover) */}
                                            {!isHovered && (
                                                <div className="flex items-center justify-between mb-4 transition-opacity duration-300">
                                                    <div className="flex items-center text-gray-500 text-sm">
                                                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                                            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                        </svg>
                                                        {course.students} students
                                                    </div>
                                                    <div className="text-2xl font-bold text-purple-600">{course.price}</div>
                                                </div>
                                            )}

                                            {/* Full Description & CTA (Visible on Hover) */}
                                            {isHovered && (
                                                <div className="transition-all duration-300">
                                                    <p className="text-gray-700 text-sm leading-relaxed mb-4">
                                                        {course.fullDesc}
                                                    </p>
                                                    <div className="flex gap-2">
                                                        <button className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105 text-sm">
                                                            Enroll Now
                                                        </button>
                                                        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-300 text-sm">
                                                            Details
                                                        </button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        {/* Decorative Elements */}
                                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Call to Action */}
                        <div className="text-center mt-16">
                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                                <button className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-full hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                                    <span>View All Courses</span>
                                    <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </button>

                                <button className="inline-flex items-center px-8 py-4 border-2 border-purple-600 text-purple-600 font-semibold rounded-full hover:bg-purple-600 hover:text-white transition-all duration-300">
                                    <span>Download Brochure</span>
                                    <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Departments />
            <Footer />
        </>
    );
};

export default HomePage;
