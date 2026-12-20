import {useEffect, useState} from "react";
import {fetchAllUsers} from "../api/userServiceApi.ts";
import UserBox from "../components/UserBox.tsx";
import type {TrackPlaylist} from "../util/types.ts";
import type {FavoritesState} from "../hooks/useFavorites.ts";

export interface User {
    username: string;
    name: string;
    avatarUrl: string | null;
    favouriteSongs: string[];
}

function UsersTab({trackPlaylist, setTrackPlaylist, reportError, favorites}: {
    reportError: (e: string) => void,
    trackPlaylist: TrackPlaylist | null,
    setTrackPlaylist: (t: TrackPlaylist) => void
    favorites: FavoritesState
}) {

    const [users, setUsers] = useState<User[]>([]);

    useEffect(() => {
        fetchAllUsers()
            .then(setUsers)
            .catch(e => reportError(e.message));
    }, [])

    return (
        <div className="favorites-tab">
            {users.map((user) =>
                <UserBox
                    key={user.username}
                    user={user}
                    favorites={favorites}
                    setTrackPlaylist={setTrackPlaylist}
                    trackPlaylist={trackPlaylist}
                    reportError={reportError}
                />
            )}

        </div>
    );
}

export default UsersTab;