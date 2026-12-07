import ScrollDownLyrics from "./ScrollDownLyrics.tsx";
import {useMemo} from "react";
import {parseLyrics} from "../util/LyricsParser.ts";
import type {LyricRow} from "../util/types.ts";


type LyricsPlayerProps = {
    lyrics: string | null;
    loading: boolean;
    imageSrc: string;
    currentTimeSeconds: number;
    setCurrentTimeSeconds: (time: number) => void;
    disableLyricsOverlay: () => void,
}

function LyricsPlayer({
                          lyrics,
                          loading,
                          imageSrc,
                          currentTimeSeconds,
                          setCurrentTimeSeconds,
                          disableLyricsOverlay
                      }: LyricsPlayerProps) {

    const parsedLyrics: LyricRow[] | null = useMemo(() => {
        if (!lyrics) {
            return null;
        }
        try {
            return parseLyrics(lyrics)
        } catch (error) {
            return null;
        }
    }, [lyrics])


    const lyricsStyle = useMemo(() => {
        if (!imageSrc) {
            return {background: "black"};
        }
        return {
            background: `linear-gradient(rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0.9)), url(${JSON.stringify(imageSrc)}) center / cover no-repeat`
        }
    }, [imageSrc])

    function resolveLyricsScreen() {
        if (loading){
            return (<div className="no-timed-lyrics-text">
                <p style={{opacity: 0.2}}>Loading</p>
            </div>);
        } else if (!lyrics) {
            return (
                <div className="no-timed-lyrics-text">
                    <p>No lyrics for this track</p>
                </div>
            )
        } else if (!parsedLyrics) {
            return (
                <div className="no-timed-lyrics-text">
                    <pre>{lyrics}</pre>
                </div>
            )
        }
        return (
            <ScrollDownLyrics
                parsedLyrics={parsedLyrics}
                currentTimeSeconds={currentTimeSeconds}
                changeCurrentTime={setCurrentTimeSeconds}
            />);
    }


    return (
        <div className="lyrics-player-overlay" onClick={disableLyricsOverlay}>
            <div className="lyrics-player-panel" style={lyricsStyle} onClick={e => e.stopPropagation()}>
                <div className="lyrics-player">
                    {resolveLyricsScreen()}
                </div>
            </div>
        </div>
    )

}

export default LyricsPlayer;