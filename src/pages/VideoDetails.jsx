import { useParams } from "react-router-dom";
import { videos } from "../data/videos";
import useMyList from "../hooks/useMyList";
import Layout from "../components/Layout";
import VideoGrid from "../components/VideoGrid";
import "../pages/css/VideoDetails.css";

export default function VideoDetails() {
    const { id } = useParams();
    const { addToList } = useMyList();

    const video = videos.find((v) => v.id === Number(id));

    if (!video) return <h2 className="video-not-found">Vidéo introuvable</h2>;

    const similaires = videos
        .filter(
            (v) =>
                v.id !== video.id &&
                (v.category === video.category || v.type === video.type)
        )
        .slice(0, 8);

    return (
        <Layout
            hero={{
                title: video.title,
                description: video.description,
                duration: video.duration,
                releaseYear: video.releaseYear,
                type: video.type,
                category: video.category,
                rating: video.rating,
                image: video.thumbnailUrl
            }}
        >
            <div className="details-container">
                <h1 className="details-title">{video.title}</h1>

                <div className="details-trailer-center">
                    <div className="details-trailer-wrapper">
                        <iframe
                            className="details-trailer"
                            src={video.trailerUrl}
                            title="Bande-annonce YouTube"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>

                <button
                    onClick={() => addToList(video)}
                    className="details-btn"
                >
                    + Ajouter à ma liste
                </button>

                {similaires.length > 0 && (
                    <div className="similaires-section">
                        <h2 className="similaires-title">Contenus similaires</h2>
                        <VideoGrid videos={similaires} />
                    </div>
                )}
            </div>
        </Layout>
    );
}
