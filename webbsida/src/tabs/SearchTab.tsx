import type {Album, TrackPlaylist} from "../util/types.ts";
import AlbumResult from "../components/AlbumResult.tsx";
import type {FavoritesState} from "../hooks/useFavorites.ts";
import {useSearch} from "../hooks/useSearch.ts";
import AlbumSearchBox from "../components/AlbumSearchBox.tsx";
import PageControls from "../components/PageControls.tsx";
import {useEffect, useRef} from "react";
import {FAKE_ALBUM} from "../util/generalUtils.ts";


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
        pageMetadata
    } = useSearch(reportError);

    const currentTrackId = trackPlaylist?.tracks[trackPlaylist.currentIndex]?.hashId ?? null;
    const playingAlbumId = trackPlaylist?.albumId ?? null;
    const albums = results?.results ?? [];

    return (
        <div className="search-tab">
            <h1>Search</h1>
            <AlbumSearchBox search={search}/>
            <PageControls pageInfo={pageMetadata} nextPage={nextPage} prevPage={prevPage}/>

            <div className="results">
                {albums.length > 0
                    ? albums.map((album: Album) => (
                        <AlbumResult
                            key={album.id}
                            album={album}
                            selectedTrackId={album.id === playingAlbumId ? currentTrackId : null}
                            setTrackPlaylist={setTrackPlaylist}
                            favorites={favorites}
                        />
                    ))
                    : Array.from({ length: 30 }, (_, i) => (
                        <AlbumResult
                            key={i}
                            album={FAKE_ALBUM}
                            selectedTrackId={null}
                            setTrackPlaylist={setTrackPlaylist}
                            favorites={favorites}
                        />
                    ))}
            </div>
        </div>
    )

}

export default SearchTab;