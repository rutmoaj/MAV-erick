import {useFrontPage} from "./hooks/useFrontPage.ts";
import SearchTab from "./components/SearchTab.tsx";
import AudioPlayer from "./components/AudioPlayer.tsx";
import {ArtistGif} from "./util/gifMaker.tsx";
import {usePlaylist} from "./hooks/usePlaylist.ts";
import Header from "./components/Header.tsx";
import Tabs from "./components/Tabs.tsx";

function FrontPage() {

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
        return <h1>{currentTab}</h1>
    }


    return (
        <>
            <main className="main">
                <Header/>
                <Tabs
                    tabs={tabs}
                    currentTab={currentTab}
                    setCurrentTab={setCurrentTab}
                />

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
            <ArtistGif artist={trackPlaylist?.artist}/>
        </>
    );
}


export default FrontPage;