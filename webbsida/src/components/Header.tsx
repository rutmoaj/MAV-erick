import fire from "../assets/fire.gif"
import {type ReactNode, useEffect, useState} from "react";
import boom from "../assets/boom.mp3"


function Header({accountBox}:{accountBox: ReactNode}) {

    const[isPlaying, setIsPlaying] = useState(false);

    useEffect(()=> {
        if(!isPlaying) return;
        let timeout = setTimeout(() => setIsPlaying(false), 2000);
        return () => clearTimeout(timeout);
    },[isPlaying]);

    function playAudio(){
        if(isPlaying) return;
        new Audio(boom).play()
        setIsPlaying(true);
    }


    return (
        <div className="header">
            <div className="header-title no-select">
                <img alt="fire" src={fire}/>
                <h1 onClick={playAudio} className={`website-title ${isPlaying ? "booming" : ""}`}>MAVerick</h1>
                <img className="flip-horizontal" alt="fire" src={fire}/>
            </div>
            <>{accountBox}</>
        </div>

    );

}

export default Header;