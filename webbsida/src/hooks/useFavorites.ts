import {useState} from "react";
import {addTrackToFavorites, removeTrackFromFavorites} from "../api/userServiceApi.ts";

export function useFavorites(sessionId: string) {

    const [favorites, setFavorites] = useState<string[]>([]);

    function toggleFavorite(trackToToggle: string): void {
        if (favorites.includes(trackToToggle)) {
            removeFavorite(trackToToggle);
            return;
        }
        addFavorite(trackToToggle);
    }

    function addFavorite(trackToAdd: string): void {
        addTrackToFavorites(trackToAdd, sessionId)
            .then(success => {
                if (success) {
                    setFavorites(prev => prev.concat(trackToAdd));
                } else {
                    console.error("Unable to add track to favorites");
                }
            })
    }

    function removeFavorite(trackToRemove: string): void {
        removeTrackFromFavorites(trackToRemove, sessionId)
            .then(success => {
                if (success) {
                    setFavorites(prev => prev.filter(p => p !== trackToRemove));
                } else {
                    console.error("Unable to remove track from favorites");
                }
            })
    }

    return {
        favorites,
        toggleFavorite
    }
}