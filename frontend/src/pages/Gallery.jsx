import React, { useEffect, useState, useRef, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';

const Gallery = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);

    const [searchParams] = useSearchParams();
    const search = searchParams.get('search') || '';
    const tag = searchParams.get('tag') || '';

    // Observer ref
    const observer = useRef();

    // Last element ref callback for infinite scroll
    const lastProjectElementRef = useCallback(node => {
        if (loading) return;
        if (observer.current) observer.current.disconnect();

        observer.current = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && hasMore) {
                setPage(prevPage => prevPage + 1);
            }
        });

        if (node) observer.current.observe(node);
    }, [loading, hasMore]);

    const fetchProjects = async (pageNum, searchQuery, tagFilter) => {
        setLoading(true);
        try {
            const queryParams = new URLSearchParams({
                page: pageNum,
                limit: 9,
                ...(searchQuery && { search: searchQuery }),
                ...(tagFilter && { tag: tagFilter })
            });

            const res = await fetch(`/api/projects?${queryParams}`);
            if (!res.ok) throw new Error('Failed to fetch');
            const data = await res.json();

            setProjects(prev => {
                if (pageNum === 1) return data;
                const existingIds = new Set(prev.map(p => p.id));
                const newProjects = data.filter(p => !existingIds.has(p.id));
                return [...prev, ...newProjects];
            });

            if (data.length < 9) {
                setHasMore(false);
            }
        } catch (err) {
            console.error('API fetch failed, using mock data:', err);

            // Static mock data for consistent filtering
            const allMockProjects = [
                { id: 'm1', product_name: 'AI Writer', pitch: 'Generate content with AI.', video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'AI', founder_name: 'Alice' },
                { id: 'm2', product_name: 'DevTool Pro', pitch: 'Debug faster than ever.', video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'DevTools', founder_name: 'Bob' },
                { id: 'm3', product_name: 'Marketing Wiz', pitch: 'Automate your ads.', video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'Marketing', founder_name: 'Charlie' },
                { id: 'm4', product_name: 'Designify', pitch: 'Create beautiful graphics.', video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'Design', founder_name: 'Diana' },
                { id: 'm5', product_name: 'Super SaaS', pitch: 'The ultimate platform.', video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'SaaS', founder_name: 'Eve' },
                { id: 'm6', product_name: 'Productivity Plus', pitch: 'Get more done.', video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'Productivity', founder_name: 'Frank' },
                { id: 'm7', product_name: 'Code Master', pitch: 'Learn to code.', video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'DevTools', founder_name: 'Grace' },
                { id: 'm8', product_name: 'Ad Generator', pitch: 'AI powered ads.', video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'Marketing', founder_name: 'Hank' },
                { id: 'm9', product_name: 'Sketch AI', pitch: 'Draw with AI.', video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'AI', founder_name: 'Ivy' },
                { id: 'm10', product_name: 'Task Flow', pitch: 'Manage your tasks.', video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'Productivity', founder_name: 'Jack' },
                { id: 'm11', product_name: 'SaaS Starter', pitch: 'Launch quickly.', video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'SaaS', founder_name: 'Kevin' },
                { id: 'm12', product_name: 'Color Picker', pitch: 'Find the perfect color.', video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'Design', founder_name: 'Liam' },
            ];

            // Filter mock data
            let filteredProjects = allMockProjects;

            if (searchQuery) {
                const lowerQuery = searchQuery.toLowerCase();
                filteredProjects = filteredProjects.filter(p =>
                    p.product_name.toLowerCase().includes(lowerQuery) ||
                    p.pitch.toLowerCase().includes(lowerQuery)
                );
            }

            if (tagFilter) {
                const tags = tagFilter.split(',');
                filteredProjects = filteredProjects.filter(p => tags.includes(p.category));
            }

            // Pagination logic for mock data
            const itemsPerPage = 9;
            const startIndex = (pageNum - 1) * itemsPerPage;
            const paginatedProjects = filteredProjects.slice(startIndex, startIndex + itemsPerPage);

            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 500));

            setProjects(prev => {
                if (pageNum === 1) return paginatedProjects;
                const existingIds = new Set(prev.map(p => p.id));
                const newProjects = paginatedProjects.filter(p => !existingIds.has(p.id));
                return [...prev, ...newProjects];
            });

            if (startIndex + itemsPerPage >= filteredProjects.length) {
                setHasMore(false);
            }
        } finally {
            setLoading(false);
        }
    };

    // Reset and fetch when search or tag changes
    useEffect(() => {
        setPage(1);
        setProjects([]);
        setHasMore(true);
        fetchProjects(1, search, tag);
    }, [search, tag]);

    // Fetch more when page changes (infinite scroll)
    useEffect(() => {
        if (page > 1) {
            fetchProjects(page, search, tag);
        }
    }, [page, search, tag]);

    return (
        <div className="container mx-auto px-6 py-12 pt-32">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight text-gray-900">
                    Browse the <span className="text-blue-600">Collection</span>
                </h1>
                <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                    Hand-picked launch videos from the most exciting new startups.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => {
                    if (projects.length === index + 1) {
                        return (
                            <div ref={lastProjectElementRef} key={project.id}>
                                <ProjectCard project={project} />
                            </div>
                        );
                    } else {
                        return (
                            <div key={project.id}>
                                <ProjectCard project={project} />
                            </div>
                        );
                    }
                })}
            </div>

            {loading && (
                <div className="flex justify-center items-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
            )}

            {!hasMore && projects.length > 0 && (
                <div className="text-center py-12 text-gray-400 font-medium">
                    You've reached the end of the list.
                </div>
            )}

            {!loading && projects.length === 0 && (
                <div className="text-center py-20">
                    <p className="text-gray-500 text-lg">No projects found matching your criteria.</p>
                </div>
            )}
        </div>
    );
};

export default Gallery;
