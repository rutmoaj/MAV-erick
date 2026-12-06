export interface AlbumResults {
    page: number;
    pageSize: number;
    totalPages: number;
    totalResults: number;
    results: Album[];
}

export interface Album {
    id: string; //CHANGE TO NUMBER BITCH
    title: string;
    artist: string;
    genre: string;
    year: string;
    coverUrl: string;
    coverThumbnailUrl: string;
    tracks: Track[];
}

export interface TrackFUTURE {
    hashId: string;
    title: string;
    trackNumber: number;
    discNumber: number;
    durationSeconds: number;
    fileUrl: string;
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
    coverThumbnailUrl: string;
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

export type SearchCriteria = {
    track?: string;
    album?: string;
    artist?: string;
    genre?: string;
    year?: string;
};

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