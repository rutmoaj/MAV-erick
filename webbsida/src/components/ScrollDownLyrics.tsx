import type {LyricRow} from "./lyrics/utils/types.ts";
import {useLyricsPlayer} from "../hooks/useLyricsPlayer.ts";

type ScrollDownLyricsProps = {
    parsedLyrics: LyricRow[],
    currentTimeSeconds: number,
    changeCurrentTime: (timestamp: number) => void,
}

function ScrollDownLyrics({parsedLyrics,currentTimeSeconds, changeCurrentTime}: ScrollDownLyricsProps) {

    const {
        activeIndex,
        currentLyricsRef,
    } = useLyricsPlayer(currentTimeSeconds, parsedLyrics)

    function resolveRowPosition(index: number):string {
        if (index === activeIndex) {
            return "lyrics-row-active"
        } else if (Math.abs(index - activeIndex) === 1) {
            return "lyrics-row-one-apart"
        } else if (Math.abs(index - activeIndex) === 2) {
            return "lyrics-row-two-apart"
        } else if (Math.abs(index - activeIndex) === 3) {
            return "lyrics-row-three-apart"
        }
        return "lyrics-row-inactive"
    }

    return (
        <div className="lyrics-container">
            {parsedLyrics.map((lyric, index) => (
                <span
                    key={index}
                    onClick={() => {
                        changeCurrentTime(lyric.timestamp)
                    }}
                    ref={index === activeIndex ? currentLyricsRef : undefined}
                    className={`no-select lyrics-row ${resolveRowPosition(index)} ${!lyric.text && "lyrics-row-empty"}`}>
                        {lyric.text.length ? lyric.text : ""}
                    </span>
            ))}
        </div>
    )

}

export default ScrollDownLyrics;