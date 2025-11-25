import React, { useState, useRef, useEffect } from 'react';

const FilterBar = ({ activeTags = [], onTagSelect, compact = false }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);
    const tags = ['DevTools', 'AI', 'Marketing', 'Design', 'Productivity', 'SaaS'];

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (tag) => {
        let newTags;
        if (activeTags.includes(tag)) {
            newTags = activeTags.filter(t => t !== tag);
        } else {
            newTags = [...activeTags, tag];
        }
        onTagSelect(newTags);
    };

    const clearAll = (e) => {
        e.stopPropagation();
        onTagSelect([]);
        setIsOpen(false);
    };

    const currentLabel = activeTags.length > 0
        ? `${activeTags.length} selected`
        : 'Filter';

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`flex items-center gap-2 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition-colors ${compact ? 'px-3 py-1.5 text-sm' : 'px-4 py-2'
                    } ${activeTags.length > 0 ? 'text-blue-600 border-blue-200 bg-blue-50' : 'text-gray-600'}`}
            >
                <span className="font-medium">{currentLabel}</span>

                {activeTags.length > 0 && (
                    <div
                        onClick={clearAll}
                        className="hover:bg-blue-100 rounded-full p-0.5 transition-colors"
                    >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </div>
                )}

                <svg
                    className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50 animate-fade-in-down">
                    {tags.map((tag) => (
                        <button
                            key={tag}
                            onClick={() => handleSelect(tag)}
                            className={`flex items-center justify-between w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${activeTags.includes(tag)
                                ? 'text-blue-600 font-medium bg-blue-50/50'
                                : 'text-gray-700'
                                }`}
                        >
                            {tag}
                            {activeTags.includes(tag) && (
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default FilterBar;
