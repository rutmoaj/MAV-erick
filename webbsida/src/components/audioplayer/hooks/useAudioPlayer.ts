import { useEffect, useRef, useState } from "react";
import type {Track} from "../../../util/types.ts";


export function useAudioPlayer(selectedTrack: Track, disableTrack: () => void) {
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const [currentTime, setCurrentTime] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [duration, setDuration] = useState(0);

    useEffect(() => {
        if (!selectedTrack) return;

        const audio = new Audio(selectedTrack.fileUrl);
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
            setIsPlaying(false);
            disableTrack();
        });

        audio.play().catch(console.error);

        return () => {
            audio.pause();
            audio.src = "";
            audioRef.current = null;
        };
    }, [selectedTrack]);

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

    return {
        currentTime,
        duration,
        isPlaying,
        changeCurrentTime,
        togglePause,
    };
}