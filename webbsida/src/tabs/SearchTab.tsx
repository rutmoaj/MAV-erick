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
        pageMetadata
    } = useSearch(reportError);


    const currentTrackId = trackPlaylist?.tracks[trackPlaylist.currentIndex]?.hashId ?? null;
    const playingAlbumId = trackPlaylist?.albumId ?? null;

    return (
        <div className="search-tab">
            <h1>Search</h1>
            <AlbumSearchBox search={search}/>

            <div className="page-control">
                <button onClick={() => prevPage()}>Previous page</button>
                <span>Page {pageMetadata.currentPage} of {pageMetadata.totalPages}</span>
                <button onClick={() => nextPage()}>Next page</button>
            </div>
            <div>
                <p>{pageMetadata.totalResults} results</p>
                <p>{(pageMetadata.currentPage - 1) * pageMetadata.pageSize + 1} - {Math.min(pageMetadata.currentPage * pageMetadata.pageSize, pageMetadata.totalResults)}</p>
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