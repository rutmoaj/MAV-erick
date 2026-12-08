import {useEffect, useState} from "react";
import type {Album} from "../util/types.ts";
import {searchFromApi} from "../api/metadataProviderApi.ts";


export function useRecommended(reportError:(e:string) => void) {
    const [loading, setLoading] = useState<boolean>(false);
    const [albums, setAlbums] = useState<Album[]>([]);

    useEffect(() => {
        setLoading(true)
        searchFromApi({}, null)
            .then(results => {
                setAlbums(results.results.reverse())
            })
            .catch(e => {
                reportError(e.message);
            })
            .finally(() => setLoading(false));
    }, []);

    return {
        loading,
        albums
    };
}