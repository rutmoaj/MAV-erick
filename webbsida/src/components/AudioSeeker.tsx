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
                min="0"
                max={duration}
                value={currentTime}
                step="0.1"
                onChange={e =>
                    changeCurrentTime(Number(e.target.value))
                }
            />
        </div>
    );

}

export default AudioSeeker;