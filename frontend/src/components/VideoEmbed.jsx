import React from 'react';

const VideoEmbed = ({ url, title }) => {


    let embedUrl = null;
    let type = 'unknown';

    if (url.includes('youtube.com') || url.includes('youtu.be')) {
        type = 'youtube';
        const videoId = url.split('v=')[1]?.split('&')[0] || url.split('/').pop();
        embedUrl = `https://www.youtube.com/embed/${videoId}`;
    } else if (url.includes('x.com') || url.includes('twitter.com')) {
        type = 'x';
        // X embedding usually requires a script or specific library, 
        // for MVP we might use a simple blockquote if we don't want a heavy library,
        // but react-twitter-embed is better. For now, let's try a simple iframe approach if possible 
        // or just the blockquote as specified in MVP.md.
        // MVP.md says: <blockquote class="twitter-tweet">...</blockquote>
        // We need to inject the script tag in useEffect.
    } else if (url.includes('vimeo.com')) {
        type = 'vimeo';
        const videoId = url.split('/').pop();
        embedUrl = `https://player.vimeo.com/video/${videoId}`;
    } else if (url.includes('loom.com')) {
        type = 'loom';
        const videoId = url.split('/share/')[1]?.split('?')[0];
        if (videoId) {
            embedUrl = `https://www.loom.com/embed/${videoId}`;
        }
    }

    React.useEffect(() => {
        if (type === 'x') {
            const script = document.createElement("script");
            script.src = "https://platform.twitter.com/widgets.js";
            script.async = true;
            document.body.appendChild(script);
            return () => {
                document.body.removeChild(script);
            };
        }
    }, [type]);

    if (!url) return null;

    if (type === 'x') {
        return (
            <div className="flex justify-center my-4">
                <blockquote className="twitter-tweet" data-theme="dark">
                    <a href={url}></a>
                </blockquote>
            </div>
        );
    }

    if (embedUrl) {
        return (
            <div className="aspect-video w-full rounded-lg overflow-hidden shadow-lg bg-black">
                <iframe
                    src={embedUrl}
                    title={title || "Video player"}
                    className="w-full h-full"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            </div>
        );
    }

    return (
        <div className="p-4 bg-gray-100 rounded text-center text-gray-500">
            <p>Video format not supported or invalid URL.</p>
            <a href={url} target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">Watch on source</a>
        </div>
    );
};

export default VideoEmbed;
