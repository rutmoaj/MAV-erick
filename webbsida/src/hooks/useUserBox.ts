import type {StandAloneTrack, TrackPlaylist} from "../util/types.ts";
import {fetchStandAloneTracks} from "../api/metadataProviderApi.ts";
import {getAllFavoriteTracksByUsername} from "../api/userServiceApi.ts";
import {useState} from "react";
import type {User} from "../tabs/UsersTab.tsx";

export function useUserBox(user: User, setTrackPlaylist: (t: TrackPlaylist) => void, reportError: (s: string) => void) {

    const [loading, setLoading] = useState(true);
    const [favoriteTracks, setFavoriteTracks] = useState<StandAloneTrack[]>([]);
    const [error, setError] = useState<string | null>(null);

    function loadTracks(){
        async function getFavorites(username: string) {
            const ids = await getAllFavoriteTracksByUsername(username)
            if (!ids.length) {
                return [];
            }
            return fetchStandAloneTracks(ids);
        }

        setLoading(true);
        getFavorites(user.username)
            .then(setFavoriteTracks)
            .catch(e => {
                setError(e.message)
                reportError(e.message);
            })
            .finally(() => setLoading(false));
    }

    function selectTrack(track: StandAloneTrack, index: number) {
        setTrackPlaylist({
            albumId: -2,
            coverUrl: track.coverUrl,
            artist: track.artist,
            album: track.album,
            tracks: favoriteTracks,
            currentIndex: index,
        })
    }

    return {
        favoriteTracks,
        loading,
        selectTrack,
        loadTracks,
        error
    }

}