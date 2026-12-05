import notLoggedInAvatar from "../assets/not-logged-in.png";
import noAvatarAvatar from "../assets/avatar.jpg";
import {useEffect, useState} from "react";
import {fetchUser, logoutFromServer} from "../api/userServiceApi.ts";

export interface UserInfo {
    username: string;
    name: string;
    avatarUrl: string | null;
}

export type AccountState = {
    userInfo: UserInfo | null;
    sessionId: string | null
    login: (sessionId: string) => void
    logout: () => void
}

export function useAccount(reportError: (e:string) => void): AccountState{

    const [sessionId, setSessionId] = useState<string | null>(sessionStorage.getItem("maverick-sessionId"));
    const [userInfo, setUserInfo] = useState<UserInfo | null>(null);

    useEffect(() => {
        if (!sessionId){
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
        if(!sessionId){
            return;
        }
        sessionStorage.removeItem("maverick-sessionId");
        logoutFromServer(sessionId)
            .catch(e => reportError(e.message))
        setSessionId(null);
    }

    function login(sessionId: string){
        setSessionId(sessionId);
    }


    return {
        userInfo,
        login,
        logout,
        sessionId,
    }
}