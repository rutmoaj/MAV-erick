import {useEffect, useRef, useState} from "react";
import type {AlbumResults, SearchCriteria} from "../util/types.ts";
import {searchFromApi} from "../api/metadataProviderApi.ts";

let lastSearchCriteria: SearchCriteria|null = null;

export interface PageInfo {
    currentPage: number;
    pageSize: number;
    totalPages: number;
    totalResults: number;
}

export function useSearch(reportError:(e:string) => void) {
    const [results, setResults] = useState<AlbumResults | null>(null);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const controllerRef = useRef<AbortController | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [pageMetadata, setPageMetadata] = useState<PageInfo>({
        currentPage: 1,
        pageSize: 0,
        totalPages: 1,
        totalResults: 0
    })


    function search(searchCriteria:SearchCriteria, page:number | null):void {
        setResults(null)
        setLoading(true)
        controllerRef.current?.abort();
        const controller = new AbortController();
        controllerRef.current = controller;

        searchFromApi(searchCriteria, page, controller.signal)
            .then(results => {
                if (controller.signal.aborted) return;
                lastSearchCriteria = searchCriteria;
                setResults(results)
                setCurrentPage(results.page)
                setPageMetadata({
                    currentPage: results.page,
                    pageSize: results.pageSize,
                    totalPages: results.totalPages,
                    totalResults: results.totalResults
                })
            })
            .catch(e => {
                if (controller.signal.aborted) return;
                reportError(e.message);
            })
            .finally(() => setLoading(false));
    }

    useEffect(() => () => controllerRef.current?.abort(), []);

    function prevPage(){
        if(!results) return;
        if(currentPage <= 1) return;
        setCurrentPage(prev => prev - 1)
    }

    function nextPage(){
        if(!results) return;
        if(currentPage >= results.totalPages) return;
        setCurrentPage(prev => prev + 1)
    }

    useEffect(() => {
        if(!lastSearchCriteria) return;
        search(lastSearchCriteria, currentPage);
    }, [currentPage]);

    useEffect(() => {
        search({},null);
    }, []);

    return {
        results,
        search,
        nextPage,
        prevPage,
        pageMetadata,
        loading
    };
}