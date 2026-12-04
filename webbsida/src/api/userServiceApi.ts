export const USER_SERVICE_URL = "http://localhost:9002" as const

export async function addTrackToFavorites(trackToAdd: string, sessionId: string) {
    try {
        const response = await fetch(`${USER_SERVICE_URL}/favorite/${trackToAdd}`, {
            method: 'PUT',
            headers: {'session-id': sessionId}
        })
        return response.ok;
    } catch (error) {
        return false;
    }
}

export async function removeTrackFromFavorites(trackToRemove: string, sessionId: string) {
    try {
        const response = await fetch(`${USER_SERVICE_URL}/favorite/${trackToRemove}`, {
            method: 'DELETE',
            headers: {'session-id': sessionId}
        })
        return response.ok;
    } catch (error) {
        return false;
    }
}