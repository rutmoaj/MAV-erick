import SvgIcon from "./SvgIcon.tsx";
import playButton from "../../assets/play-icon.svg"
import pauseButton from "../../assets/pause-icon.svg"
import nextIcon from "../../assets/next-icon.svg"
import previousIcon from "../../assets/previous-icon.svg"
import lyricsIcon from "../../assets/lyrics-icon.svg"
import upIcon from "../../assets/up.svg";
import downIcon from "../../assets/down.svg"
import AudioSeeker from "./AudioSeeker.tsx";
import {useState} from "react";

function parseTime(time: number): string {
    const minutes = String(Math.round(Math.floor(time / 60)));
    const seconds = String(Math.round(time % 60));

    const minutesOut = minutes.length === 2 ? minutes : `0${minutes}`;
    const secondsOut = seconds.length === 2 ? seconds : `0${seconds}`;
    return `${minutesOut}:${secondsOut}`;
}

type AudioPlayerBarProps = {
    togglePause: () => void;
    isPlaying: boolean;
    currentTime: number,
    changeCurrentTime: (newTime: number) => void,
    duration: number
    toggleLyricsMode: (() => void) | null
    prevTrack : () => void;
    nextTrack : () => void;
}

function AudioPlayerBar({
                            togglePause,
                            isPlaying,
                            currentTime,
                            changeCurrentTime,
                            duration,
                            toggleLyricsMode,
                            prevTrack,
                            nextTrack
                        }: AudioPlayerBarProps) {

    const [visible, setVisible] = useState(true);

    return (
        <div className="audioplayer-bar-overlay">
            <div className="audioplayer-bar-container">

                <div className="hide-audioplayer-bar">
                    <SvgIcon icon={visible ? downIcon : upIcon} label={"show/hide"} onClick={() => setVisible(!visible)} />
                </div>

                <div className={`audioplayer-bar ${visible ? "" : "hidden"}`}>
                    <div className="top-bar">
                        <span className="time-indicator">{`${parseTime(currentTime)} / ${parseTime(duration)}`}</span>

                        <div className="audioplayer-controls">
                            <SvgIcon onClick={prevTrack} label={"toggle-pause"} icon={previousIcon}/>
                            <SvgIcon iconScale={1.5} onClick={() => togglePause()} label={"toggle-pause"}
                                     icon={isPlaying ? pauseButton : playButton}/>
                            <SvgIcon onClick={nextTrack} label={"toggle-pause"} icon={nextIcon}/>
                        </div>


                        <SvgIcon
                            onClick={toggleLyricsMode}
                            icon={lyricsIcon}
                            label={"lyrics"}
                            disabled={toggleLyricsMode === null}
                        />
                    </div>

                    <AudioSeeker duration={duration} currentTime={currentTime} changeCurrentTime={changeCurrentTime}/>
                </div>
            </div>
        </div>
    );

}

export default AudioPlayerBar;