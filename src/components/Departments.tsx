import React, { useState } from 'react';

const Departments: React.FC = () => {
    const departments = [
        {
            id: 1,
            title: "Mechanical Engineering",
            shortDesc: "Courses in fitting, turning, and machining.",
            fullDesc: "Comprehensive training in mechanical systems, precision machining, welding, and industrial maintenance. Our state-of-the-art workshops provide hands-on experience with modern equipment and traditional craftsmanship techniques.",
            image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            icon: "⚙️",
            students: "150+",
            duration: "1-3 Years",
            color: "from-blue-500 to-cyan-500"
        },
        {
            id: 2,
            title: "Electrical Engineering",
            shortDesc: "Training in wiring, electronics, and power systems.",
            fullDesc: "Master electrical installations, power distribution, electronics, and renewable energy systems. Learn from industry experts using cutting-edge simulation software and real-world electrical systems.",
            image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            icon: "⚡",
            students: "120+",
            duration: "1-2 Years",
            color: "from-yellow-500 to-orange-500"
        },
        {
            id: 3,
            title: "Automotive Engineering",
            shortDesc: "Hands-on learning with modern vehicle systems.",
            fullDesc: "Dive into automotive technology, engine diagnostics, hybrid systems, and vehicle maintenance. Our fully equipped garage features the latest diagnostic tools and a variety of vehicle types for comprehensive learning.",
            image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            icon: "🚗",
            students: "100+",
            duration: "2-3 Years",
            color: "from-red-500 to-pink-500"
        },
        {
            id: 4,
            title: "Construction Trades",
            shortDesc: "Skills in bricklaying, plumbing, and carpentry.",
            fullDesc: "Build your future in construction with training in masonry, plumbing, carpentry, and project management. Learn sustainable building practices and work with both traditional and modern construction materials.",
            image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            icon: "🏗️",
            students: "80+",
            duration: "1-2 Years",
            color: "from-green-500 to-emerald-500"
        }
    ];

    const [hoveredDept, setHoveredDept] = useState<number | null>(null);

    return (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-4">
                        🎓 Academic Excellence
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Departments</span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Discover world-class training programs designed to prepare you for success in Zimbabwe's growing industrial sector.
                    </p>
                </div>

                {/* Departments Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {departments.map((dept) => {
                        const isHovered = hoveredDept === dept.id;
                        return (
                            <div
                                key={dept.id}
                                className={`group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 overflow-hidden flex flex-col ${isHovered ? 'max-h-[600px]' : 'max-h-[370px]'} transition-all duration-500 ease-in-out`}
                                style={{
                                    transitionProperty: 'box-shadow, transform, max-height',
                                    transitionDuration: '500ms',
                                    transitionTimingFunction: 'ease-in-out',
                                    width: '100%',
                                }}
                                onMouseEnter={() => setHoveredDept(dept.id)}
                                onMouseLeave={() => setHoveredDept(null)}
                            >
                                {/* Image Container */}
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={dept.image}
                                        alt={dept.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    {/* Gradient Overlay */}
                                    <div className={`absolute inset-0 bg-gradient-to-t ${dept.color} opacity-60 group-hover:opacity-40 transition-opacity duration-300`}></div>

                                    {/* Icon */}
                                    <div className="absolute top-4 right-4 text-3xl bg-white bg-opacity-20 backdrop-blur-sm rounded-full w-12 h-12 flex items-center justify-center">
                                        {dept.icon}
                                    </div>

                                    {/* Stats on Hover */}
                                    <div className="absolute bottom-4 left-4 right-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                        <div className="flex justify-between text-white text-sm">
                                            <div className="bg-black bg-opacity-30 backdrop-blur-sm rounded-full px-3 py-1">
                                                👥 {dept.students}
                                            </div>
                                            <div className="bg-black bg-opacity-30 backdrop-blur-sm rounded-full px-3 py-1">
                                                ⏱️ {dept.duration}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6 relative flex-1 flex flex-col">
                                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                                        {dept.title}
                                    </h3>

                                    {/* Short Description (Hide on Hover) */}
                                    {!isHovered && (
                                        <p className="text-gray-600 text-sm mb-4 transition-opacity duration-300">
                                            {dept.shortDesc}
                                        </p>
                                    )}

                                    {/* Full Description (Visible on Hover) */}
                                    {isHovered && (
                                        <div className="transition-all duration-300">
                                            <p className="text-gray-700 text-sm leading-relaxed mb-4">
                                                {dept.fullDesc}
                                            </p>
                                            <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4 rounded-lg font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                                                Learn More
                                            </button>
                                        </div>
                                    )}
                                </div>

                                {/* Decorative Elements */}
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                            </div>
                        );
                    })}
                </div>

                {/* Call to Action */}
                <div className="text-center mt-16">
                    <button className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                        <span>Get more information</span>
                        <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Departments;
