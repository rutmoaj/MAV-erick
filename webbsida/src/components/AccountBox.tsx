import noAvatarAvatar from "../assets/avatar.jpg"
import notLoggedInAvatar from "../assets/not-logged-in.png"
import type {AccountState} from "../hooks/useAccount.ts";
import {useState} from "react";
import LoginScreen from "./LoginScreen.tsx";
import RegisterScreen from "./RegisterScreen.tsx";

function AccountBox({account}: { account: AccountState }) {

    const [currentSubmenu, setCurrentSubmenu] = useState<"login" | "register" | null>(null);

    function resolveAvatar() {
        if (!account.userInfo) return notLoggedInAvatar;
        return account.userInfo.avatarUrl ?? noAvatarAvatar;
    }

    return (
        <div className="account-box">
            <div className="main-box">
                <img className="avatar-image" src={resolveAvatar()}/>
                <div className="account-info">
                    {account.userInfo ?
                        <>
                            <p>Welcome, {account.userInfo.name}, you are logged in as {account.userInfo.username}</p>
                            <button onClick={account.logout}>Log out</button>
                        </> :
                        <>
                            <p>You are not logged in</p>
                            <button onClick={() => setCurrentSubmenu("login")}>Log in</button>
                            <button onClick={() => setCurrentSubmenu("register")}>Register</button>
                        </>
                    }
                </div>
            </div>
            { currentSubmenu && account.userInfo === null &&
                <div className="sub-box">
                    {currentSubmenu === "login" && <LoginScreen login={account.login}/>}
                    {currentSubmenu === "register" && <RegisterScreen register={account.register}/>}
                </div>
            }
        </div>
    );
}

export default AccountBox;