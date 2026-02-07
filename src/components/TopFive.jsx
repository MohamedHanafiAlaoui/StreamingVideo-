import { videos } from "../data/videos";
import { Link } from "react-router-dom";
import "../components/css/TopFive.css";

export default function TopFive() {
    const top5 = [...videos]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 5);

    return (
        <div className="topfive-container">
            <h2 className="topfive-title">Top 5</h2>

            <div className="topfive-grid">
                {top5.map((v) => (
                    <div key={v.id} className="topfive-card">
                        <div className="card-image-wrapper">
                            <img src={v.thumbnailUrl} alt={v.title} className="topfive-image" />
                            <div className="card-overlay">
                                <Link to={`/video/${v.id}`} className="details-btn">
                                    Show Details
                                </Link>
                            </div>
                        </div>

                        <p className="topfive-text">{v.title}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
