import noAvatarAvatar from "../assets/avatar.jpg"
import notLoggedInAvatar from "../assets/not-logged-in.png"
import type {AccountState} from "../hooks/useAccount.ts";

function AccountBox({account}: { account: AccountState }) {

    function resolveAvatar() {
        if (!account.userInfo) return notLoggedInAvatar;
        return account.userInfo.avatarUrl ?? noAvatarAvatar;
    }

    return (
        <div className="account-box">
            <img className="avatar-image" src={resolveAvatar()}/>
            <div className="account-info">
                {account.userInfo ?
                    <>
                        <p>Welcome, {account.userInfo.name}, you are logged in as {account.userInfo.username}</p>
                        <button onClick={account.logout}>Log out</button>
                    </> :
                    <>
                        <p>You are not logged in</p>
                        <button onClick={() => account.login("test")}>Log in</button>
                        <button>Register</button>
                    </>
                }
            </div>
        </div>
    );
}

export default AccountBox;