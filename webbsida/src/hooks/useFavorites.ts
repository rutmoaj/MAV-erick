import {useEffect, useState} from "react";
import {addTrackToFavorites, getAllFavoriteTracks, removeTrackFromFavorites} from "../api/userServiceApi.ts";

export type FavoritesState = {
    favorites: string[]
    toggleFavorite: (trackToToggle: string) => void
}

export function useFavorites(sessionId: string | null, reportError: (e:string) => void):FavoritesState {

    const [favorites, setFavorites] = useState<string[]>([]);

    useEffect(() => {
        if(!sessionId) return;

        getAllFavoriteTracks(sessionId)
            .then(tracks => setFavorites(tracks))
            .catch(e => reportError(e.message));
    }, [sessionId]);

    function toggleFavorite(trackToToggle: string): void {
        if(!sessionId){
            reportError("You are not logged in.");
            return;
        }
        if (favorites.includes(trackToToggle)) {
            removeFavorite(trackToToggle);
            return;
        }
        addFavorite(trackToToggle);
    }

    function addFavorite(trackToAdd: string): void {
        if(!sessionId) {
            return;
        }
        addTrackToFavorites(trackToAdd, sessionId)
            .then(() => setFavorites(prev => prev.concat(trackToAdd)))
            .catch(error => console.error("Unable to add track to favorites: " + error));
    }

    function removeFavorite(trackToRemove: string): void {
        if(!sessionId) {
            return;
        }
        removeTrackFromFavorites(trackToRemove, sessionId)
            .then(() => setFavorites(prev => prev.filter(p => p !== trackToRemove)))
            .catch(error => console.error("Unable to remove track from favorites: " + error));
    }

    return {
        favorites,
        toggleFavorite
    }
}