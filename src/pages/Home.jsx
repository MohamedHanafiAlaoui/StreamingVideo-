import { useState } from "react";
import VideoGrid from "../components/VideoGrid";
import { videos as allVideos } from "../data/videos";
import TopFive from "../components/TopFive";
import "../pages/css/Home.css";

export default function Home() {
    const [search, setSearch] = useState("");
    const [typeFilter, setTypeFilter] = useState("ALL");
    const [sortBy, setSortBy] = useState("NONE");
    const [page, setPage] = useState(1);
    const itemsPerPage = 12;


    const filtered = allVideos
        .filter((v) => {
            const matchSearch = v.title.toLowerCase().includes(search.toLowerCase());
            const matchType = typeFilter === "ALL" || v.type === typeFilter;
            return matchSearch && matchType;
        })
        .sort((a, b) => {
            if (sortBy === "RECENT") return b.releaseYear - a.releaseYear;
            if (sortBy === "RATING") return b.rating - a.rating;
            if (sortBy === "POPULAR") return (b.views || 0) - (a.views || 0);
            return 0;
        });

    const totalPages = Math.ceil(filtered.length / itemsPerPage);
    const startIndex = (page - 1) * itemsPerPage;
    const paginated = filtered.slice(startIndex, startIndex + itemsPerPage);

    return (
        <div className="home-container">

            <TopFive />

            <div className="filters-container">
                <h2 className="catalog-title">Catalogue</h2>

                <input
                    className="search-input"
                    placeholder="Recherche..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setPage(1);
                    }}
                />

                <select
                    className="filter-select"
                    value={typeFilter}
                    onChange={(e) => {
                        setTypeFilter(e.target.value);
                        setPage(1);
                    }}
                >
                    <option value="ALL">ALL</option>
                    <option value="FILM">FILM</option>
                    <option value="SERIE">SERIE</option>
                    <option value="DOCUMENTAIRE">DOCUMENTAIRE</option>
                </select>

                <select
                    className="filter-select"
                    value={sortBy}
                    onChange={(e) => {
                        setSortBy(e.target.value);
                        setPage(1);
                    }}
                >
                    <option value="NONE">Aucun tri</option>
                    <option value="RECENT">Les plus récents</option>
                    <option value="RATING">Les mieux notés</option>
                    <option value="POPULAR">Les plus populaires</option>
                </select>
            </div>

            <VideoGrid videos={paginated} />

            <div className="pagination">
                <button
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                    className="pagination-btn"
                >
                    Précédent
                </button>

                <span className="pagination-info">
                    Page {page} / {totalPages}
                </span>

                <button
                    disabled={page === totalPages}
                    onClick={() => setPage(page + 1)}
                    className="pagination-btn"
                >
                    Suivant
                </button>
            </div>

        </div>
    );
}
