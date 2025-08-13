import React from 'react';

const HeroSection: React.FC = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
                }}
            >
                {/* Dark overlay for better text readability */}
                <div className="absolute inset-0 bg-black bg-opacity-60"></div>
            </div>

            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
                <div className="absolute top-40 left-40 w-60 h-60 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
                {/* Badge */}
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-600 bg-opacity-20 backdrop-blur-sm border border-blue-400 border-opacity-30 mb-8">
                    <span className="text-blue-200 text-sm font-medium">🎓 Excellence in Technical Education</span>
                </div>

                {/* Main Heading */}
                <h1 className="text-4xl sm:text-5xl md:text-2xl lg:text-7xl font-bold leading-tight mb-6">
                    <span className="block text-white">Industrial Training for</span>
                    <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-blue-600 bg-clip-text text-transparent">
                        Future Artisans
                    </span>
                </h1>

                {/* Subtitle */}
                <p className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
                    Empowering Zimbabwe's industrial sector through world-class skill-based education,
                    cutting-edge technology, and hands-on training programs.
                </p>

                {/* Stats */}
                <div className="flex flex-wrap justify-center gap-8 mb-12">
                    <div className="text-center">
                        <div className="text-3xl font-bold text-blue-400">500+</div>
                        <div className="text-sm text-gray-300">Graduates</div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl font-bold text-purple-400">15+</div>
                        <div className="text-sm text-gray-300">Programs</div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl font-bold text-yellow-400">95%</div>
                        <div className="text-sm text-gray-300">Employment Rate</div>
                    </div>
                </div>

                {/* Call to Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <button className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                        <span className="relative z-10">Apply Now</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </button>

                    <button className="group px-8 py-4 border-2 border-white text-white font-semibold rounded-full transition-all duration-300 hover:bg-white hover:text-gray-900 backdrop-blur-sm">
                        <span className="flex items-center gap-2">
                            <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                            </svg>
                            Watch Video
                        </span>
                    </button>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                    <div className="animate-bounce">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                    </div>
                </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute top-20 left-10 w-4 h-4 bg-blue-400 rounded-full animate-ping opacity-75"></div>
            <div className="absolute top-40 right-20 w-3 h-3 bg-purple-400 rounded-full animate-ping opacity-75 animation-delay-1000"></div>
            <div className="absolute bottom-40 left-20 w-2 h-2 bg-yellow-400 rounded-full animate-ping opacity-75 animation-delay-2000"></div>
            <div className="absolute bottom-20 right-10 w-5 h-5 bg-green-400 rounded-full animate-ping opacity-75 animation-delay-3000"></div>
        </section>
    );
};

export default HeroSection;
