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
import {useLoaderData} from "react-router-dom";
import RecommendedTab from "./tabs/RecommendedTab.tsx";
import UsersTab from "./tabs/UsersTab.tsx";

function FrontPage() {
    const currentTab: string = useLoaderData();

    const {error, reportError} = useError();
    const account = useAccount(reportError);
    const favorites = useFavorites(account.sessionId, reportError);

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
        if (currentTab === "search") {
            return <SearchTab
                trackPlaylist={trackPlaylist}
                setTrackPlaylist={setTrackPlaylist}
                favorites={favorites}
                reportError={reportError}
            />;
        } else if (currentTab === "favorites") {
            return <FavoritesTab
                account={account}
                reportError={reportError}
                favorites={favorites}
                trackPlaylist={trackPlaylist}
                setTrackPlaylist={setTrackPlaylist}
            />
        } else if (currentTab === "about") {
            return <AboutTab/>
        } else if (currentTab === "recommended") {
            return <RecommendedTab
                trackPlaylist={trackPlaylist}
                setTrackPlaylist={setTrackPlaylist}
                favorites={favorites}
                reportError={reportError}
            />
        } else if (currentTab === "users") {
            return <UsersTab
                reportError={reportError}
                trackPlaylist={trackPlaylist}
                setTrackPlaylist={setTrackPlaylist}
                favorites={favorites}
            />
        }
        return <h1>404 - NOT FOUND</h1>
    }

    return (
        <>
            <main className="main">
                <Header
                    accountBox={<AccountBox account={account}/>}
                />
                <Tabs
                    currentTab={currentTab}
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
            {trackPlaylist &&
                <ArtistGif artist={trackPlaylist.tracks[trackPlaylist.currentIndex].artist ?? trackPlaylist.artist}/>}
            {error && <ErrorPopUp key={error.count} error={error}/>}
        </>
    );
}


export default FrontPage;