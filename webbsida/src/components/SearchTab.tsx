import type {Album, Track} from "../util/types.ts";
import {useEffect, useState} from "react";
import {convertTracksToAlbums} from "../util/trackToAlbum.ts";
import AlbumResult from "./AlbumResult.tsx";

type SearchTabProps = {
    setSelectedTrack: (track: Track) => void;
    selectedTrack: Track | null;
}

function SearchTab({setSelectedTrack, selectedTrack}: SearchTabProps) {

    const [albums, setAlbums] = useState<Album[]>([]);

    useEffect(() => {
        fetch("http://localhost:9000/metadata")
            .then(res => res.json())
            .then(data => {
                setAlbums(convertTracksToAlbums(data).sort((a,b) => a.artist.localeCompare(b.artist)));
            })
    }, [])

    return (
        <div className="search-tab">
            <h1>{albums.length} Albums!</h1>
            <div className="results">
                {albums.map((album: Album, index: number) =>
                    <AlbumResult key={index} album={album} setSelectedTrack={setSelectedTrack} selectedTrack={selectedTrack}/>
                )}
            </div>
        </div>
    )

}

export default SearchTab;