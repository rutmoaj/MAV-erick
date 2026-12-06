import SvgIcon from "./SvgIcon.tsx";
import playButton from "../assets/play-icon.svg"
import pauseButton from "../assets/pause-icon.svg"
import nextIcon from "../assets/next-icon.svg"
import previousIcon from "../assets/previous-icon.svg"
import lyricsIcon from "../assets/lyrics-icon.svg"
import upIcon from "../assets/up.svg";
import downIcon from "../assets/down.svg"
import shuffleIcon from "../assets/shuffle.svg"
import stopIcon from "../assets/stop.svg"
import downloadIcon from "../assets/download.svg"
import speaker from "../assets/speaker.svg"
import speakerMuted from "../assets/speaker-muted.svg"
import AudioSeeker from "./AudioSeeker.tsx";
import {useState} from "react";
import {formatTime} from "../util/formatTime.ts";

type AudioPlayerBarProps = {
    togglePause: () => void;
    isPlaying: boolean;
    currentTime: number,
    changeCurrentTime: (newTime: number) => void,
    duration: number
    toggleLyricsMode: (() => void) | null
    lyricsOn: boolean
    prevTrack: () => void;
    nextTrack: () => void;
    shuffle: {
        shuffleOn: boolean,
        toggleShuffle: () => void,
    }
    disablePlaylist: () => void;
    downloadTrack: () => void;
    toggleMute: () => void;
    isMuted: () => boolean;
}

function AudioPlayerBar({
                            togglePause,
                            isPlaying,
                            currentTime,
                            changeCurrentTime,
                            duration,
                            toggleLyricsMode,
                            lyricsOn,
                            prevTrack,
                            nextTrack,
                            shuffle,
                            disablePlaylist,
                            downloadTrack,
                            toggleMute,
                            isMuted,
                        }: AudioPlayerBarProps) {

    const [visible, setVisible] = useState(true);

    return (
        <div className="audioplayer-bar-overlay">
            <div className="audioplayer-bar-container">

                <div className="hide-audioplayer-bar">
                    <SvgIcon icon={visible ? downIcon : upIcon} label={visible ? "hide player" : "show player"}
                             onClick={() => setVisible(!visible)}/>
                </div>

                <div className={`audioplayer-bar ${visible ? "" : "hidden"}`}>
                    <div className="top-bar">
                        <span className="time-indicator">{`${formatTime(currentTime)} / ${formatTime(duration)}`}</span>

                        <div className="audioplayer-controls">
                            <SvgIcon label={isMuted() ? "unmute" : "mute"} icon={isMuted() ? speakerMuted : speaker} onClick={toggleMute}/>
                            <SvgIcon iconScale={0.8} onClick={disablePlaylist} label={"stop"} icon={stopIcon}/>
                            <SvgIcon onClick={prevTrack} label={"previous"} icon={previousIcon}/>
                            <SvgIcon iconScale={1.5} onClick={() => togglePause()} label={isPlaying ? "pause" : "play"}
                                     icon={isPlaying ? pauseButton : playButton}/>
                            <SvgIcon onClick={nextTrack} label={"next"} icon={nextIcon}/>
                            <SvgIcon label={"shuffle"} icon={shuffleIcon} onClick={shuffle.toggleShuffle}
                                     active={shuffle.shuffleOn}/>
                            <SvgIcon label={"download"} icon={downloadIcon} onClick={downloadTrack}/>

                        </div>


                        <SvgIcon
                            onClick={toggleLyricsMode}
                            icon={lyricsIcon}
                            label={"lyrics"}
                            disabled={toggleLyricsMode === null}
                            active={lyricsOn}
                        />
                    </div>

                    <AudioSeeker duration={duration} currentTime={currentTime} changeCurrentTime={changeCurrentTime}/>
                </div>
            </div>
        </div>
    );

}

export default AudioPlayerBar;