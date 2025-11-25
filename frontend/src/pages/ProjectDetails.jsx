import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import VideoEmbed from '../components/VideoEmbed';

const ProjectDetails = () => {
    const { id } = useParams();
    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate API call
        // setLoading(true); // Removed to avoid synchronous state update warning, initial state is already true
        fetch(`/api/projects/${id}`)
            .then(res => {
                if (!res.ok) throw new Error('Network response was not ok');
                return res.json();
            })
            .then(data => setProject(data))
            .catch(err => {
                console.error('API fetch failed, using mock data:', err);

                // Robust mock data fallback based on ID
                const mockProjects = {
                    '1': {
                        id: '1',
                        product_name: 'Example SaaS',
                        pitch: 'The best SaaS ever created. It solves all your problems with AI and blockchain.',
                        video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
                        category: 'DevTools',
                        founder_name: 'John Doe',
                        website_url: 'https://example.com',
                        pricing_model: 'Freemium',
                        target_audience: 'Developers, Indie Hackers',
                        launch_date: '2025-01-01'
                    },
                    '2': {
                        id: '2',
                        product_name: 'Another Tool',
                        pitch: 'AI for everything. Automate your entire life with one click.',
                        video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
                        category: 'AI',
                        founder_name: 'Jane Smith',
                        website_url: 'https://example.com',
                        pricing_model: 'Subscription',
                        target_audience: 'Product Managers',
                        launch_date: '2025-02-15'
                    }
                };

                const mockProject = mockProjects[id] || {
                    ...mockProjects['1'],
                    id: id,
                    product_name: `Mock Project ${id}`,
                    pitch: 'This is a generated mock project because the API is not connected.'
                };

                setProject(mockProject);
            })
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return (
        <div className="flex justify-center items-center min-h-[60vh]">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
    );

    if (!project) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Project not found</h2>
            <Link to="/gallery" className="text-blue-600 hover:underline">Return to Gallery</Link>
        </div>
    );

    return (
        <div className="container mx-auto px-6 py-12 max-w-6xl">
            <Link to="/gallery" className="inline-flex items-center text-gray-500 hover:text-blue-600 mb-8 transition-colors group">
                <span className="mr-2 transform group-hover:-translate-x-1 transition-transform">←</span> Back to Gallery
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Main Content - Video & Pitch */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-black rounded-2xl overflow-hidden shadow-2xl aspect-video relative">
                        <VideoEmbed url={project.video_url} title={project.product_name} />
                    </div>

                    <div>
                        <div className="flex flex-wrap items-center gap-4 mb-4">
                            <h1 className="text-4xl font-bold text-gray-900">{project.product_name}</h1>
                            <span className="bg-blue-50 text-blue-700 text-sm font-semibold px-3 py-1 rounded-full border border-blue-100">
                                {project.category}
                            </span>
                        </div>
                        <p className="text-xl text-gray-600 leading-relaxed">
                            {project.pitch}
                        </p>
                    </div>
                </div>

                {/* Sidebar - Details */}
                <div className="lg:col-span-1 space-y-8">
                    <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 sticky top-24">
                        <a
                            href={project.website_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white text-lg font-bold py-4 px-6 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 mb-8"
                        >
                            Visit Website ↗
                        </a>

                        <div className="space-y-6">
                            <div>
                                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Founder</h3>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-400 to-indigo-500 flex items-center justify-center text-white font-bold text-lg">
                                        {project.founder_name ? project.founder_name.charAt(0) : '?'}
                                    </div>
                                    <span className="font-medium text-gray-900">{project.founder_name}</span>
                                </div>
                            </div>

                            <div className="h-px bg-gray-100"></div>

                            <div>
                                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Details</h3>
                                <dl className="space-y-3">
                                    <div className="flex justify-between">
                                        <dt className="text-gray-500">Pricing</dt>
                                        <dd className="font-medium text-gray-900">{project.pricing_model}</dd>
                                    </div>
                                    <div className="flex justify-between">
                                        <dt className="text-gray-500">Launch Date</dt>
                                        <dd className="font-medium text-gray-900">{project.launch_date}</dd>
                                    </div>
                                </dl>
                            </div>

                            <div className="h-px bg-gray-100"></div>

                            <div>
                                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Target Audience</h3>
                                <div className="flex flex-wrap gap-2">
                                    {project.target_audience && project.target_audience.split(',').map((tag, i) => (
                                        <span key={i} className="bg-gray-100 text-gray-600 text-xs font-medium px-2.5 py-1 rounded">
                                            {tag.trim()}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectDetails;
