import type {AccountState} from "../hooks/useAccount.ts";
import {useEffect, useState} from "react";
import {getAllFavoriteTracks} from "../api/userServiceApi.ts";
import type {StandAloneTrack, TrackPlaylist} from "../util/types.ts";
import {fetchStandAloneTracks} from "../api/metadataProviderApi.ts";
import StandAloneTrackComp from "../components/StandAloneTrackComp.tsx";
import type {FavoritesState} from "../hooks/useFavorites.ts";

type FavoritesTabProps = {
    account: AccountState,
    reportError: (e: string) => void,
    trackPlaylist: TrackPlaylist | null,
    setTrackPlaylist: (t: TrackPlaylist) => void
    favorites: FavoritesState
}


function FavoritesTab({account, reportError, trackPlaylist, favorites, setTrackPlaylist}: FavoritesTabProps) {

    if (!account.userInfo) {
        return <h2 className="tab-title">Log in to see your favorites.</h2>
    }

    const [favoriteTracks, setFavoriteTracks] = useState<StandAloneTrack[]>([]);

    useEffect(() => {
        if (!account.sessionId) return;

        getAllFavoriteTracks(account.sessionId)
            .then(ids => {
                if (!ids.length) {
                    setFavoriteTracks([]);
                    return;
                }

                fetchStandAloneTracks(ids)
                    .then(setFavoriteTracks)
                    .catch(e => reportError(e.message))
            })
            .catch(e => reportError(e.message));
    }, [account.sessionId, favorites.favorites]);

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

    return (
        <div className="favorites-tab">
            <h2>{favoriteTracks.length > 0 ?
                `You have ${favoriteTracks.length} favorite track${favoriteTracks.length > 1 ? "s" : ""}`
                : `You have no favorite tracks`}
            </h2>
            <div className="results">
                {favoriteTracks.map((track, i) =>
                    <div key={track.hashId} className="favorite-track">
                        <StandAloneTrackComp
                            track={track}
                            onClick={() => selectTrack(track, i)}
                            isPlaying={trackPlaylist && trackPlaylist.tracks[trackPlaylist.currentIndex].hashId === track.hashId || false}
                            isFavorited={favorites.favorites.includes(track.hashId)}
                            favorite={() => favorites.toggleFavorite(track.hashId)}
                        />
                    </div>
                )}
            </div>
        </div>
    )

}

export default FavoritesTab;
