import {useFrontPage} from "./hooks/useFrontPage.ts";
import SearchTab from "./components/SearchTab.tsx";
import AudioPlayer from "./components/AudioPlayer.tsx";
import {resolveGif} from "./util/gifMaker.tsx";

function FrontPage() {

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
            {resolveGif(trackPlaylist?.artist)}
        </>
    );
}


export default FrontPage;