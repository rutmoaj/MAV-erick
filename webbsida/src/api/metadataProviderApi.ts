import {createRequest, getErrorMessage, parseResponseToJson} from "./apiUtils.ts";
import type {AlbumResults, SearchCriteria} from "../util/types.ts";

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
        ? `${METADATA_PROVIDER_URL}/search?${query}`
        : `${METADATA_PROVIDER_URL}/search`;

    const response = await createRequest(url, {signal});
    if(!response.ok){
        throw new Error(await getErrorMessage(response));
    }
    return parseResponseToJson<AlbumResults>(response);
}