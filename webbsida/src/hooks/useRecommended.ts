import {useEffect, useState} from "react";
import type {Album} from "../util/types.ts";
import {getRecommended} from "../api/metadataProviderApi.ts";


export function useRecommended(reportError:(e:string) => void) {
    const [loading, setLoading] = useState<boolean>(false);
    const [albums, setAlbums] = useState<Album[]>([]);

    useEffect(() => {
        setLoading(true)
        getRecommended()
            .then(results =>
                setAlbums(results.sort((a, b) => b.title.localeCompare(a.title)))
            )
            .catch(e => reportError(e.message))
            .finally(() => setLoading(false));
    }, []);

    return {
        loading,
        albums
    };
}