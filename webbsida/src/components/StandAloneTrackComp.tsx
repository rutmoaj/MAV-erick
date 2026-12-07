import type {StandAloneTrack} from "../util/types.ts";
import fallbackCover from "../assets/fallback-album.png"
import {useState} from "react";
import SvgIcon from "./SvgIcon.tsx";
import playIcon from "../assets/play-icon.svg"
import note from "../assets/note.svg"
import favoriteIcon from "../assets/favorite.svg";
import notFavoriteIcon from "../assets/not-favorite.svg";

function StandAloneTrackComp({track, onClick, isPlaying, isFavorited, favorite }: {
    track: StandAloneTrack,
    onClick: () => void,
    isPlaying: boolean,
    isFavorited: boolean,
    favorite: () => void,
}) {

    const [cover, setCover] = useState<string>(track.coverThumbnailUrl ?? fallbackCover)


    return (
        <div className="stand-alone-track">
            <div className={`disc-container ${isPlaying ? "selected" : ""}`}>
                <div className="spinner">
                    <img
                        className="stand-alone-album-cover disc"
                        src={cover}
                        onError={() => setCover(fallbackCover)}
                        alt={track.title}
                        onClick={onClick}
                    />
                </div>
            </div>
            <div className="stand-alone-track-right-side">
                <div className="stand-alone-track-description">
                    <p className="stand-alone-track-title">{track.title}</p>
                    <p>{track.artist} - {track.genre}</p>
                    <p>{track.album}</p>
                </div>
                <div className="stand-alone-track-buttons">
                    <SvgIcon iconScale={0.8} label={isFavorited ? "unfavorite" : "favorite"} icon={isFavorited ? favoriteIcon : notFavoriteIcon} onClick={favorite}/>
                    <div className={isPlaying ? "floating" : ""}>
                    <SvgIcon label={"play"} icon={isPlaying ? note :playIcon} onClick={isPlaying ? null : onClick}/>
                    </div>
                </div>
            </div>


        </div>
    );

}

export default StandAloneTrackComp;