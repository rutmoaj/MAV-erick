import {createRequest, parseResponseToJson} from "./apiUtils.ts";
import type {Album, AlbumResults, SearchCriteria, StandAloneTrack} from "../util/types.ts";

const METADATA_PROVIDER_URL = "http://localhost:9001";

export async function searchFromApi(criteria: SearchCriteria, page: number | null, signal?: AbortSignal): Promise<AlbumResults> {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(criteria)) {
        if (!value) {
            continue;
        }
        const trimmed = value.trim();
        if (trimmed.length > 0) {
            params.set(key, trimmed);
        }
    }
    if(page){
        params.set("page", page.toString());
    }

    const query = params.toString();

    const url = query
        ? `${METADATA_PROVIDER_URL}/albums?${query}`
        : `${METADATA_PROVIDER_URL}/albums`;

    const response = await createRequest(url, {signal});
    return parseResponseToJson<AlbumResults>(response);
}

export async function getRecommended(): Promise<Album[]> {
    const response = await createRequest(`${METADATA_PROVIDER_URL}/recommended`);
    return parseResponseToJson<Album[]>(response);
}


export async function fetchLyrics(hashId: string): Promise<string | null> {
    try {
        const response = await createRequest(`${METADATA_PROVIDER_URL}/tracks/lyrics/${hashId}`);
        return await response.text();
    } catch {
        return null;
    }
}


export async function fetchStandAloneTracks(ids: string[]): Promise<StandAloneTrack[]> {
    const response = await createRequest(`${METADATA_PROVIDER_URL}/standalonetracks`,
        {
            method: 'POST',
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(ids)
        });

    return parseResponseToJson<StandAloneTrack[]>(response);
}

export async function fetchAlbumTitles():Promise<string[]>{
    const response = await createRequest(`${METADATA_PROVIDER_URL}/albumtitles`);
    return parseResponseToJson<string[]>(response);
}

export async function fetchAlbumGenres():Promise<string[]>{
    const response = await createRequest(`${METADATA_PROVIDER_URL}/albumgenres`);
    return parseResponseToJson<string[]>(response);
}

export async function fetchArtistNames():Promise<string[]>{
    const response = await createRequest(`${METADATA_PROVIDER_URL}/artistnames`);
    return parseResponseToJson<string[]>(response);
}

export async function scanDatabase(){
    await createRequest(`${METADATA_PROVIDER_URL}/sync`, {method: 'POST',});
}