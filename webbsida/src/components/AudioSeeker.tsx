import {useState} from "react";

type AudioSeekerProps = {
    currentTime: number,
    changeCurrentTime: (newTime: number) => void,
    duration: number
}

function AudioSeeker({currentTime, changeCurrentTime, duration}: AudioSeekerProps) {

    // While dragging, show the thumb where the user put it and only seek on release.
    // Seeking on every onChange makes the audio stutter and lets timeupdate yank the thumb back.
    const [scrub, setScrub] = useState<number | null>(null);

    function commit() {
        if (scrub === null) return;
        changeCurrentTime(scrub);
        setScrub(null);
    }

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
                value={Math.min(scrub ?? currentTime, duration)}
                onChange={e => setScrub(Number(e.target.value))}
                onPointerUp={commit}
                onPointerCancel={commit}
                onKeyUp={commit}
                onBlur={commit}
            />
        </div>
    );

}

export default AudioSeeker;
