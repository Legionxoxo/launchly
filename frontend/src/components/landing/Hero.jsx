import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none z-[-1]">
                <div className="absolute top-20 left-10 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
                <div className="absolute top-20 right-10 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
            </div>

            <div className="container mx-auto px-6 text-center">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 mb-8 animate-fade-in-up">
                    <span className="flex h-2 w-2 rounded-full bg-blue-500"></span>
                    <span className="text-xs font-medium text-blue-800">New videos added weekly</span>
                </div>

                {/* Headline */}
                <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight mb-6 leading-tight max-w-4xl mx-auto animate-fade-in-up animation-delay-100">
                    Launch Your SaaS <br />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">Like a Pro</span>
                </h1>

                {/* Subhead */}
                <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
                    Discover a curated gallery of the most innovative, creative, and effective launch videos from top startups. Get inspired and go viral.
                </p>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-fade-in-up animation-delay-300">
                    <Link
                        to="/gallery"
                        className="bg-black hover:bg-gray-800 text-white text-lg font-medium py-3 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
                    >
                        Browse Gallery
                    </Link>
                    <a
                        href="https://tally.so/r/jaeaYJ"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white hover:bg-gray-50 text-gray-900 text-lg font-medium py-3 px-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5"
                    >
                        Submit Video
                    </a>
                </div>

                {/* Logos / Trusted By */}
                <div className="flex justify-center gap-8 md:gap-16 opacity-50 grayscale animate-fade-in-up animation-delay-400">
                    {['Loom', 'Linear', 'Raycast', 'Cron'].map((brand) => (
                        <div key={brand} className="flex items-center gap-2">
                            <span className="font-bold text-xl text-gray-400">{brand}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Hero;
