import type {StandAloneTrack, TrackPlaylist} from "../util/types.ts";
import {fetchStandAloneTracks} from "../api/metadataProviderApi.ts";
import {getAllFavoriteTracks} from "../api/userServiceApi.ts";
import {useEffect, useState} from "react";

export function useFavoritesTab(
    sessionId: string | null,
    favorites: string[],
    setTrackPlaylist: (t: TrackPlaylist) => void,
    reportError: (s: string) => void
) {

    const [favoriteTracks, setFavoriteTracks] = useState<StandAloneTrack[]>([]);
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        if (!sessionId) return;

        async function getFavorites(sessionId: string) {
            const ids = await getAllFavoriteTracks(sessionId)
            if (!ids.length) {
                return [];
            }
            return fetchStandAloneTracks(ids);
        }

        setLoading(true);
        getFavorites(sessionId)
            .then(setFavoriteTracks)
            .catch(e => reportError(e.message))
            .finally(() => setLoading(false));

    }, [sessionId, favorites]);

    function selectTrack(track: StandAloneTrack, index: number) {
        setTrackPlaylist({
            albumId: -1,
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
        selectTrack
    }

}