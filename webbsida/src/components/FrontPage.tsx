import {useFrontPage} from "./hooks/useFrontPage.ts";
import SearchTab from "./SearchTab.tsx";
import AudioPlayer from "./audioplayer/AudioPlayer.tsx";
import headbang from "../assets/headbang.gif"

function FrontPage() {

    const {
        currentTab,
        //setCurrentTab,
        trackPlaylist,
        nextTrack,
        prevTrack,
        disablePlaylist,
        setTrackPlaylist
    } = useFrontPage();


    function resolveTab(){
        if(currentTab === "search"){
            return <SearchTab
                trackPlaylist={trackPlaylist}
                setTrackPlaylist={setTrackPlaylist}
            />;
        }
        return <p>Uh oh!</p>
    }


    return (
        <>
        <main className="main">
            <h1>Hello</h1>
            <p>selected track = {trackPlaylist?.tracks[trackPlaylist.currentIndex].title ?? "null"}</p>
            <div className="container">
                {resolveTab()}

            </div>
        </main>
            {trackPlaylist &&
                <AudioPlayer
                    trackPlaylist={trackPlaylist}
                    nextTrack={nextTrack}
                    prevTrack={prevTrack}
                    disablePlaylist={disablePlaylist}
                />
            }
            {trackPlaylist?.artist === "Blink-182" &&
                <img className="headbanging" src={headbang} alt="headbang"/>
            }
        </>
    );
}

export default FrontPage;