import React from 'react';
import { Link } from 'react-router-dom';
import VideoEmbed from './VideoEmbed';

const ProjectCard = ({ project }) => {
    return (
        <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col h-full transform hover:-translate-y-1">
            <div className="relative aspect-video bg-gray-100 overflow-hidden">
                {/* We can use a thumbnail here if available, or just the video embed directly if performant enough. 
                    For better performance in infinite scroll, a thumbnail image that loads the video on click is better.
                    For now, we'll stick to the embed but maybe add a lazy load wrapper later if needed. 
                */}
                <div className="w-full h-full">
                    <VideoEmbed url={project.video_url} title={project.product_name} />
                </div>
            </div>

            <div className="p-5 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-3">
                    <h2 className="text-lg font-bold text-gray-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
                        <Link to={`/project/${project.id}`}>
                            {project.product_name}
                        </Link>
                    </h2>
                    <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                        {project.category}
                    </span>
                </div>

                <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-grow">
                    {project.pitch}
                </p>

                <div className="flex justify-between items-center pt-4 border-t border-gray-50 mt-auto">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-blue-400 to-indigo-500 flex items-center justify-center text-white text-xs font-bold">
                            {project.founder_name.charAt(0)}
                        </div>
                        <span className="text-xs text-gray-600 font-medium">{project.founder_name}</span>
                    </div>
                    <Link
                        to={`/project/${project.id}`}
                        className="text-base font-semibold text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-1"
                    >
                        View <span className="text-lg leading-none">→</span>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;
