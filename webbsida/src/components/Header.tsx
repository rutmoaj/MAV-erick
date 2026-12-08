import fire from "../assets/fire.gif"
import type {ReactNode} from "react";
import {useNavigate} from "react-router-dom";


function Header({accountBox}:{accountBox: ReactNode}) {
    const navigate = useNavigate();

    return (
        <div className="header">
            <div className="header-title no-select">
                <img alt="fire" src={fire}/>
                <h1 onClick={() => navigate("/search")} className="website-title">MAVerick</h1>
                <img className="flip-horizontal" alt="fire" src={fire}/>
            </div>
            <>{accountBox}</>
        </div>

    );

}

export default Header;