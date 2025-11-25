import React, { useState, useEffect } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import SearchBar from './SearchBar';
import FilterBar from './FilterBar';

const Navbar = () => {
    const location = useLocation();
    const [searchParams, setSearchParams] = useSearchParams();
    const [isScrolled, setIsScrolled] = useState(false);

    const isGallery = location.pathname === '/gallery';
    const currentSearch = searchParams.get('search') || '';
    const currentTagParam = searchParams.get('tag') || '';
    const currentTags = currentTagParam ? currentTagParam.split(',') : [];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearch = (value) => {
        const newParams = new URLSearchParams(searchParams);
        if (value) {
            newParams.set('search', value);
        } else {
            newParams.delete('search');
        }
        // Reset page to 1 on new search
        newParams.delete('page');
        setSearchParams(newParams);
    };

    const handleTagSelect = (tags) => {
        const newParams = new URLSearchParams(searchParams);
        if (tags && tags.length > 0) {
            newParams.set('tag', tags.join(','));
        } else {
            newParams.delete('tag');
        }
        // Reset page to 1 on new filter
        newParams.delete('page');
        setSearchParams(newParams);
    };

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
            <div className="container mx-auto px-6 flex flex-col md:flex-row gap-4 md:gap-0 justify-between items-center">
                <Link to="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 tracking-tight hover:opacity-80 transition-opacity shrink-0">
                    Launchly
                </Link>

                <div className="flex-1 flex justify-center items-center gap-4 mx-4">
                    {isGallery && (
                        <>
                            <div className="w-full max-w-md">
                                <SearchBar
                                    value={currentSearch}
                                    onChange={handleSearch}
                                    onSearch={() => { }}
                                    compact={true}
                                />
                            </div>
                            <FilterBar
                                activeTags={currentTags}
                                onTagSelect={handleTagSelect}
                                compact={true}
                            />
                        </>
                    )}
                </div>

                <nav className="flex gap-6 items-center hidden md:flex shrink-0">
                    <Link to="/gallery" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Gallery</Link>
                    <a
                        href="https://tally.so/r/jaeaYJ"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-gray-900 hover:bg-black text-white font-medium py-2 px-5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                    >
                        Submit Video
                    </a>
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
