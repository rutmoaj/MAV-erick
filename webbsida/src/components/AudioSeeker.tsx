import {useState} from "react";

type AudioSeekerProps = {
    currentTime: number,
    changeCurrentTime: (newTime: number) => void,
    duration: number
}

function AudioSeeker({currentTime, changeCurrentTime, duration}: AudioSeekerProps) {

    return (
        <div className="audio-seeker">
            <input
                className="audio-seeker-range"
                type="range"
                aria-label="Seek"
                min={0}
                max={duration}
                step={0.1}
                disabled={!duration}
                value={Math.min(currentTime, duration)}
                onChange={e => changeCurrentTime(Number(e.target.value))}
            />
        </div>
    );

}

export default AudioSeeker;
