import {useEffect, useRef, useState} from "react";
import type {AlbumResults, SearchCriteria} from "../util/types.ts";
import {searchFromApi} from "../api/metadataProviderApi.ts";


export function useSearch(reportError:(e:string) => void) {

    const [results, setResults] = useState<AlbumResults | null>(null);
    const controllerRef = useRef<AbortController | null>(null);

    useEffect(() => {
        search({});
    }, []);


    function search(searchCriteria:SearchCriteria):void {
        controllerRef.current?.abort();
        const controller = new AbortController();
        controllerRef.current = controller;

        searchFromApi(searchCriteria, controller.signal)
            .then(results => {
                if (controller.signal.aborted) return;
                setResults(results)
            })
            .catch(e => {
                if (controller.signal.aborted) return;
                reportError(e.message);
            });
    }

    useEffect(() => () => controllerRef.current?.abort(), []);

    return {
        results,
        search
    };
}