import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-100 py-12 mt-auto">
            <div className="container mx-auto px-6 text-center">
                <p className="text-gray-500 text-sm">
                    &copy; {new Date().getFullYear()} Launchly. All rights reserved.
                </p>
                <div className="mt-4 flex justify-center gap-4">
                    <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors">Twitter</a>
                    <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors">GitHub</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
