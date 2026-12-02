import {useEffect, useMemo, useRef} from "react";
import type {LyricRow} from "../utils/types.ts";


export function useLyricsPlayer(currentTime: number, lyrics: LyricRow[]) {
    const currentLyricsRef = useRef<HTMLSpanElement>(null);

    const activeIndex = useMemo(() => {
        if (!lyrics) {
            return -1;
        }

        for (let i = lyrics.length - 1; i >= 0; i--) {
            if (currentTime >= lyrics[i].timestamp) {
                return i
            }
        }
        return 0
    }, [currentTime, lyrics]);


    useEffect(() => {
        currentLyricsRef.current?.scrollIntoView({
            block: "center",
            behavior: "smooth"
        });

    }, [activeIndex]);

    return {
        activeIndex,
        currentLyricsRef,
    }
}