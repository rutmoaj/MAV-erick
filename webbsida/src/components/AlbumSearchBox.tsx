import {useRef} from "react";
import type {SubmitEvent} from "react";

const GENRES = [
    "Alternative",
    "Ambient",
    "Blues",
    "Classic Rock",
    "Comedy",
    "Country",
    "Doom Metal",
    "Electronic",
    "Folk",
    "Hard Rock",
    "Heavy Metal",
    "Jazz",
    "Metal",
    "Oldies",
    "Pop",
    "Power Metal",
    "Punk",
    "Soundtrack",
];

function AlbumSearchBox() {
    const trackNameRef = useRef<HTMLInputElement>(null);
    const albumNameRef = useRef<HTMLInputElement>(null);
    const artistNameRef = useRef<HTMLInputElement>(null);
    const genreRef = useRef<HTMLSelectElement>(null);
    const yearRef = useRef<HTMLInputElement>(null);

    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();

        const track = trackNameRef.current?.value ?? "";
        const album = albumNameRef.current?.value ?? "";
        const artist = artistNameRef.current?.value ?? "";
        const genre = genreRef.current?.value ?? "";
        const year = yearRef.current?.value ?? "";


    }


    return (
        <div className="album-search-box">
            <form onSubmit={e => handleSubmit(e)}>
                <div className="text-inputs">
                    <input ref={trackNameRef} type={"text"} placeholder="Track"/>
                    <input ref={albumNameRef} type={"text"} placeholder="Album"/>
                    <input ref={artistNameRef} type={"text"} placeholder="Artist"/>
                </div>
                <div className="right-inputs">
                    <select ref={genreRef} defaultValue="" aria-label="Genre">
                        <option value=""></option>
                        {GENRES.map(genre => (
                            <option key={genre} value={genre}>{genre}</option>
                        ))}
                    </select>
                    <input ref={yearRef} type={"text"} placeholder="Year"/>
                </div>
                <button type="submit">Search</button>
            </form>
        </div>
    )
}

export default AlbumSearchBox;