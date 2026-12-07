import {useAudioPlayer} from "../hooks/useAudioPlayer.ts";
import AudioPlayerBar from "./AudioPlayerBar.tsx";
import LyricsPlayer from "./LyricsPlayer.tsx";
import type {TrackPlaylist} from "../util/types.ts";
import {useEffect, useState} from "react";

type AudioPlayerProps = {
    trackPlaylist: TrackPlaylist;
    nextTrack : () => void;
    prevTrack : () => void;
    randomTrack: () => void;
    disablePlaylist : () => void;
    downloadTrack : () => void;
}

function AudioPlayer({trackPlaylist,nextTrack, prevTrack, randomTrack, disablePlaylist, downloadTrack}: AudioPlayerProps) {

    const[lyricsOn, setLyricsOn] = useState<boolean>(false);
    const[lyrics, setLyrics] = useState<string | null>(null);
    const[shuffleOn, setShuffleOn] = useState<boolean>(false);

    function toggleShuffle() {
        setShuffleOn(!shuffleOn)
    }

    // This is to simulate lyrics fetching from the API. The final Track object will not include lyrics
    useEffect(() => {
        setTimeout(() => {
            const fetchedLyrics = trackPlaylist.tracks[trackPlaylist.currentIndex].lyrics;
            if(!fetchedLyrics){
                setLyricsOn(false);
            }
            setLyrics(fetchedLyrics);
        }, 1000);

        return () => {setLyrics(null)}
    },[trackPlaylist]);


    const {
        currentTime,
        duration,
        isPlaying,
        changeCurrentTime,
        togglePause,
        toggleMute,
        isMuted
    } = useAudioPlayer(trackPlaylist, shuffleOn ? randomTrack: nextTrack, shuffleOn ? randomTrack : disablePlaylist);

    return (
        <>
            <AudioPlayerBar
                changeCurrentTime={changeCurrentTime}
                duration={duration}
                currentTime={currentTime}
                lyricsOn={lyricsOn}
                toggleLyricsMode={lyrics ? () => setLyricsOn(!lyricsOn) : null}
                isPlaying={isPlaying}
                togglePause={togglePause}
                nextTrack={shuffleOn ? randomTrack :  nextTrack}
                prevTrack={prevTrack}
                shuffle={{shuffleOn, toggleShuffle}}
                disablePlaylist={disablePlaylist}
                downloadTrack={downloadTrack}
                toggleMute={toggleMute}
                isMuted={isMuted}
            />
            {
                lyricsOn && lyrics &&
                <LyricsPlayer
                    lyrics={lyrics}
                    imageSrc={trackPlaylist.tracks[trackPlaylist.currentIndex]?.coverUrl ?? ""}
                    currentTimeSeconds={currentTime}
                    setCurrentTimeSeconds={changeCurrentTime}
                    disableLyricsOverlay={() => setLyricsOn(false)}
                />
            }
        </>
    );
}

export default AudioPlayer;

