import {useFrontPage} from "./hooks/useFrontPage.ts";
import SearchTab from "./components/SearchTab.tsx";
import AudioPlayer from "./components/AudioPlayer.tsx";
import {ArtistGif} from "./util/gifMaker.tsx";
import gifIcon from "./assets/gif.svg"
import SvgIcon from "./components/SvgIcon.tsx";
import {useState} from "react";

function FrontPage() {

    const [gifsEnabled, setGifsEnabled] = useState(true);

    const {
        currentTab,
        //setCurrentTab,
        trackPlaylist,
        nextTrack,
        prevTrack,
        randomTrack,
        disablePlaylist,
        setTrackPlaylist
    } = useFrontPage();


    function resolveTab() {
        if (currentTab === "search") {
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
                <SvgIcon label={"toggle-gif"} icon={gifIcon} onClick={() => setGifsEnabled(!gifsEnabled)} active={gifsEnabled} iconScale={2}/>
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
                    randomTrack={randomTrack}
                    disablePlaylist={disablePlaylist}
                />
            }

            {gifsEnabled && <ArtistGif artist={trackPlaylist?.artist} />}
        </>
    );
}


export default FrontPage;