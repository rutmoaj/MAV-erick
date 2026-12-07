import {useFrontPage} from "./hooks/useFrontPage.ts";
import SearchTab from "./tabs/SearchTab.tsx";
import AudioPlayer from "./components/AudioPlayer.tsx";
import {ArtistGif} from "./util/gifMaker.tsx";
import {usePlaylist} from "./hooks/usePlaylist.ts";
import Header from "./components/Header.tsx";
import Tabs from "./components/Tabs.tsx";
import {useAccount} from "./hooks/useAccount.ts";
import {useFavorites} from "./hooks/useFavorites.ts";
import {useError} from "./hooks/useError.ts";
import ErrorPopUp from "./components/ErrorPopUp.tsx";
import AccountBox from "./components/AccountBox.tsx";
import FavoritesTab from "./tabs/FavoritesTab.tsx";
import AboutTab from "./tabs/AboutTab.tsx";


function FrontPage() {
    const {error, reportError} = useError();
    const account = useAccount(reportError);
    const favorites = useFavorites(account.sessionId, reportError);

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
        setTrackPlaylist,
        downloadTrack
    } = usePlaylist();


    function resolveTab() {
        if (currentTab === "Search") {
            return <SearchTab
                trackPlaylist={trackPlaylist}
                setTrackPlaylist={setTrackPlaylist}
                favorites={favorites}
                reportError={reportError}
            />;
        } else if (currentTab === "Your Favorites") {
            return <FavoritesTab
                account={account}
                reportError={reportError}
                favorites={favorites}
                trackPlaylist={trackPlaylist}
                setTrackPlaylist={setTrackPlaylist}
            />
        } else if (currentTab === "About") {
            return <AboutTab/>
        }
        return <h1>{currentTab}</h1>
    }

    return (
        <>
            <main className="main">
                <Header
                    accountBox={<AccountBox account={account}/>}
                />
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
                    downloadTrack={downloadTrack}
                    reportError={reportError}
                />
            }
            <ArtistGif artist={trackPlaylist?.artist}/>
            {error && <ErrorPopUp key={error.count} error={error}/>}
        </>
    );
}


export default FrontPage;