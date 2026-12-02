import type {Album, Track} from "../util/types.ts";
import {Fragment, useState} from "react";

type AlbumResultProps = {
    album: Album;
    setSelectedTrack: (selectedTrack: Track) => void;
}

function albumIsMultiDisc(album: Album): boolean {
    return album.tracks.some(t => t.discNumber > 1);
}

function listTracks(tracks: Track[], setSelectedTrack: (selectedTrack: Track) => void) {
    return (
        <div className="album-tracks">
            {tracks.map(track =>
                <p onClick={() => setSelectedTrack(track)}>{track.trackNumber}. {track.title}</p>
            )}
        </div>
    );
}

function AlbumResult({album, setSelectedTrack}: AlbumResultProps) {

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
                <div className="multi-disc-track-panel">
                    <p>Disc {trackNumber}</p>
                    {listTracks(tracks, setSelectedTrack)}
                </div>
            );
        }
        return listTracks(album.tracks, setSelectedTrack);
    }


    return (
        <div onClick={() => setTracksOpen(!tracksOpen)} className="album-box">
            <div className="album-introduction">

                <img className="album-cover" src={album.coverThumbnailUrl} alt={album.artist}/>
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

            <div className="album-tracks-container">
                {resolveTrackMenu()}
            </div>
        </div>
    )

}

export default AlbumResult;