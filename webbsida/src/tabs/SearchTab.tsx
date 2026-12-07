import type {Album, TrackPlaylist} from "../util/types.ts";
import AlbumResult from "../components/AlbumResult.tsx";
import type {FavoritesState} from "../hooks/useFavorites.ts";
import {useSearch} from "../hooks/useSearch.ts";
import AlbumSearchBox from "../components/AlbumSearchBox.tsx";
import PageControls from "../components/PageControls.tsx";
import ResetDatabaseButton from "../components/ResetDatabaseButton.tsx";


type SearchTabProps = {
    trackPlaylist: TrackPlaylist | null;
    setTrackPlaylist: (pl: TrackPlaylist) => void;
    favorites: FavoritesState;
    reportError: (e: string) => void;
}

function SearchTab({trackPlaylist, setTrackPlaylist, favorites, reportError}: SearchTabProps) {


    const {
        results,
        search,
        prevPage,
        nextPage,
        pageMetadata,
        loading
    } = useSearch(reportError);

    const currentTrackId = trackPlaylist?.tracks[trackPlaylist.currentIndex]?.hashId ?? null;
    const playingAlbumId = trackPlaylist?.albumId ?? null;
    const albums = results?.results ?? [];

    return (
        <>
            <ResetDatabaseButton search={search} reportError={reportError}/>
            <div className="search-tab">
                <h2 className="search-title">Browse any album in the collection</h2>
                <AlbumSearchBox search={search}/>
                <PageControls pageInfo={pageMetadata} nextPage={nextPage} prevPage={prevPage}/>

                <div className="results">
                    {!loading
                        ? albums.map((album: Album) => (
                            <AlbumResult
                                key={album.id}
                                album={album}
                                selectedTrackId={album.id === playingAlbumId ? currentTrackId : null}
                                setTrackPlaylist={setTrackPlaylist}
                                favorites={favorites}
                            />
                        ))
                        : <p>Loading...</p>}
                </div>
            </div>
        </>

    )

}

export default SearchTab;