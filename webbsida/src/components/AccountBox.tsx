import noAvatarAvatar from "../assets/avatar.jpg"
import notLoggedInAvatar from "../assets/not-logged-in.png"
import type {AccountState} from "../hooks/useAccount.ts";
import {useState} from "react";
import LoginScreen from "./LoginScreen.tsx";
import RegisterScreen from "./RegisterScreen.tsx";

type MenuType = "login" | "register" | null;

function AccountBox({account}: { account: AccountState }) {

    const [currentSubmenu, setCurrentSubmenu] = useState<MenuType>(null);

    function resolveAvatar() {
        if (!account.userInfo) return notLoggedInAvatar;
        return account.userInfo.avatarUrl ?? noAvatarAvatar;
    }

    function toggleSubmenu(newMenu: MenuType) {
        if (currentSubmenu === newMenu) {
            setCurrentSubmenu(null);
            return;
        }
        setCurrentSubmenu(newMenu);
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
                            <button style={{marginRight: "10px"}} onClick={() => toggleSubmenu("login")}>Log in</button>
                            <button onClick={() => toggleSubmenu("register")}>Register</button>
                        </>
                    }
                </div>
            </div>
            <div className={`sub-box-wrapper ${currentSubmenu && account.userInfo === null ? "open" : ""}`}>
                <div className="sub-box">
                    <div className="sub-box-content">
                        {currentSubmenu === "login" && <LoginScreen login={account.login} loading={account.loading} />}
                        {currentSubmenu === "register" && <RegisterScreen register={account.register} loading={account.loading}/>}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AccountBox;