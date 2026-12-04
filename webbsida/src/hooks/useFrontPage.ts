import {useState} from "react";

export type Tab = "search" | "about";

export function useFrontPage() {
    const tabs: Tab[] = ["search", "about"];
    const [currentTab, setCurrentTab] = useState<Tab>("search");

    return {
        currentTab,
        setCurrentTab,
        tabs
    }

}