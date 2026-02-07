import "../components/css/Layout.css";

export default function Layout({ children, hero }) {
    return (
        <div className="layout-container">

            {hero && (
                <div className="hero-section">

                    <img
                        src={hero.image}
                        alt={hero.title}
                        className="hero-image"
                    />

                    <div className="hero-overlay"></div>

                    <div className="hero-text">
                        <h1>{hero.title}</h1>

                        <p className="hero-description">{hero.description}</p>

                        <p className="hero-meta">
                            <i className="fa-solid fa-film"></i> {hero.releaseYear}
                            &nbsp;•&nbsp;
                            <i className="fa-regular fa-clock"></i> {hero.duration} min
                            &nbsp;•&nbsp;
                            <i className="fa-solid fa-star"></i> {hero.rating}
                            &nbsp;•&nbsp;
                            <i className="fa-solid fa-tags"></i> {hero.category}
                        </p>
                    </div>
                </div>
            )}

            <div className="layout-content">
                {children}
            </div>
        </div>
    );
}
