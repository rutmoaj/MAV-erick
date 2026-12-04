import type {Album, Track} from "./types.ts";

export function convertTracksToAlbums(tracks: Track[]): Album[] {
    const albums = new Map<string, Album>();

    for (const track of tracks) {
        const key = `${track.album}\0${track.artist}`;

        let album = albums.get(key);

        if (!album) {
            album = {
                id: key,
                title: track.album,
                artist: track.artist,
                genre: track.genre,
                year: track.year,
                coverUrl: track.coverUrl,
                coverThumbnailUrl: track.coverThumbnailUrl,
                tracks: []
            };

            albums.set(key, album);
        }

        album.tracks.push(track);
    }

    return Array.from(albums.values())
        .map(album => ({
            ...album,
            tracks: album.tracks.sort((a, b) =>
                a.discNumber - b.discNumber ||
                a.trackNumber - b.trackNumber
            )
        }));
}