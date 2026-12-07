import { createRoot } from 'react-dom/client'
import './index.css'
import './app.css'
import FrontPage from "./FrontPage.tsx";
import { createBrowserRouter, RouterProvider, type LoaderFunctionArgs } from "react-router-dom";
import {TABS} from "./components/Tabs.tsx";
import NotFound from "./components/NotFound.tsx";

function loadFrontPage({params}: LoaderFunctionArgs<any>): string {
    const tab = params.currentTab;
    if (!tab) {
        return "search"
    }
    if(!Object.keys(TABS).includes(tab)){
        throw new Error("What the hell is " + tab);
    }
    return tab;
}

const router = createBrowserRouter([
    {
        path: '/:currentTab?',
        loader: loadFrontPage,
        element: <FrontPage/>,
        errorElement: <NotFound/>,
        HydrateFallback: () => <div>Loading...</div>
    }
])

createRoot(document.getElementById('root')!).render(
    <RouterProvider router={router}/>
)
