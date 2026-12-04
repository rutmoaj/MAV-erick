import {useState} from "react";

export type Tab = "Search" | "Recommended" | "Your Favorites" | "About";

export function useFrontPage() {
    const tabs: Tab[] = ["Search", "Recommended", "Your Favorites", "About"];
    const [currentTab, setCurrentTab] = useState<Tab>("Search");

    return {
        currentTab,
        setCurrentTab,
        tabs
    }

}