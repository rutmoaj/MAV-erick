import fire from "../assets/fire.gif"
import type {ReactNode} from "react";


function Header({accountBox}:{accountBox: ReactNode}) {


    return (
        <div className="header">
            <div className="header-title">
                <img alt="fire" src={fire}/>
                <h1 className="website-title">MAVerick</h1>
                <img className="flip-horizontal" alt="fire" src={fire}/>
            </div>
            <>{accountBox}</>
        </div>

    );

}

export default Header;