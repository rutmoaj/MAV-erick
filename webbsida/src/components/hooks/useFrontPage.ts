import {useState} from "react";
import type {Track} from "../../util/types.ts";

export type Tab = "search" | "about";

export function useFrontPage() {
    const tabs:Tab[] = ["search", "about"];
    const [currentTab, setCurrentTab] = useState<Tab>("search");
    const [selectedTrack, setSelectedTrack] = useState<Track | null>(null);


    return {
        currentTab,
        setCurrentTab,
        selectedTrack,
        setSelectedTrack
    }

}