import { Link } from "react-router-dom";
import "../components/css/VideoCard.css";

export default function VideoCard({ video }) {
    return (
        <div className="video-card">
            <div className="video-image-wrapper">
                <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    className="video-image"
                />
            </div>

            <div className="video-info">
                <h3 className="video-title">{video.title}</h3>

                <p className="video-meta">
                    {video.category} • {video.releaseYear}
                </p>

                <Link to={`/video/${video.id}`} className="video-btn">
                    Details
                </Link>
            </div>
        </div>
    );
}
