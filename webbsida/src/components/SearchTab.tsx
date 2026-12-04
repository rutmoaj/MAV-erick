import type {Album, TrackPlaylist} from "../util/types.ts";
import {useEffect, useRef, useState} from "react";
import {convertTracksToAlbums} from "../util/trackToAlbum.ts";
import AlbumResult from "./AlbumResult.tsx";
import {useFavorites} from "../hooks/useFavorites.ts";

type SearchTabProps = {
    trackPlaylist: TrackPlaylist | null;
    setTrackPlaylist: (pl: TrackPlaylist) => void;
}

function SearchTab({trackPlaylist, setTrackPlaylist}: SearchTabProps) {

    const [albums, setAlbums] = useState<Album[]>([]);
    const [results, setResults] = useState<number[]>([]);
    const inputRef = useRef<HTMLInputElement>(null);

    const {
        favorites,
        toggleFavorite
    } = useFavorites();

    useEffect(() => {
        fetch("http://localhost:9000/metadata")
            .then(res => res.json())
            .then(data => {
                setAlbums(convertTracksToAlbums(data)
                    .sort((a, b) =>
                        a.artist.localeCompare(b.artist) ||
                        a.year.localeCompare(b.year) ||
                        a.title.localeCompare(b.title)))
                handleSearch(null)
            })
    }, [])

    useEffect(() => {
        setResults(Array.from({length: albums.length}, (_, i) => i))
    }, [albums]);

    function handleSearch(e: any) {
        if (e) {
            e.preventDefault();
        }
        setResults([])
        const q = (inputRef.current?.value ?? "").trim().toLowerCase();
        const matches: number[] = []
        for (let i = 0; i < albums.length; i++) {
            if (!q) {
                matches.push(i);
                continue;
            }
            const album = albums[i];
            if (album.title.toLowerCase().includes(q) ||
                album.artist.toLowerCase().includes(q) ||
                album.tracks.some(track => track.title.toLowerCase().includes(q))) {
                matches.push(i)
            }
        }
        setResults(matches);
    }

    const currentTrackId = trackPlaylist?.tracks[trackPlaylist.currentIndex]?.hashId ?? null;
    const playingAlbumId = trackPlaylist?.albumId ?? null;

    return (
        <div className="search-tab">
            <h1>Search</h1>
            <form onSubmit={e => handleSearch(e)}>
                <input
                    ref={inputRef}
                    style={{width: "300px", height: "20px", fontSize: "15px"}}
                    type="text"
                    placeholder="Search album, track, artist..."
                />
                <button type="submit">Search</button>
                <p>{results.length} results</p>
            </form>

            <div className="results">
                {results.map(i => albums[i]).map((album: Album) =>
                    <AlbumResult
                        key={album.id}
                        album={album}
                        selectedTrackId={album.id === playingAlbumId ? currentTrackId : null}
                        setTrackPlaylist={setTrackPlaylist}
                        favorites={favorites}
                        addToFavorites={toggleFavorite}
                    />
                )}
            </div>
        </div>
    )

}

export default SearchTab;