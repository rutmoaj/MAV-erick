import {useEffect, useState} from "react";
import {fetchUser, loginToServer, logoutFromServer, registerUser} from "../api/userServiceApi.ts";

export interface UserInfo {
    username: string;
    name: string;
    avatarUrl: string | null;
}

export type AccountState = {
    userInfo: UserInfo | null;
    sessionId: string | null
    login: (username: string, password: string) => void,
    register: (username: string, name: string, password: string) => void,
    logout: () => void,
    loading: boolean,
}

export function useAccount(reportError: (e: string) => void): AccountState {

    const [sessionId, setSessionId] = useState<string | null>(sessionStorage.getItem("maverick-sessionId"));
    const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!sessionId) {
            setUserInfo(null);
            return;
        }

        let cancelled = false;

        fetchUser(sessionId)
            .then(data => {
                if (!cancelled) {
                    setUserInfo(data);
                    sessionStorage.setItem("maverick-sessionId", sessionId);
                }
            })
            .catch(e => {
                if (!cancelled) {
                    reportError(e.message)
                    sessionStorage.removeItem("maverick-sessionId");
                    setSessionId(null);
                    setUserInfo(null);
                }
            });

        return () => {
            cancelled = true;
        };
    }, [sessionId]);

    function logout() {
        if (!sessionId) {
            return;
        }
        sessionStorage.removeItem("maverick-sessionId");
        logoutFromServer(sessionId)
            .catch(e => reportError(e.message))
        setSessionId(null);
    }

    function login(userName: string, password: string) {
        setLoading(true);
        loginToServer(userName, password)
            .then(newSessionId =>
                setSessionId(newSessionId))
            .catch(e => reportError(e.message))
            .finally(() => setLoading(false));
    }

    function register(username: string, name: string, password: string) {
        setLoading(true);
        registerUser(username, name, password)
            .then(newSessionId =>
                setSessionId(newSessionId))
            .catch(e => reportError(e.message))
            .finally(() => setLoading(false));
    }


    return {
        userInfo,
        login,
        logout,
        register,
        sessionId,
        loading
    }
}