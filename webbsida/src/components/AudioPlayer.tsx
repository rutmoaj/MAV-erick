import {useAudioPlayer} from "../hooks/useAudioPlayer.ts";
import AudioPlayerBar from "./AudioPlayerBar.tsx";
import LyricsPlayer from "./LyricsPlayer.tsx";
import type {TrackPlaylist} from "../util/types.ts";
import {useEffect, useState} from "react";
import {fetchLyrics} from "../api/metadataProviderApi.ts";

type AudioPlayerProps = {
    trackPlaylist: TrackPlaylist;
    nextTrack : () => void;
    prevTrack : () => void;
    randomTrack: () => void;
    disablePlaylist : () => void;
    downloadTrack : () => void;
    reportError : (e:string) => void;
}

function AudioPlayer({trackPlaylist,nextTrack, prevTrack, randomTrack, disablePlaylist, downloadTrack, reportError}: AudioPlayerProps) {

    const[lyricsOn, setLyricsOn] = useState<boolean>(false);
    const[lyrics, setLyrics] = useState<string | null>(null);
    const[shuffleOn, setShuffleOn] = useState<boolean>(false);
    const[lyricsLoading, setLyricsLoading] = useState<boolean>(false);

    function toggleShuffle() {
        setShuffleOn(!shuffleOn)
    }

    useEffect(() => {
        setLyricsLoading(true);
        fetchLyrics(trackPlaylist.tracks[trackPlaylist.currentIndex].hashId)
            .then(setLyrics)
            .catch(e => {
                setLyrics(null);
                reportError(e.message)
            })
            .finally(() => setLyricsLoading(false));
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
                lyricsOn &&
                <LyricsPlayer
                    lyrics={lyrics}
                    loading={lyricsLoading}
                    imageSrc={trackPlaylist.tracks[trackPlaylist.currentIndex].coverUrl ?? trackPlaylist.coverUrl}
                    currentTimeSeconds={currentTime}
                    setCurrentTimeSeconds={changeCurrentTime}
                    disableLyricsOverlay={() => setLyricsOn(false)}
                />
            }
        </>
    );
}

export default AudioPlayer;

