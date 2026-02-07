import VideoCard from "./VideoCard";
import "../components/css/VideoGrid.css";

export default function VideoGrid({ videos }) {
    return (
        <div className="video-grid">
            {videos.map((v) => (
                <VideoCard key={v.id} video={v} />
            ))}
        </div>
    );
}
