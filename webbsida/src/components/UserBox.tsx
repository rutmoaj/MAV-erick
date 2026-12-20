import type {User} from "../tabs/UsersTab.tsx";
import {useState} from "react";
import type {TrackPlaylist} from "../util/types.ts";
import StandAloneTrackComp from "./StandAloneTrackComp.tsx";
import type {FavoritesState} from "../hooks/useFavorites.ts";
import {useUserBox} from "../hooks/useUserBox.ts";

function UserBox({user, trackPlaylist, setTrackPlaylist, reportError, favorites}: {
    user: User,
    reportError: (e: string) => void,
    trackPlaylist: TrackPlaylist | null,
    setTrackPlaylist: (t: TrackPlaylist) => void
    favorites: FavoritesState
}) {

    const [tracksOpen, setTracksOpen] = useState(false);

    const {
        error,
        favoriteTracks,
        selectTrack,
        loadTracks,
        loading
    } = useUserBox(user, setTrackPlaylist, reportError);

    function toggleTracks() {
        setTracksOpen(open => !open);
        if (!favoriteTracks.length) {
            loadTracks();
        }
    }


    function resolveMessage() {
        if (error) return error;
        if (loading) return "Loading...";
        if (!favoriteTracks.length) return "This user has no favorite tracks.";
        return ""
    }

    return (
        <div className="user-box">
            <div className="user-info clickable no-select">
                <p>{user.username} - {user.name} - {user.favouriteSongs.length} favorites
                    <span onClick={() => toggleTracks()}>{tracksOpen ? "↑" : "↓"}</span></p>
            </div>
            <div className={`open-menu ${tracksOpen ? "" : "hidden"}`}>
                <p>{resolveMessage()}</p>
                <div className={`results `}>
                    {favoriteTracks.map((track, i) =>
                        <div key={track.hashId} className="favorite-track">
                            <StandAloneTrackComp
                                track={track}
                                onClick={() => selectTrack(track, i)}
                                isPlaying={trackPlaylist && trackPlaylist.tracks[trackPlaylist.currentIndex].hashId === track.hashId || false}
                                isFavorited={favorites.favorites.includes(track.hashId)}
                                favorite={() => favorites.toggleFavorite(track.hashId)}
                                full={false}
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default UserBox;