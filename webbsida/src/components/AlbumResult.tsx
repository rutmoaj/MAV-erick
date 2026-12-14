import type {Album, Track, TrackPlaylist} from "../util/types.ts";
import {Fragment, memo, useEffect, useState} from "react";
import SvgIcon from "./SvgIcon.tsx";
import showIcon from "../assets/down.svg";
import hideIcon from "../assets/up.svg";
import fallbackCover from "../assets/fallback-album.png"
import TrackEntry from "./TrackEntry.tsx";
import type {FavoritesState} from "../hooks/useFavorites.ts";
import {useSearchParams} from "react-router-dom";

type AlbumResultProps = {
    album: Album;
    selectedTrackId: string | null;
    setTrackPlaylist: (pl: TrackPlaylist) => void;
    favorites: FavoritesState
}

function albumIsMultiDisc(album: Album): boolean {
    return album.tracks.some(t => t.discNumber > 1);
}

function queryMatchesTrack(query: string, trackTitle: string): boolean {
    if (!query) {
        return false;
    }
    return trackTitle.toLowerCase().includes(query.toLowerCase());
}

function createTrackPlaylist(album: Album, chosenTrack: Track): TrackPlaylist {
    const chosenTrackIndex = album.tracks.findIndex(t => t.hashId === chosenTrack.hashId);
    if (chosenTrackIndex === -1) {
        throw new Error(`No track found with id ${chosenTrack.hashId}`);
    }
    return {
        albumId: album.id,
        coverUrl: album.coverUrl,
        artist: album.artist,
        album: album.title,
        tracks: album.tracks,
        currentIndex: chosenTrackIndex,
    }

}

function AlbumResult({album, selectedTrackId, setTrackPlaylist, favorites}: AlbumResultProps) {
    const [searchParams, setSearchParams] = useSearchParams();
    const [cover, setCover] = useState(album.coverThumbnailUrl ?? fallbackCover);
    const [tracksOpen, setTracksOpen] = useState(false);
    const [tracksMounted, setTracksMounted] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        const query = searchParams.get("track") ?? "";
        if(query.length < 3){
            return;
        }
        setSearchQuery(query);
        setTracksMounted(true);
        setTracksOpen(true);
    }, [searchParams])

    function toggleTracks() {
        setTracksMounted(true);
        setTracksOpen(open => !open);
    }

    const tags: [string, string][] = [
        ["Artist", album.artist],
        ["Genre", album.genre],
        ["Year", album.year]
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
                    {listTracks(tracks)}
                </div>
            );
        }
        return listTracks(album.tracks);
    }

    function handleMetadataClick(key: string, value: string) {
        const next = new URLSearchParams();
        next.set(key.toLowerCase(), value);
        setSearchParams(next);
    }


    function listTracks(tracks: Track[]) {
        return (
            <div className="album-tracks">
                {tracks.map(track =>
                    <TrackEntry
                        key={track.hashId}
                        favorited={favorites.favorites.some(t => t === track.hashId)}
                        addToFavorites={favorites.toggleFavorite}
                        selected={track.hashId === selectedTrackId}
                        whenClicked={() => setTrackPlaylist(createTrackPlaylist(album, track))}
                        track={track}
                        isQueried={queryMatchesTrack(searchQuery, track.title)}
                        unQueryTrack={() => setSearchQuery("")}
                    />
                )}
            </div>
        );
    }

    return (
        <div className="album-box">
            <div className="album-introduction">
                <div className={`disc-container ${selectedTrackId !== null ? "selected" : ""}`}>
                    <div className="spinner">
                        <img
                            onClick={() => {
                                if (album.tracks.length && !selectedTrackId) {
                                    setTrackPlaylist(createTrackPlaylist(album, album.tracks[0]))
                                }
                            }}
                            className="album-cover disc"
                            src={cover !== "bad" ? cover : fallbackCover}
                            alt={album.artist}
                            onError={() => setCover(fallbackCover)}
                        />
                    </div>
                </div>
                <div className="album-metadata">
                    <h2>{album.title}</h2>
                    <dl>
                        {tags.map(([k, v]) => (
                            <Fragment key={k}>
                                <dt>{k}</dt>
                                <dd>
                                    <span className="metadata-click"
                                          onClick={() => handleMetadataClick(k, v)}>{v}</span>
                                </dd>
                            </Fragment>
                        ))}
                        <dt>Tracks</dt>
                        <dd>{album.tracks.length} tracks</dd>
                    </dl>
                </div>

            </div>

            <div className="hide-icon-and-album-tracks-container">
                <div style={{textAlign: "center"}}>
                    <SvgIcon
                        label={"show/hide"}
                        icon={tracksOpen ? hideIcon : showIcon}
                        onClick={toggleTracks}/>
                </div>
                <div className={`album-tracks-container ${tracksOpen ? "" : "hidden"}`}>
                    {tracksMounted && resolveTrackMenu()}
                </div>
            </div>

        </div>
    )

}

export default memo(AlbumResult);