import type {AccountState} from "../hooks/useAccount.ts";
import type {TrackPlaylist} from "../util/types.ts";
import StandAloneTrackComp from "../components/StandAloneTrackComp.tsx";
import type {FavoritesState} from "../hooks/useFavorites.ts";
import {useFavoritesTab} from "../hooks/useFavoritesTab.ts";

type FavoritesTabProps = {
    account: AccountState,
    reportError: (e: string) => void,
    trackPlaylist: TrackPlaylist | null,
    setTrackPlaylist: (t: TrackPlaylist) => void
    favorites: FavoritesState
}


function FavoritesTab({account, reportError, trackPlaylist, favorites, setTrackPlaylist}: FavoritesTabProps) {

    const {
        favoriteTracks,
        loading,
        selectTrack
    } = useFavoritesTab(account.sessionId, favorites.favorites, setTrackPlaylist, reportError);

    function resolveHeaderMessage() {
        if (!account.userInfo){
            return "Log in to see your favorites.";
        } else if (loading) {
            return "Loading...";
        } else if (favoriteTracks.length > 0) {
            return `You have ${favoriteTracks.length} favorite track${favoriteTracks.length > 1 ? "s" : ""}`;
        }
        return `You have no favorite tracks`;
    }

    return (
        <div className="favorites-tab">
            <h2 className="tab-title">{resolveHeaderMessage()}</h2>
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
