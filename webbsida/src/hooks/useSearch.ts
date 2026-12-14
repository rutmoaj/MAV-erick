import {useEffect, useRef, useState} from "react";
import type {AlbumResults, SearchCriteria} from "../util/types.ts";
import {fetchAlbumGenres, fetchAlbumTitles, fetchArtistNames, searchFromApi} from "../api/metadataProviderApi.ts";
import {useSearchParams} from "react-router-dom";

export interface PageInfo {
    currentPage: number;
    pageSize: number;
    totalPages: number;
    totalResults: number;
}

const defaultInfo = {
    currentPage: 1,
    pageSize: 0,
    totalPages: 0,
    totalResults: 0,
}
const FIELDS = ["track", "album", "artist", "genre", "year"] as const;

function readCriteria(params: URLSearchParams): SearchCriteria {
    return Object.fromEntries(
        FIELDS.map(f => [f, params.get(f) ?? ""])
    ) as SearchCriteria;
}


export function useSearch(reportError: (e: string) => void) {
    const [results, setResults] = useState<AlbumResults | null>(null);
    const controllerRef = useRef<AbortController | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [refreshKey, setRefreshKey] = useState<number>(0);
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.toString();

    // QUERY SUGGESTIONS
    const [albumTitles, setAlbumTitles] = useState<string[]>([]);
    const [artistNames, setArtistNames] = useState<string[]>([]);
    const [albumGenres, setAlbumGenres] = useState<string[]>([]);

    useEffect(() => {
       fetchAlbumTitles().then(r => setAlbumTitles(r.toSorted()));
       fetchArtistNames().then(r => setArtistNames(r.toSorted()));
       fetchAlbumGenres().then(r =>
           setAlbumGenres(r.filter(s => s.length > 0).toSorted()));
    },[])


    useEffect(() => {
        setLoading(true)
        controllerRef.current?.abort();
        const controller = new AbortController();
        controllerRef.current = controller;

        const criteria = readCriteria(searchParams);
        const page = Number(searchParams.get("page")) || null;

        searchFromApi(criteria, page, controller.signal)
            .then(results => {
                if (controller.signal.aborted) return;
                setResults(results)
            })
            .catch(e => {
                if (controller.signal.aborted) return;
                reportError(e.message);
            })
            .finally(() => setLoading(false));
    }, [query, refreshKey]);

    useEffect(() => () => controllerRef.current?.abort(), []);

    function goToPage(page: number) {
        setSearchParams(prev => {
            const next = new URLSearchParams(prev);
            next.set("page", String(page));
            return next;
        });
    }

    const page = results?.page ?? 1;
    const totalPages = results?.totalPages ?? 1;

    return {
        results,
        nextPage: () => page < totalPages && goToPage(page + 1),
        prevPage: () => page > 1 && goToPage(page - 1),
        pageMetadata: results ? {
            currentPage: results.page,
            pageSize: results.pageSize,
            totalPages: results.totalPages,
            totalResults: results.totalResults,
        } : defaultInfo,
        loading,
        refresh: () => setRefreshKey(k => k + 1),
        suggestions: {
            artistNames,
            albumTitles,
            albumGenres
        }
    };
}