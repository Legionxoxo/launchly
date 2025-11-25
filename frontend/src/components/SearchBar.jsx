import React from 'react';

const SearchBar = ({ value, onChange, onSearch, compact = false }) => {
    return (
        <div className={`relative w-full ${compact ? 'mb-0' : 'max-w-md mx-auto mb-8'}`}>
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
            </div>
            <input
                type="text"
                className={`block w-full pl-9 pr-3 ${compact ? 'py-2 text-sm' : 'py-3'} border border-gray-200 rounded-xl leading-5 bg-gray-50/50 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-200`}
                placeholder="Search..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && onSearch()}
            />
        </div>
    );
};

export default SearchBar;
