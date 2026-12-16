import {type SubmitEvent, useEffect, useState} from "react";
import type {SearchCriteria} from "../util/types.ts";
import {useSearchParams} from "react-router-dom";

function readCriteria(params: URLSearchParams): SearchCriteria {
    return {
        track: params.get("track") ?? "",
        album: params.get("album") ?? "",
        artist: params.get("artist") ?? "",
        genre: params.get("genre") ?? "",
        year: params.get("year") ?? "",
    };
}

type AlbumSearchBoxProps = {
    suggestions: {
        artistNames: string[],
        albumTitles: string[],
        albumGenres: string[]
    }
}

function AlbumSearchBox({suggestions}: AlbumSearchBoxProps) {
    const [searchParams, setSearchParams] = useSearchParams();

    const[albumQuery, setAlbumQuery] = useState("");
    const[artistQuery, setArtistQuery] = useState("");

    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        const form = e.target;
        const data = new FormData(e.currentTarget);
        const next = new URLSearchParams();
        for (const field of ["track", "album", "artist", "genre", "year"]) {
            const value = String(data.get(field) ?? "").trim();
            if (value) next.set(field, value);
        }
        setSearchParams(next);
        form.reset();
    }


    return (
        <>
        <div className="album-search-box">
            <form key={searchParams.toString()} className="search-box-form" onSubmit={handleSubmit}>
                <div className="inputs-group">
                    <input name="track" type="text" placeholder="Track"/>
                    <input name="album"
                           list="albumSuggestions"
                           type="text"
                           placeholder="Album"
                           onChange={e => setAlbumQuery(e.target.value)}
                    />
                    <input name="artist"
                           list="artistSuggestions"
                           type="text"
                           placeholder="Artist"
                           onChange={e => setArtistQuery(e.target.value)}
                    />
                </div>
                <div className="inputs-group">
                    <input name="year" type="number" placeholder="Year"/>
                    <select key={suggestions.albumGenres.length} name="genre" aria-label="Genre">
                        <option value="">Any genre</option>
                        {suggestions.albumGenres.map(genre => (
                            <option key={genre} value={genre}>{genre}</option>
                        ))}
                    </select>
                </div>
                <button type="submit">Search</button>
            </form>
        </div>

            <datalist id="artistSuggestions">
                { artistQuery.length >= 3 && suggestions.artistNames.map(item => (
                    <option key={item} value={item}/>
                ))}
            </datalist>
            <datalist id="albumSuggestions">
                { albumQuery.length >= 3 && suggestions.albumTitles.map(item => (
                    <option key={item} value={item}/>
                ))}
            </datalist>

        </>
    );
}

export default AlbumSearchBox;
