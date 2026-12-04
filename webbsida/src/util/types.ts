export interface Album {
    id: string
    title: string
    artist: string
    genre: string
    year: string
    coverUrl: string
    coverThumbnailUrl: string
    tracks: Track[]
}

export interface Track {
    hashId: string
    title: string
    artist: string
    genre: string
    album: string
    year: string
    lyrics: string
    trackNumber: number
    discNumber: number
    durationSeconds: number
    fileSizeBytes: number
    fileUrl: string
    coverUrl: string
    coverThumbnailUrl: string
}

export interface TrackPlaylist {
    albumId: string;
    currentIndex: number;
    album: string;
    artist: string;
    tracks: Track[];
}

export interface LyricRow {
    timestamp: number;
    text: string;
}