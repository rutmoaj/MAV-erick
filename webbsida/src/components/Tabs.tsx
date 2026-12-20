import {useNavigate} from "react-router-dom";

type TabsProps = {
    currentTab: string;
}

export const TABS = {
    search: "Search",
    recommended: "Recommended",
    favorites: "Your Favorites",
    about: "About",
    users: "Users",
}

function Tabs({currentTab}: TabsProps) {
    const navigate = useNavigate();

    return(
        <div className="tabs">
            {Object.entries(TABS).map(([url, name]) =>
                <div
                    onClick={() => navigate("/" + url)}
                    key={url}
                    className={"no-select tab-button" + (currentTab === url ? " active" : "")}
                >{name}</div>
            )}
        </div>
    );
}

export default Tabs;