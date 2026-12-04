import fire from "../assets/fire.gif"
import fallbackAvatar from "../assets/avatar.jpg"

const fallbackUser = "Mr. Cool";

function Header() {


    return (
        <div className="header">
            <div className="header-title">
                <img alt="fire" src={fire}/>
                <h1 className="website-title">MAVerick</h1>
                <img className="flip-horizontal" alt="fire" src={fire}/>
            </div>
            <div className="account-box">
                <img className="avatar-image" src={fallbackAvatar}/>
                <div className="account-info">
                    <p>You are logged in as {fallbackUser}</p>
                    <button>Log out</button>
                </div>

            </div>
        </div>

    );

}

export default Header;