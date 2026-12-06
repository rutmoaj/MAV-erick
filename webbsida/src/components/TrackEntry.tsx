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
    addToFavorites: (hashId: string) => void
}

function TrackEntry({favorited, selected, whenClicked, track, addToFavorites}: TrackEntryProps) {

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
                className={`track-name-length track-item ${selected ? "selected" : ""}`}
                onClick={whenClicked}
            >
                <p className={`no-select track-name`}>
                    {String(track.trackNumber).padStart(2, "0")}. {track.title}
                </p>
                <p>
                    {formatTime(track.durationSeconds)}
                </p>
            </div>

        </div>
    )
}

export default TrackEntry;