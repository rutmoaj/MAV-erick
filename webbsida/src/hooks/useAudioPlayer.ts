import {useEffect, useRef, useState} from "react";
import type {TrackPlaylist} from "../util/types.ts";


export function useAudioPlayer(trackPlaylist: TrackPlaylist, nextTrack: () => void, disablePlaylist: () => void) {
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const [currentTime, setCurrentTime] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [duration, setDuration] = useState(0);

    useEffect(() => {
        if (!trackPlaylist || !trackPlaylist.tracks.length) return;

        const audio = new Audio(trackPlaylist.tracks[trackPlaylist.currentIndex].fileUrl);
        audioRef.current = audio;

        audio.addEventListener("timeupdate", () => {
            setCurrentTime(audio.currentTime);
        });

        audio.addEventListener("loadedmetadata", () => {
            setDuration(audio.duration);
        });

        audio.addEventListener("play", () => {
            setIsPlaying(true);
        });

        audio.addEventListener("pause", () => {
            setIsPlaying(false);
        });

        audio.addEventListener("ended", () => {
            if (trackPlaylist.currentIndex >= trackPlaylist.tracks.length - 1) {
                disablePlaylist();
            } else {
                nextTrack();
            }

        });

        audio.play().catch(() => console.error());

        return () => {
            audio.pause();
            audio.removeAttribute("src");
            audio.load();
            audioRef.current = null;
        };
    }, [trackPlaylist]);

    function changeCurrentTime(newTime: number) {
        const audio = audioRef.current;

        if (!audio || newTime < 0 || newTime > audio.duration) {
            return;
        }

        audio.currentTime = newTime;
    }

    function togglePause() {
        const audio = audioRef.current;
        if (!audio) return;

        if (audio.paused) {
            audio.play().catch(console.error);
        } else {
            audio.pause();
        }
    }

    function toggleMute() {
        const audio = audioRef.current;
        if (!audio) return;
        audio.muted = !audio.muted;
    }

    function isMuted():boolean {
        const audio = audioRef.current;
        if (!audio) return false;
        return audio.muted;
    }

    return {
        currentTime,
        duration,
        isPlaying,
        changeCurrentTime,
        togglePause,
        toggleMute,
        isMuted
    };
}