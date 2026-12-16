import gun from "../assets/gun.gif"
import casino from "../assets/casino.mp3"
import {useEffect} from "react";
function AboutTab() {

    useEffect(() => {
        let audio2 = new Audio(casino)
        audio2.play();

        return () => {
            audio2.pause();
        }
    },[])


    return (
        <div className="about-tab">
            <h1 style={{marginBottom: 0}}>MUSIC PLAYER!!!!!!!</h1>
            <img style={{height: "500px"}} src={gun} alt="YEEHAW"/>
        </div>
    )
}

export default AboutTab;
