export interface AlbumResults {
    page: number;
    pageSize: number;
    totalPages: number;
    totalResults: number;
    results: Album[];
}

export interface Album {
    id: number;
    title: string;
    artist: string;
    genre: string;
    year: string;
    coverUrl: string;
    coverThumbnailUrl: string | null;
    tracks: Track[];
}

export interface Track {
    hashId: string;
    title: string;
    trackNumber: number;
    discNumber: number;
    durationSeconds: number;
    fileUrl: string;

    // This doesn't actually exist.
    artist?: string;
    coverUrl?: string;
}

export interface StandAloneTrack {
    hashId: string;
    title: string;
    trackNumber: number;
    discNumber: number;
    durationSeconds: number;
    fileUrl: string;

    // Things that are normally tied to album
    album:string;
    artist: string;
    genre: string;
    year: string;
    coverUrl: string;
    coverThumbnailUrl: string | null;
}

export type SearchCriteria = {
    track?: string;
    album?: string;
    artist?: string;
    genre?: string;
    year?: string;
};

export interface TrackPlaylist {
    albumId: number;
    coverUrl: string;
    currentIndex: number;
    album: string;
    artist: string;
    tracks: Track[] | StandAloneTrack[];
}

export interface LyricRow {
    timestamp: number;
    text: string;
}