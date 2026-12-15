import {type CSSProperties, useState} from "react";

const DEFAULT_STYLE: CSSProperties = {bottom: 0, right: "10px", height: "300px"};

const STYLE_OVERRIDES: Record<string, CSSProperties> = {
    "johnny-cash": {left: 0, right: "auto"},
    "iron-maiden": {opacity: 0.6, scale:0.7, right: "0"}
};

export function ArtistGif({artist}: { artist: string | undefined }) {
    if (!artist) {
        return null;
    }

    const cleanedArtist = artist
        .normalize("NFD")
        .replace(/\p{M}/gu, "") // Motörhead -> motorhead
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-");

    return <GifImage key={cleanedArtist} artist={cleanedArtist}/>;
}

function GifImage({artist}: { artist: string }) {
    const [failed, setFailed] = useState(false);
    if (failed) return null;

    return (
        <img
            className="overlay-gif"
            src={`/gifs/${artist}.gif`}
            alt="flavor gif"
            style={{...DEFAULT_STYLE, ...STYLE_OVERRIDES[artist]}}
            onError={() => setFailed(true)}
        />
    );
}