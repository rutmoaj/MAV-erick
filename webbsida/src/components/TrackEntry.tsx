import favoriteIcon from "../assets/favorite.svg";
import notFavoriteIcon from "../assets/not-favorite.svg";
import SvgIcon from "./SvgIcon.tsx";
import type {Track} from "../util/types.ts";
import {formatTime} from "../util/formatTime.ts";

type TrackEntryProps = {
    favorited: boolean;
    selected: boolean;
    whenClicked: () => void;
    track: Track;
    addToFavorites: (hashId: string) => void,
    isQueried: boolean,
    unQueryTrack: () => void,
}

function TrackEntry({favorited, selected, whenClicked, track, addToFavorites, isQueried, unQueryTrack}: TrackEntryProps) {

    function handleClick() {
        if(isQueried) {
            unQueryTrack();
        }
        whenClicked();
    }

    return (
        <div className="track-container">
            <div className={"favorite-icon" + (favorited ? "" : " not-favorited")}>
                <SvgIcon
                    label={favorited ? "unfavorite" : "favorite"}
                    icon={favorited ? favoriteIcon : notFavoriteIcon} onClick={() => addToFavorites(track.hashId)}
                    iconHeight={15}
                />
            </div>
            <div
                className={`track-item ${selected ? "selected" : ""}`}
                onClick={handleClick}
            >
                <p className={`no-select track-name ${isQueried && !selected ? "queried" : ""}`}>
                    {String(track.trackNumber).padStart(2, "0")}. {track.title}
                </p>
                <p className="track-length">
                    {formatTime(track.durationSeconds)}
                </p>
            </div>

        </div>
    )
}

export default TrackEntry;