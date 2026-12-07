import {useRef} from "react";
import type {SubmitEvent} from "react";
import type {SearchCriteria} from "../util/types.ts";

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

function AlbumSearchBox({search}:{search:(s: SearchCriteria, page: number | null) => void}) {
    const trackNameRef = useRef<HTMLInputElement>(null);
    const albumNameRef = useRef<HTMLInputElement>(null);
    const artistNameRef = useRef<HTMLInputElement>(null);
    const genreRef = useRef<HTMLSelectElement>(null);
    const yearRef = useRef<HTMLInputElement>(null);

    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();

        const searchCriteria: SearchCriteria = {
            track:trackNameRef.current?.value ?? "",
            album: albumNameRef.current?.value ?? "",
            artist: artistNameRef.current?.value ?? "",
            genre: genreRef.current?.value ?? "",
            year: yearRef.current?.value ?? ""
        }
        search(searchCriteria, null);
    }




    return (
        <div className="album-search-box">
            <form className="search-box-form" onSubmit={e => handleSubmit(e)}>
                <div className="inputs-group">
                    <input ref={trackNameRef} type={"text"} placeholder="Track"/>
                    <input ref={albumNameRef} type={"text"} placeholder="Album"/>
                    <input ref={artistNameRef} type={"text"} placeholder="Artist"/>
                </div>
                <div className="inputs-group">
                    <select ref={genreRef} defaultValue="" aria-label="Genre">
                        <option value="">Any genre</option>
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