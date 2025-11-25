import React from 'react';
import Hero from '../components/landing/Hero';
import FeatureGrid from '../components/landing/FeatureGrid';
import FAQ from '../components/landing/FAQ';
import VideoEmbed from '../components/VideoEmbed';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-white">
            <Hero />

            {/* Video Section */}
            <section className="py-10 px-6">
                <div className="container mx-auto max-w-5xl">
                    <div className="bg-black rounded-2xl overflow-hidden shadow-2xl aspect-video relative border-4 border-gray-900">
                        {/* Placeholder for a main demo video */}
                        <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
                            <p className="text-gray-500 font-medium">Demo Video Placeholder</p>
                        </div>
                    </div>
                </div>
            </section>

            <FeatureGrid />
            <FAQ />

            {/* CTA Section */}
            <section className="py-20 bg-gray-900 text-white text-center">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to launch your next big thing?</h2>
                    <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
                        Join thousands of developers and founders who are building the future.
                    </p>
                    <button className="bg-white text-black font-bold py-4 px-10 rounded-full hover:bg-gray-100 transition-colors transform hover:-translate-y-1">
                        Get Started Now
                    </button>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
