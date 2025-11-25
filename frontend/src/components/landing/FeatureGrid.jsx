import React, { useEffect, useState, useRef } from 'react';

const useIntersectionObserver = (options) => {
    const [isIntersecting, setIsIntersecting] = useState(false);
    const targetRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsIntersecting(true);
                observer.disconnect();
            }
        }, options);

        const currentTarget = targetRef.current;
        if (currentTarget) {
            observer.observe(currentTarget);
        }

        return () => {
            if (currentTarget) {
                observer.unobserve(currentTarget);
            }
        };
    }, [options]);

    return [targetRef, isIntersecting];
};

const AnimatedCounter = ({ end, duration = 2000 }) => {
    const [count, setCount] = useState(0);
    const [ref, isVisible] = useIntersectionObserver({ threshold: 0.5 });

    useEffect(() => {
        if (!isVisible) return;

        let startTime = null;
        const start = 0;

        const step = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            setCount(Math.floor(progress * (end - start) + start));

            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };

        window.requestAnimationFrame(step);
    }, [end, duration, isVisible]);

    return <span ref={ref}>{count}+</span>;
};

const FeatureGrid = () => {
    return (
        <section className="py-20 bg-gray-50/50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <div className="inline-block px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold mb-4 animate-fade-in-up">
                        Features
                    </div>
                    <h2 className="text-4xl font-bold text-gray-900 mb-4 animate-fade-in-up animation-delay-100">Everything you need to launch.</h2>
                    <p className="text-gray-500 max-w-xl mx-auto animate-fade-in-up animation-delay-200">
                        We analyze the best videos so you don't have to guess what works.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                    {/* Dark Card - Collection */}
                    <div className="group bg-gray-900 rounded-3xl p-8 text-white flex flex-col justify-between min-h-[300px] hover:scale-[1.02] transition-all duration-500 hover:shadow-2xl overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full mix-blend-overlay filter blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 transform translate-x-1/2 -translate-y-1/2"></div>

                        <div className="relative z-10">
                            <h3 className="text-6xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                                <AnimatedCounter end={500} />
                            </h3>
                            <p className="text-gray-400 font-medium text-lg">Curated Videos</p>
                        </div>
                        <div className="text-sm text-gray-500 mt-auto flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            Updated weekly with the latest hits.
                        </div>
                    </div>

                    {/* Light Card - Analysis */}
                    <div className="group bg-white rounded-3xl p-8 border border-gray-100 shadow-sm flex flex-col min-h-[300px] hover:scale-[1.02] transition-all duration-500 hover:shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-transparent to-blue-50/50 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                        <div className="bg-gray-50 rounded-xl p-4 mb-6 border border-gray-100 shadow-inner transform group-hover:translate-y-1 transition-transform duration-300">
                            <div className="flex gap-2 mb-2">
                                <div className="w-8 h-1 rounded-full bg-gray-200 group-hover:bg-blue-200 transition-colors"></div>
                                <div className="w-12 h-1 rounded-full bg-gray-200 group-hover:bg-blue-200 transition-colors"></div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-xs text-gray-600">
                                    <span className="w-4 h-4 rounded-full bg-green-100 text-green-600 flex items-center justify-center transform group-hover:scale-110 transition-transform">✓</span>
                                    <span>Clear Value Prop</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-gray-600">
                                    <span className="w-4 h-4 rounded-full bg-green-100 text-green-600 flex items-center justify-center transform group-hover:scale-110 transition-transform delay-75">✓</span>
                                    <span>High Pacing</span>
                                </div>
                            </div>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">Deep Analysis</h3>
                        <p className="text-gray-500 text-sm">
                            We break down why each video works, from script structure to visual effects.
                        </p>
                    </div>

                    {/* Light Card - Inspiration */}
                    <div className="group bg-white rounded-3xl p-8 border border-gray-100 shadow-sm flex flex-col min-h-[300px] hover:scale-[1.02] transition-all duration-500 hover:shadow-xl">
                        <div className="flex-grow flex items-center justify-center mb-6">
                            <div className="w-24 h-24 bg-yellow-50 rounded-full flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-500">
                                <svg className="w-10 h-10 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-yellow-600 transition-colors">Instant Inspiration</h3>
                        <p className="text-gray-500 text-sm">
                            Stuck on your script? Browse by category to find videos for products just like yours.
                        </p>
                    </div>

                    {/* Dark Card - Community */}
                    <div className="group bg-gray-800 rounded-3xl p-8 text-white flex flex-col justify-center min-h-[300px] hover:scale-[1.02] transition-all duration-500 hover:shadow-2xl relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>

                        <h3 className="text-2xl font-bold mb-4 relative z-10">Community Driven</h3>
                        <p className="text-gray-400 text-sm mb-6 relative z-10 group-hover:text-gray-200 transition-colors">
                            Join a community of founders and creators sharing their best work and feedback.
                        </p>
                        <a href="https://tally.so/r/jaeaYJ" target="_blank" rel="noopener noreferrer" className="relative z-10 text-white font-medium hover:underline inline-flex items-center group-hover:translate-x-2 transition-transform">
                            Submit your video →
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeatureGrid;
