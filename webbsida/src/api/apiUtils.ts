interface ErrorResponse {
    error?: string;
    message?: string;
}

export async function getErrorMessage(resp: Response): Promise<string> {
    const data: ErrorResponse | null = await resp.json().catch(() => null);

    return data?.error || data?.message || `Server Error: ${resp.status}`;
}

export async function createRequest(url: string, init: RequestInit = {}): Promise<Response> {
    try {
        return await fetch(url, init);
    } catch (e) {
        if (init.signal?.aborted) throw e;
        throw new Error(`Failed to contact ${url}`);
    }
}

export async function parseResponseToJson<T>(response: Response): Promise<T> {
    try {
        return await response.json();
    } catch (e) {
        throw new Error(`Failed to parse response to json`);
    }
}