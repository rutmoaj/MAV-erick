import {useEffect, useRef, useState} from "react";
import type {AlbumResults, SearchCriteria} from "../util/types.ts";
import {searchFromApi} from "../api/metadataProviderApi.ts";

let lastSearchCriteria = {}

export function useSearch(reportError:(e:string) => void) {

    const [results, setResults] = useState<AlbumResults | null>(null);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const controllerRef = useRef<AbortController | null>(null);

    useEffect(() => {
        search({}, null);
    }, []);


    function search(searchCriteria:SearchCriteria, page:number | null):void {
        controllerRef.current?.abort();
        const controller = new AbortController();
        controllerRef.current = controller;

        searchFromApi(searchCriteria, page, controller.signal)
            .then(results => {
                if (controller.signal.aborted) return;
                lastSearchCriteria = searchCriteria;
                setResults(results)
            })
            .catch(e => {
                if (controller.signal.aborted) return;
                reportError(e.message);
            });
    }

    useEffect(() => () => controllerRef.current?.abort(), []);

    function prevPage(){
        if(!results) return;
        if(currentPage <= 0) return;
        setCurrentPage(prev => prev - 1)
    }

    function nextPage(){
        if(!results) return;
        if(currentPage >= results.totalPages) return;
        setCurrentPage(prev => prev + 1)
    }

    useEffect(() => {
        search(lastSearchCriteria, currentPage);
    }, [currentPage]);

    return {
        results,
        search,
        nextPage,
        prevPage,
    };
}