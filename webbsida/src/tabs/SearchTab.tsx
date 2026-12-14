import type {TrackPlaylist} from "../util/types.ts";
import type {FavoritesState} from "../hooks/useFavorites.ts";
import {useSearch} from "../hooks/useSearch.ts";
import AlbumSearchBox from "../components/AlbumSearchBox.tsx";
import PageControls from "../components/PageControls.tsx";
import ResetDatabaseButton from "../components/ResetDatabaseButton.tsx";
import ResultsList from "../components/ResultsList.tsx";
import {useEffect, useRef} from "react";


type SearchTabProps = {
    trackPlaylist: TrackPlaylist | null;
    setTrackPlaylist: (pl: TrackPlaylist) => void;
    favorites: FavoritesState;
    reportError: (e: string) => void;
}

function SearchTab({trackPlaylist, setTrackPlaylist, favorites, reportError}: SearchTabProps) {

    const {
        results,
        nextPage,
        prevPage,
        pageMetadata,
        loading,
        refresh,
        suggestions
    } = useSearch(reportError);

    const topOfSearchRef = useRef<HTMLDivElement>(null);
    const hasShownResults = useRef(false);
    useEffect(() => {
        if (!results) return;
        if (!hasShownResults.current) {
            hasShownResults.current = true;
            return;
        }
        topOfSearchRef.current?.scrollIntoView({ block:"nearest", behavior: "smooth"});
    },[results]);

    const albums = results?.results ?? [];

    return (
        <>
            <ResetDatabaseButton refresh={refresh} reportError={reportError}/>
            <div className="search-tab">
                <h2 className="search-title">Browse any album in the collection</h2>
                <div ref={topOfSearchRef}></div>
                <AlbumSearchBox suggestions={suggestions}/>
                <PageControls pageInfo={pageMetadata} nextPage={nextPage} prevPage={prevPage}/>

                <div className="results">
                    {!loading ?
                        <ResultsList
                            albums={albums}
                            trackPlaylist={trackPlaylist}
                            setTrackPlaylist={setTrackPlaylist}
                            favorites={favorites}
                        />
                        : <p>Loading...</p>}
                    {pageMetadata.currentPage > 1 && pageMetadata.currentPage > pageMetadata.totalPages &&
                    <h2>Are you lost?</h2>
                    }
                </div>
            </div>
        </>

    )

}

export default SearchTab;