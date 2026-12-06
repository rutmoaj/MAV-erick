import {createRequest, getErrorMessage, parseResponseToJson} from "./apiUtils.ts";

const METADATA_PROVIDER_URL = "http://localhost:9001";

function isValidParam(param: string): boolean {
    return param.trim().length > 0;
}

type SearchCriteria = {
    track: string;
    album: string;
    artist: string;
    genre: string;
    year: string;
};

export async function searchFromApi(criteria: SearchCriteria) {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(criteria)) {
        const trimmed = value.trim();
        if(trimmed.length > 0){
            params.set(key, trimmed);
        }
    }
    const query = params.toString();
    const url = query
        ? `${METADATA_PROVIDER_URL}/search?${query}`
        : `${METADATA_PROVIDER_URL}/search`;

    console.log(url);

    const response = await createRequest(url)
    if(!response.ok){
        throw new Error(await getErrorMessage(response));
    }
    return parseResponseToJson(response);
}