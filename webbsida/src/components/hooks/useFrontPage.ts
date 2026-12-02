import {useState} from "react";
import type {TrackPlaylist} from "../../util/types.ts";

export type Tab = "search" | "about";

export function useFrontPage() {
    //const tabs: Tab[] = ["search", "about"];
    const [currentTab] = useState<Tab>("search");
    const [trackPlaylist, setTrackPlaylist] = useState<TrackPlaylist | null>(null);

    function nextTrack() {
        if (!trackPlaylist || !trackPlaylist.tracks.length) {
            return;
        } else if (trackPlaylist.currentIndex >= trackPlaylist.tracks.length - 1) {
            return;
        }
        setTrackPlaylist(prev => {
            if (!prev){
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
            if (!prev){
                return null;
            }
            return {
                ...prev,
                currentIndex: prev.currentIndex - 1
            }
        });
    }

    function disablePlaylist() {
        setTrackPlaylist(null);
    }



    return {
        currentTab,
        //setCurrentTab,
        trackPlaylist,
        nextTrack,
        prevTrack,
        disablePlaylist,
        setTrackPlaylist
    }

}