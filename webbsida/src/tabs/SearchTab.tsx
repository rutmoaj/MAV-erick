import type {Album, TrackPlaylist} from "../util/types.ts";
import AlbumResult from "../components/AlbumResult.tsx";
import type {FavoritesState} from "../hooks/useFavorites.ts";
import {useSearch} from "../hooks/useSearch.ts";
import AlbumSearchBox from "../components/AlbumSearchBox.tsx";


type SearchTabProps = {
    trackPlaylist: TrackPlaylist | null;
    setTrackPlaylist: (pl: TrackPlaylist) => void;
    favorites: FavoritesState;
    reportError: (e:string) => void;
}

function SearchTab({trackPlaylist, setTrackPlaylist, favorites, reportError}: SearchTabProps) {

    const {
        results,
        search,
        prevPage,
        nextPage,
    } = useSearch(reportError);


    const currentTrackId = trackPlaylist?.tracks[trackPlaylist.currentIndex]?.hashId ?? null;
    const playingAlbumId = trackPlaylist?.albumId ?? null;

    return (
        <div className="search-tab">
            <h1>Search</h1>
            <AlbumSearchBox search={search}/>
            <div className="page-control">
                <button onClick={() => prevPage()}>Previous page</button>
                <span>Page {results?.page} of {results?.totalPages}</span>
                <button onClick={() => nextPage()}>Next page</button>
            </div>

            <div className="results">
                {results && results.results.map((album: Album) =>
                    <AlbumResult
                        key={album.id}
                        album={album}
                        selectedTrackId={album.id === playingAlbumId ? currentTrackId : null}
                        setTrackPlaylist={setTrackPlaylist}
                        favorites={favorites}
                    />
                )}
            </div>
        </div>
    )

}

export default SearchTab;