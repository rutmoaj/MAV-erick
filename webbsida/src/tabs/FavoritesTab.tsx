import type {AccountState} from "../hooks/useAccount.ts";
import {useEffect, useState} from "react";
import {getAllFavoriteTracks} from "../api/userServiceApi.ts";
import type {StandAloneTrack, TrackPlaylist} from "../util/types.ts";
import {fetchStandAloneTracks} from "../api/metadataProviderApi.ts";

type FavoritesTabProps = {
    account: AccountState,
    reportError: (e: string) => void,
    trackPlaylist: TrackPlaylist | null,
    setTrackPlaylist: (t: TrackPlaylist) => void
}


function FavoritesTab({account, reportError, trackPlaylist, setTrackPlaylist}: FavoritesTabProps) {

     if (!account.userInfo) {
         return <h1>You are not logged in!</h1>
     }

    const [favoriteTracks, setFavoriteTracks] = useState<StandAloneTrack[]>([]);

    useEffect(() => {
        if (!account.sessionId) return;

        getAllFavoriteTracks(account.sessionId)
            .then(ids => {
                if(!ids.length){
                    setFavoriteTracks([]);
                    return;
                }

                fetchStandAloneTracks(ids)
                    .then(setFavoriteTracks)
                    .catch(e => reportError(e.message))
            })
            .catch(e => reportError(e.message));
    }, [account.sessionId]);

    return (
        <div className="favorites-tab">
            <h1>{favoriteTracks.length > 0 ?
                `${account.userInfo?.username} has ${favoriteTracks.length} favorite tracks`
            : `${account.userInfo?.username} has no favorite tracks`}
            </h1>
            <div className="results">
                {favoriteTracks.map((track, i) =>
                    <div key={track.hashId} className="favorite-track">
                        <p style={{color: trackPlaylist && trackPlaylist.currentIndex === i && trackPlaylist.album === "favorites" ? "green" : "white"}}
                           onClick={() => setTrackPlaylist({
                               albumId: 6,
                               coverUrl: "ffff",
                               artist: "favorites",
                               album: "favorites",
                               tracks: favoriteTracks,
                               currentIndex: i,
                           })}>{track.hashId}</p>
                    </div>
                )}
            </div>
        </div>


    )

}

export default FavoritesTab;