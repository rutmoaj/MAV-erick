import headbang from "../assets/headbang.gif"
import johnnyCash from "../assets/johnnycash.gif"
import kiss from "../assets/kiss.gif"
import blink from "../assets/blink.gif"
import mcr from "../assets/mychemicalromance.gif"

interface Config {
    src: any,
    style: any
}

const DEFAULT_STYLE = {bottom: 0, right: "50px", height: "500px",};

const artistGifs: Record<string, Config> = {
    "blink-182": {src: blink, style: DEFAULT_STYLE,},
    "johnny cash": {src: johnnyCash, style: {bottom: 0, left: 0, height: "500px"}},
    "kiss": {src: kiss, style: DEFAULT_STYLE},
    "ac-dc": {src: headbang, style: DEFAULT_STYLE},
    "my chemical romance": {src: mcr, style: DEFAULT_STYLE}
} as const;

export function resolveGif(artist: string | undefined) {
    if (!artist) return null;
    const config = artistGifs[artist.toLowerCase()];
    if (!config) return null;
    return <img className="overlay-gif" src={config.src} alt="flavor gif" style={config.style}/>;
}
