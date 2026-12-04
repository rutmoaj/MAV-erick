import favoriteIcon from "../assets/favorite.svg";
import notFavoriteIcon from "../assets/not-favorite.svg";
import SvgIcon from "./SvgIcon.tsx";
import type {Track} from "../util/types.ts";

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
            <p
               className={`no-select track-item ${selected ? "selected" : ""}`}
               onClick={whenClicked}>
                {String(track.trackNumber).padStart(2,"0")}. {track.title}
            </p>
        </div>
    )
}

export default TrackEntry;