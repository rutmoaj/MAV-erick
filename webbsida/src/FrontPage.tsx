import {useFrontPage} from "./hooks/useFrontPage.ts";
import SearchTab from "./components/SearchTab.tsx";
import AudioPlayer from "./components/AudioPlayer.tsx";
import {ArtistGif} from "./util/gifMaker.tsx";
import gifIcon from "./assets/gif.svg"
import SvgIcon from "./components/SvgIcon.tsx";
import {useState} from "react";
import {usePlaylist} from "./hooks/usePlaylist.ts";

function FrontPage() {

    const [gifsEnabled, setGifsEnabled] = useState(true);

    const {
        currentTab,
        setCurrentTab,
        tabs
    } = useFrontPage();

    const {
        trackPlaylist,
        nextTrack,
        prevTrack,
        randomTrack,
        disablePlaylist,
        setTrackPlaylist
    } = usePlaylist();


    function resolveTab() {
        if (currentTab === "Search") {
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
                <h1>MAVerick</h1>

                <div className="tabs">
                    {tabs.map((tab) =>
                        <div
                            key={tab}
                            className={"no-select tab-button" + (currentTab === tab ? " active" : "")}
                            onClick={() => setCurrentTab(tab)}
                        >{tab}</div>
                    )}
                </div>

                <div className="container">
                    {resolveTab()}
                </div>
                <SvgIcon label={"toggle-gif"} icon={gifIcon} onClick={() => setGifsEnabled(!gifsEnabled)} active={gifsEnabled} iconScale={1}/>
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