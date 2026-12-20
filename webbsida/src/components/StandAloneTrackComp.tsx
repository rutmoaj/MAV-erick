import type {StandAloneTrack} from "../util/types.ts";
import fallbackCover from "../assets/fallback-album.png"
import {useState} from "react";
import SvgIcon from "./SvgIcon.tsx";
import playIcon from "../assets/play-icon.svg"
import note from "../assets/note.svg"
import favoriteIcon from "../assets/favorite.svg";
import notFavoriteIcon from "../assets/not-favorite.svg";
import {useNavigate} from "react-router-dom";

function StandAloneTrackComp({track, onClick, isPlaying, isFavorited, favorite, full=true }: {
    track: StandAloneTrack,
    onClick: () => void,
    isPlaying: boolean,
    isFavorited: boolean,
    favorite: () => void,
    full?: boolean,
}) {

    const [cover, setCover] = useState<string>(track.coverThumbnailUrl ?? fallbackCover)
    const navigate = useNavigate();

    return (
        <div className={`stand-alone-track ${!full ? "small" : ""}`}>
            {full ?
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
                </div> :
                <img
                    className="small-album-cover"
                    src={cover}
                    onError={() => setCover(fallbackCover)}
                    alt={track.title}
                    onClick={onClick}
                />
            }

            <div className="stand-alone-track-right-side">
                <div className={`stand-alone-track-description ${!full ? "small" : ""}`}>
                    <p className={`stand-alone-track-title ${!full ? "small" : ""}`}>{track.title}</p>
                    <p>
                        <span className="metadata-click" onClick={() => navigate(`/search?artist=${track.artist}`)}>{track.artist}</span>
                        <span>{" - "}</span>
                        <span className="metadata-click" onClick={() => navigate(`/search?genre=${track.genre}`)}>{track.genre}</span>
                    </p>
                    <p className="metadata-click" onClick={() => navigate(`/search?album=${track.album}`)}>{track.album}</p>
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