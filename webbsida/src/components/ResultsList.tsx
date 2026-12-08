import type {Album, TrackPlaylist} from "../util/types.ts";
import type {FavoritesState} from "../hooks/useFavorites.ts";
import AlbumResult from "./AlbumResult.tsx";

type ResultsProps = {
    albums: Album[],
    trackPlaylist: TrackPlaylist | null,
    setTrackPlaylist: (pl: TrackPlaylist) => void,
    favorites: FavoritesState,
}

function ResultsList({albums, trackPlaylist, setTrackPlaylist, favorites}:ResultsProps) {

    const currentTrackId = trackPlaylist?.tracks[trackPlaylist.currentIndex]?.hashId ?? null;
    const playingAlbumId = trackPlaylist?.albumId ?? null;

    return albums.map((album: Album) => (
        <AlbumResult
            key={album.id}
            album={album}
            selectedTrackId={album.id === playingAlbumId ? currentTrackId : null}
            setTrackPlaylist={setTrackPlaylist}
            favorites={favorites}
        />
    ))
}

export default ResultsList;