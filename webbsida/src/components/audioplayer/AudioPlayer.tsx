import {useAudioPlayer} from "./hooks/useAudioPlayer.ts";
import AudioPlayerBar from "./AudioPlayerBar.tsx";
import LyricsPlayer from "../lyrics/LyricsPlayer.tsx";
import type {Track} from "../../util/types.ts";
import {useState} from "react";

type AudioPlayerProps = {
    selectedTrack: Track;
}

function AudioPlayer({selectedTrack}: AudioPlayerProps) {

    const[lyricsOn, setLyricsOn] = useState<boolean>(false);

    const {
        currentTime,
        duration,
        isPlaying,
        changeCurrentTime,
        togglePause
    } = useAudioPlayer(selectedTrack);

    return (
        <>
            <AudioPlayerBar
                changeCurrentTime={changeCurrentTime}
                duration={duration}
                currentTime={currentTime}
                toggleLyricsMode={setLyricsOn ? () => setLyricsOn(!lyricsOn) : null}
                isPlaying={isPlaying}
                togglePause={togglePause}
            />
            {
                lyricsOn && setLyricsOn &&
                <LyricsPlayer
                    lyrics={selectedTrack.lyrics}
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

