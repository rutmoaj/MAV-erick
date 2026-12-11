import type {TrackPlaylist} from "../util/types.ts";
import ResultsList from "../components/ResultsList.tsx";
import type {FavoritesState} from "../hooks/useFavorites.ts";
import {useRecommended} from "../hooks/useRecommended.ts";

type RecommendedProps = {
    trackPlaylist: TrackPlaylist | null;
    setTrackPlaylist: (pl: TrackPlaylist) => void;
    favorites: FavoritesState;
    reportError: (e: string) => void;
}

function RecommendedTab({reportError, trackPlaylist, setTrackPlaylist, favorites}:RecommendedProps) {

    const {
        albums,
        loading,
    } = useRecommended(reportError);

    return (
        <div className="search-tab">
            <h2 className="tab-title">Feast your eyes on some of the most superior albums known to man</h2>
            <div className="results">
                {!loading ?
                    <ResultsList
                        albums={albums}
                        trackPlaylist={trackPlaylist}
                        setTrackPlaylist={setTrackPlaylist}
                        favorites={favorites}
                    />
                    : <p>Loading...</p>}
            </div>
        </div>
    )

}

export default RecommendedTab;