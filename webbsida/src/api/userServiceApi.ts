import type {UserInfo} from "../hooks/useAccount.ts";
import {createRequest, parseResponseToJson} from "./apiUtils.ts";
import type {User} from "../tabs/UsersTab.tsx";

export const USER_SERVICE_URL = "http://localhost:9002" as const

export async function addTrackToFavorites(trackToAdd: string, sessionId: string): Promise<void> {
    await createRequest(
        `${USER_SERVICE_URL}/user/favourite-songs/${trackToAdd}`,
        {
            method: "PUT",
            headers: {"sessionId": sessionId}
        }
    )
}

export async function removeTrackFromFavorites(trackToRemove: string, sessionId: string): Promise<void> {
    await createRequest(
        `${USER_SERVICE_URL}/user/favourite-songs/${trackToRemove}`,
        {
            method: "DELETE",
            headers: {"sessionId": sessionId}
        }
    )
}

export async function getAllFavoriteTracks(sessionId: string): Promise<string[]> {
    const response = await createRequest(
        `${USER_SERVICE_URL}/user/favourite-songs`,
        {headers: {"sessionId": sessionId}});

    return parseResponseToJson<string[]>(response);
}

export async function getAllFavoriteTracksByUsername(username: string): Promise<string[]> {
    const response = await createRequest(`${USER_SERVICE_URL}/user/${username}/favourite-songs`)
    return parseResponseToJson<string[]>(response);
}

/*
==================================
============ USER API ============
==================================
*/

export async function fetchUser(sessionId: string): Promise<UserInfo> {
    const response = await createRequest(`${USER_SERVICE_URL}/user/me`, {headers: {"sessionId": sessionId}});
    return parseResponseToJson<UserInfo>(response);
}

export async function logoutFromServer(sessionId: string): Promise<void> {
    await createRequest(
        `${USER_SERVICE_URL}/user/logout`, {
            method: "POST",
            headers: {"sessionId": sessionId}
        }
    );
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
    const data = await parseResponseToJson<LoginResponse>(response);
    return data.sessionId;
}

export async function fetchAllUsers(): Promise<User[]> {
    const response = await createRequest(`${USER_SERVICE_URL}/user/all`);
    return parseResponseToJson<User[]>(response);
}
