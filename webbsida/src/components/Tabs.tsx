import type {Tab} from "../hooks/useFrontPage.ts";

type TabsProps = {
    tabs: Tab[];
    currentTab: Tab;
    setCurrentTab: (tab: Tab) => void;
}

function Tabs({tabs, currentTab, setCurrentTab}: TabsProps) {

    return(
        <div className="tabs">
            {tabs.map((tab) =>
                <div
                    key={tab}
                    className={"no-select tab-button" + (currentTab === tab ? " active" : "")}
                    onClick={() => setCurrentTab(tab)}
                >{tab}</div>
            )}
        </div>
    );
}

export default Tabs;