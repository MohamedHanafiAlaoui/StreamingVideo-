import useMyList from "../hooks/useMyList";
import VideoGrid from "../components/VideoGrid";
import "../pages/css/MyList.css";

export default function MaListe() {
    const { list, removeFromList } = useMyList();

    if (list.length === 0) {
        return <h2 className="liste-vide">Votre liste est vide</h2>;
    }

    return (
        <div className="ma-liste-container">
            <h2 className="ma-liste-titre">Ma Liste</h2>

            <VideoGrid videos={list} >

            <div className="boutons-suppression">
                {list.map((video) => (
                    <button
                        key={video.id}
                        onClick={() => removeFromList(video.id)}
                        className="btn-supprimer"
                    >
                        Supprimer {video.title}
                    </button>
                ))}
            </div>
            </VideoGrid>
        </div>
    );
}
