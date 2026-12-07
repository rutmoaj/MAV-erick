import {createRequest, getErrorMessage, parseResponseToJson} from "./apiUtils.ts";
import type {AlbumResults, SearchCriteria, StandAloneTrack} from "../util/types.ts";

const METADATA_PROVIDER_URL = "http://localhost:9001";

export async function searchFromApi(criteria: SearchCriteria, signal?: AbortSignal):Promise<AlbumResults> {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(criteria)) {
        if(!value){
            continue;
        }
        const trimmed = value.trim();
        if(trimmed.length > 0){
            params.set(key, trimmed);
        }
    }
    const query = params.toString();
    const url = query
        ? `${METADATA_PROVIDER_URL}/tracks/search?${query}`
        : `${METADATA_PROVIDER_URL}/search`;

    const response = await createRequest(url, {signal});
    if(!response.ok){
        throw new Error(await getErrorMessage(response));
    }
    return parseResponseToJson<AlbumResults>(response);
}


export async function fetchLyrics(hashId:string):Promise<string>{
    const response = await createRequest(`${METADATA_PROVIDER_URL}/tracks/lyrics/${hashId}`);
    if(!response.ok){
        throw new Error(await getErrorMessage(response));
    }
    return response.text();
}


export async function fetchStandAloneTracks(ids: string[]):Promise<StandAloneTrack[]> {
    const response = await createRequest(`${METADATA_PROVIDER_URL}/standalonetracks`,
        {
            method: 'POST',
            body: JSON.stringify({
                ids: ids
            })
        });

    if (!response.ok){
        throw new Error(await getErrorMessage(response));
    }

    return parseResponseToJson<StandAloneTrack[]>(response);
}