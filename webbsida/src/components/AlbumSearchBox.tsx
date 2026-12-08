import {useEffect} from "react";
import type {SubmitEvent} from "react";
import type {SearchCriteria} from "../util/types.ts";
import {useSearchParams} from "react-router-dom";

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

function readCriteria(params: URLSearchParams): SearchCriteria {
    return {
        track: params.get("track") ?? "",
        album: params.get("album") ?? "",
        artist: params.get("artist") ?? "",
        genre: params.get("genre") ?? "",
        year: params.get("year") ?? "",
    };
}

function AlbumSearchBox({search}:{search:(s: SearchCriteria, page: number | null) => void}) {
    const [searchParams, setSearchParams] = useSearchParams();

    useEffect(() => {
        const page = Number(searchParams.get("page")) || null;
        const criteria = readCriteria(searchParams);

        if(!Object.values(criteria).find(c => c.length > 0)){
            return;
        }

        search(readCriteria(searchParams), page);
    }, [searchParams]);

    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const next = new URLSearchParams();
        for (const field of ["track", "album", "artist", "genre", "year"]) {
            const value = String(data.get(field) ?? "").trim();
            if (value) next.set(field, value);
        }
        setSearchParams(next);
    }

    const values = readCriteria(searchParams);

    return (
        <div className="album-search-box">
            <form key={searchParams.toString()} className="search-box-form" onSubmit={handleSubmit}>
                <div className="inputs-group">
                    <input name="track" defaultValue={values.track} type="text" placeholder="Track"/>
                    <input name="album" defaultValue={values.album} type="text" placeholder="Album"/>
                    <input name="artist" defaultValue={values.artist} type="text" placeholder="Artist"/>
                </div>
                <div className="inputs-group">
                    <select name="genre" defaultValue={values.genre} aria-label="Genre">
                        <option value="">Any genre</option>
                        {GENRES.map(genre => (
                            <option key={genre} value={genre}>{genre}</option>
                        ))}
                    </select>
                    <input name="year" defaultValue={values.year} type="number" placeholder="Year"/>
                </div>
                <button type="submit">Search</button>
            </form>
        </div>
    );
}

export default AlbumSearchBox;