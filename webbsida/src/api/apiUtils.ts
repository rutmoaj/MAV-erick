interface ErrorResponse {
    error?: string;
    message?: string;
}

export async function getErrorMessage(resp: Response): Promise<string> {
    const data: ErrorResponse | null = await resp.json().catch(() => null);

    return data?.error || data?.message || `Server Error: ${resp.status}`;
}

export async function createRequest(url: string, init: RequestInit = {}): Promise<Response> {
    let response: Response;
    try {
        response = await fetch(url, init);
    } catch (error) {
        if (init.signal?.aborted) throw error;
        throw new Error(`Failed to contact ${url}`);
    }
    if (!response.ok) {
        throw new Error(await getErrorMessage(response));
    }
    return response;
}

export async function parseResponseToJson<T>(response: Response): Promise<T> {
    try {
        return await response.json();
    } catch (e) {
        throw new Error(`Failed to parse response to json`);
    }
}