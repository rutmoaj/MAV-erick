import {extensionFromMime, randomInclusive, sanitizeFileName} from "../util/generalUtils.ts";
import {useState} from "react";
import type {TrackPlaylist} from "../util/types.ts";

export interface UsePlaylistReturn {
    trackPlaylist: TrackPlaylist | null,
    nextTrack: () => void,
    prevTrack: () => void,
    randomTrack: () => void,
    disablePlaylist: () => void,
    setTrackPlaylist: (tpl: TrackPlaylist | null) => void,
    downloadTrack: () => void,
}

export function usePlaylist(): UsePlaylistReturn {

    const [trackPlaylist, setTrackPlaylist] = useState<TrackPlaylist | null>(null);

    function nextTrack() {
        if (!trackPlaylist || !trackPlaylist.tracks.length) {
            return;
        } else if (trackPlaylist.currentIndex >= trackPlaylist.tracks.length - 1) {
            return;
        }
        setTrackPlaylist(prev => {
            if (!prev) {
                return null;
            }
            return {
                ...prev,
                currentIndex: prev.currentIndex + 1
            }
        });
    }

    function prevTrack() {
        if (!trackPlaylist || !trackPlaylist.tracks.length) {
            return;
        } else if (trackPlaylist.currentIndex === 0) {
            return;
        }
        setTrackPlaylist(prev => {
            if (!prev) {
                return null;
            }
            return {
                ...prev,
                currentIndex: prev.currentIndex - 1
            }
        });
    }

    function randomTrack() {
        if (!trackPlaylist || !trackPlaylist.tracks.length) {
            return;
        }
        const max = trackPlaylist.tracks.length - 1;

        let randomIndex = randomInclusive(0, max - 1);
        if (randomIndex >= trackPlaylist.currentIndex) {
            randomIndex++;
        }

        setTrackPlaylist(prev => {
            if (!prev) {
                return null;
            }
            return {
                ...prev,
                currentIndex: randomIndex
            }
        });
    }

    function disablePlaylist() {
        setTrackPlaylist(null);
    }

    async function downloadTrack() {
        if(!trackPlaylist) return;

        const currentTrack = trackPlaylist.tracks[trackPlaylist.currentIndex];

        const response = await fetch(currentTrack.fileUrl);
        if (!response.ok) throw new Error(`Download failed: ${response.status}`);

        const ext = extensionFromMime(response.headers.get("Content-Type"));

        const blob = await response.blob();
        const objectUrl = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = objectUrl;
        a.download = `${sanitizeFileName(currentTrack.title)}.${ext}`;
        a.click();
        URL.revokeObjectURL(objectUrl);
    }


    return {
        trackPlaylist,
        nextTrack,
        prevTrack,
        randomTrack,
        disablePlaylist,
        setTrackPlaylist,
        downloadTrack
    }
}