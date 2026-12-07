import type {UserInfo} from "../hooks/useAccount.ts";
import {createRequest, getErrorMessage, parseResponseToJson} from "./apiUtils.ts";

export const USER_SERVICE_URL = "http://localhost:9002" as const

export async function addTrackToFavorites(trackToAdd: string, sessionId: string): Promise<void> {
    const response = await createRequest(
        `${USER_SERVICE_URL}/user/favourite-songs/${trackToAdd}`,
        {
            method: "PUT",
            headers: {"sessionId": sessionId}
        }
    )

    if (!response.ok) {
        throw new Error(await getErrorMessage(response));
    }
}

export async function removeTrackFromFavorites(trackToRemove: string, sessionId: string): Promise<void> {
    const response = await createRequest(
        `${USER_SERVICE_URL}/user/favourite-songs/${trackToRemove}`,
        {
            method: "DELETE",
            headers: {"sessionId": sessionId}
        }
    )
    if (!response.ok) {
        throw new Error(await getErrorMessage(response));
    }
}

export async function getAllFavoriteTracks(sessionId: string): Promise<string[]> {
    const response = await createRequest(
        `${USER_SERVICE_URL}/user/favourite-songs`,
        {headers: {"sessionId": sessionId}});
    if (!response.ok) {
        throw new Error(await getErrorMessage(response));
    }
    return parseResponseToJson<string[]>(response);
}

/*
==================================
============ USER API ============
==================================
*/

export async function fetchUser(sessionId: string): Promise<UserInfo> {
    const response = await createRequest(`${USER_SERVICE_URL}/user/me`, {headers: {"sessionId": sessionId}});
    if (!response.ok) {
        throw new Error(await getErrorMessage(response));
    }
    return parseResponseToJson<UserInfo>(response);
}

export async function logoutFromServer(sessionId: string): Promise<void> {
    const response = await createRequest(
        `${USER_SERVICE_URL}/user/logout`, {
            method: "POST",
            headers: {"sessionId": sessionId}
        }
    );

    if (!response.ok) {
        throw new Error(await getErrorMessage(response));
    }
}

type LoginResponse = { sessionId: string }

export async function loginToServer(username: string, password: string): Promise<string> {
    const response = await createRequest(
        `${USER_SERVICE_URL}/user/login`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                username,
                password
            })
        });
    if (!response.ok) {
        throw new Error(await getErrorMessage(response));
    }
    const data = await parseResponseToJson<LoginResponse>(response);
    return data.sessionId;
}


export async function registerUser(username: string, name: string, password: string): Promise<string> {
    const response = await createRequest(
        `${USER_SERVICE_URL}/user/register`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                username,
                name,
                password
            })
        });

    if (!response.ok) {
        throw new Error(await getErrorMessage(response));
    }
    const data = await parseResponseToJson<LoginResponse>(response);
    return data.sessionId;
}


