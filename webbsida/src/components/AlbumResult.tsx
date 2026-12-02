import type {Album, Track, TrackPlaylist} from "../util/types.ts";
import {Fragment, useState} from "react";
import SvgIcon from "./audioplayer/SvgIcon.tsx";
import showIcon from "../assets/down.svg";
import hideIcon from "../assets/up.svg";

type AlbumResultProps = {
    album: Album;
    trackPlaylist: TrackPlaylist | null;
    setTrackPlaylist: (pl: TrackPlaylist) => void;
}

function albumIsMultiDisc(album: Album): boolean {
    return album.tracks.some(t => t.discNumber > 1);
}

function albumIsSelected(trackPlaylist: TrackPlaylist | null, album: Album) {
    return trackPlaylist?.album === album.title;
}

function listTracks(album: Album, tracks: Track[], trackPlaylist: TrackPlaylist | null, setTrackPlaylist: (pl: TrackPlaylist) => void) {
    return (
        <div className="album-tracks">
            {tracks.map((track, index) =>
                <p
                    key={track.hashId}
                    className={`no-select track-item ${trackPlaylist && trackPlaylist.tracks[trackPlaylist.currentIndex].hashId === track.hashId ? "selected" : ""}`}
                    onClick={() => setTrackPlaylist(createTrackPlaylist(album, track))}>
                    {track.trackNumber}. {track.title}
                </p>
            )}
        </div>
    );
}


function createTrackPlaylist(album: Album, chosenTrack: Track): TrackPlaylist {
    const chosenTrackIndex = album.tracks.findIndex(t => t.hashId === chosenTrack.hashId);
    if (chosenTrackIndex === -1) {
        throw new Error(`No track found with id ${chosenTrack.hashId}`);
    }
    return {
        artist: album.artist,
        album: album.title,
        tracks: album.tracks,
        currentIndex: chosenTrackIndex
    }

}

function AlbumResult({album, trackPlaylist, setTrackPlaylist}: AlbumResultProps) {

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
                    <p style={{fontStyle: "italic"}}>Disc {trackNumber}</p>
                    {listTracks(album, tracks, trackPlaylist, setTrackPlaylist)}
                </div>
            );
        }
        return listTracks(album, album.tracks, trackPlaylist, setTrackPlaylist);
    }


    return (
        <div className="album-box">
            <div className="album-introduction">
                <div className={`disc-container ${albumIsSelected(trackPlaylist, album) ? "selected" : ""}`}>
                    <div className="spinner">
                        <img
                            onClick={() => album.tracks.length && setTrackPlaylist(createTrackPlaylist(album, album.tracks[0]))}
                            className="album-cover disc"
                            src={album.coverThumbnailUrl}
                            alt={album.artist}
                        />
                    </div>
                </div>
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