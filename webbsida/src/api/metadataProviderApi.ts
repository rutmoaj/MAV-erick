import {createRequest, getErrorMessage, parseResponseToJson} from "./apiUtils.ts";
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
    if (!response.ok) {
        throw new Error(await getErrorMessage(response));
    }
    return parseResponseToJson<AlbumResults>(response);
}

export async function getRecommended(): Promise<Album[]> {
    const response = await createRequest(`${METADATA_PROVIDER_URL}/recommended`);
    if (!response.ok) {
        throw new Error(await getErrorMessage(response));
    }
    return parseResponseToJson<Album[]>(response);
}


export async function fetchLyrics(hashId: string): Promise<string | null> {
    const response = await createRequest(`${METADATA_PROVIDER_URL}/tracks/lyrics/${hashId}`);
    if (!response.ok) {
        return null;
    }
    return response.text();
}


export async function fetchStandAloneTracks(ids: string[]): Promise<StandAloneTrack[]> {
    const response = await createRequest(`${METADATA_PROVIDER_URL}/standalonetracks`,
        {
            method: 'POST',
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(ids)
        });

    if (!response.ok) {
        throw new Error(await getErrorMessage(response));
    }

    return parseResponseToJson<StandAloneTrack[]>(response);
}


export async function scanDatabase(){
    const response = await createRequest(`${METADATA_PROVIDER_URL}/sync`, {method: 'POST',});
    if (!response.ok) {
        throw new Error(await getErrorMessage(response));
    }
}