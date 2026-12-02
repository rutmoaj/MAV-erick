import type {Album, Track} from "../util/types.ts";
import {Fragment, useState} from "react";
import SvgIcon from "./audioplayer/SvgIcon.tsx";
import showIcon from "../assets/down.svg";
import hideIcon from "../assets/up.svg";

type AlbumResultProps = {
    album: Album;
    setSelectedTrack: (selectedTrack: Track) => void;
    selectedTrack: Track | null;
}

function albumIsMultiDisc(album: Album): boolean {
    return album.tracks.some(t => t.discNumber > 1);
}

function albumIsSelected(selectedTrack: Track | null, tracks: Track[]) {
    if (!selectedTrack) {
        return false;
    }
    return tracks.some(t => t.hashId === selectedTrack.hashId);
}

function listTracks(tracks: Track[], selectedTrack: Track | null, setSelectedTrack: (selectedTrack: Track) => void) {
    return (
        <div className="album-tracks">
            {tracks.map(track =>
                <p
                    key={track.hashId}
                    className={`no-select track-item ${selectedTrack && track.hashId === selectedTrack.hashId ? "selected" : ""}`}
                    onClick={() => setSelectedTrack(track)}>
                    {track.trackNumber}. {track.title}
                </p>
            )}
        </div>
    );
}

function AlbumResult({album, setSelectedTrack, selectedTrack}: AlbumResultProps) {

    const [tracksOpen, setTracksOpen] = useState(false);

    const tags: [string, string][] = [
        ["Artist", album.artist],
        ["Genre", album.genre],
        ["Year", album.year],
        ["Tracks", `${album.tracks.length} tracks`]
    ]


    function resolveTrackMenu() {
        if (albumIsMultiDisc(album)) {
            const tracksByDisc = album.tracks.reduce((groups, track) => {
                (groups[track.discNumber] ??= []).push(track);
                return groups;
            }, {} as Record<number, Track[]>);

            return Object.entries(tracksByDisc).map(([trackNumber, tracks]) =>
                <div key={trackNumber} className="multi-disc-track-panel">
                    <p style={{fontStyle:"italic"}}>Disc {trackNumber}</p>
                    {listTracks(tracks, selectedTrack, setSelectedTrack)}
                </div>
            );
        }
        return listTracks(album.tracks, selectedTrack, setSelectedTrack);
    }


    return (
        <div className="album-box">
            <div className="album-introduction">

                <img
                    className={`album-cover ${albumIsSelected(selectedTrack, album.tracks) ? "disc spinner disc-wrapper" : ""}`}
                    src={album.coverThumbnailUrl}
                    alt={album.artist}
                />
                <div className="album-metadata">
                    <h2>{album.title}</h2>
                    <dl>
                        {tags.map(([k, v]) => (
                            <Fragment key={k}>
                                <dt>{k}</dt>
                                <dd>{v}</dd>
                            </Fragment>
                        ))}
                    </dl>
                </div>

            </div>

            <div className="hide-icon-and-album-tracks-container">
                <div style={{textAlign: "center"}}>
                    <SvgIcon
                        label={"show/hide"}
                        icon={tracksOpen ? hideIcon : showIcon}
                        onClick={() => setTracksOpen(!tracksOpen)}/>
                </div>
                <div className={`album-tracks-container ${tracksOpen ? "" : "hidden"}`}>

                    {resolveTrackMenu()}
                </div>
            </div>

        </div>
    )

}

export default AlbumResult;