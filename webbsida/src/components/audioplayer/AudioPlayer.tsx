import {useAudioPlayer} from "./hooks/useAudioPlayer.ts";
import AudioPlayerBar from "./AudioPlayerBar.tsx";
import LyricsPlayer from "../lyrics/LyricsPlayer.tsx";
import type {Track} from "../../util/types.ts";
import {useEffect, useState} from "react";

type AudioPlayerProps = {
    selectedTrack: Track;
    disableTrack: () => void;
}

function AudioPlayer({selectedTrack,disableTrack}: AudioPlayerProps) {

    const[lyricsOn, setLyricsOn] = useState<boolean>(false);
    const[lyrics, setLyrics] = useState<string | null>(null);

    // This is to simulate lyrics fetching from the API. The final Track object will not include lyrics
    useEffect(() => {
        setTimeout(() => {
            setLyrics(selectedTrack.lyrics)
        }, 1000);

        return () => {setLyrics(null)}
    },[selectedTrack]);

    const {
        currentTime,
        duration,
        isPlaying,
        changeCurrentTime,
        togglePause
    } = useAudioPlayer(selectedTrack, disableTrack);

    return (
        <>
            <AudioPlayerBar
                changeCurrentTime={changeCurrentTime}
                duration={duration}
                currentTime={currentTime}
                toggleLyricsMode={lyrics ? () => setLyricsOn(!lyricsOn) : null}
                isPlaying={isPlaying}
                togglePause={togglePause}
            />
            {
                lyricsOn && lyrics &&
                <LyricsPlayer
                    lyrics={lyrics}
                    imageSrc={selectedTrack.coverUrl}
                    currentTimeSeconds={currentTime}
                    setCurrentTimeSeconds={changeCurrentTime}
                    disableLyricsOverlay={() => setLyricsOn(false)}
                />
            }
        </>
    )
        ;
}

export default AudioPlayer;

