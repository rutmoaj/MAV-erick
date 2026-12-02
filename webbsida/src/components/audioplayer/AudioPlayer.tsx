import {useAudioPlayer} from "./hooks/useAudioPlayer.ts";
import AudioPlayerBar from "./AudioPlayerBar.tsx";
import LyricsPlayer from "../lyrics/LyricsPlayer.tsx";
import type {TrackPlaylist} from "../../util/types.ts";
import {useEffect, useState} from "react";

type AudioPlayerProps = {
    trackPlaylist: TrackPlaylist;
    nextTrack : () => void;
    prevTrack : () => void;
    disablePlaylist : () => void;
}

function AudioPlayer({trackPlaylist,nextTrack, prevTrack, disablePlaylist}: AudioPlayerProps) {

    const[lyricsOn, setLyricsOn] = useState<boolean>(false);
    const[lyrics, setLyrics] = useState<string | null>(null);

    // This is to simulate lyrics fetching from the API. The final Track object will not include lyrics
    useEffect(() => {
        setTimeout(() => {
            setLyrics(trackPlaylist.tracks[trackPlaylist.currentIndex].lyrics)
        }, 1000);

        return () => {setLyrics(null)}
    },[trackPlaylist]);

    const {
        currentTime,
        duration,
        isPlaying,
        changeCurrentTime,
        togglePause
    } = useAudioPlayer(trackPlaylist, nextTrack, disablePlaylist);

    return (
        <>
            <AudioPlayerBar
                changeCurrentTime={changeCurrentTime}
                duration={duration}
                currentTime={currentTime}
                toggleLyricsMode={lyrics ? () => setLyricsOn(!lyricsOn) : null}
                isPlaying={isPlaying}
                togglePause={togglePause}
                nextTrack={nextTrack}
                prevTrack={prevTrack}
            />
            {
                lyricsOn && lyrics &&
                <LyricsPlayer
                    lyrics={lyrics}
                    imageSrc={trackPlaylist.tracks.length ? trackPlaylist.tracks[0].coverUrl : "#"}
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

