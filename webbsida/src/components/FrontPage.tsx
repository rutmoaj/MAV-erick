import {useFrontPage} from "./hooks/useFrontPage.ts";
import SearchTab from "./SearchTab.tsx";
import AudioPlayer from "./audioplayer/AudioPlayer.tsx";
import headbang from "../assets/headbang.gif"

function FrontPage() {

    const {
        currentTab,
        setCurrentTab,
        selectedTrack,
        setSelectedTrack
    } = useFrontPage();


    function resolveTab(){
        if(currentTab === "search"){
            return <SearchTab setSelectedTrack={setSelectedTrack} selectedTrack={selectedTrack}/>;
        }
        return <p>Uh oh!</p>
    }


    return (
        <>
        <main className="main">
            <h1>Hello</h1>
            <p>selected track = {selectedTrack?.title ?? "null"}</p>
            <div className="container">
                {resolveTab()}

            </div>
        </main>
            {selectedTrack &&
                <AudioPlayer selectedTrack={selectedTrack} disableTrack={() => setSelectedTrack(null)}/>
            }
            {selectedTrack?.artist === "Blink-182" &&
                <img className="headbanging" src={headbang} alt="headbang"/>
            }
        </>
    );
}

export default FrontPage;