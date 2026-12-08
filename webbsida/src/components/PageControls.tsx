import type {PageInfo} from "../hooks/useSearch.ts";
import SvgIcon from "./SvgIcon.tsx";
import nextPageIcon from "../assets/nextpage.svg"
import prevPageIcon from "../assets/prevpage.svg"

type PageControlProps = {
    pageInfo: PageInfo,
    nextPage: () => void,
    prevPage: () => void,
}

function PageControls({pageInfo, nextPage, prevPage}: PageControlProps) {

    const startIndex = Math.min(pageInfo.totalResults, (pageInfo.currentPage - 1) * pageInfo.pageSize + 1);
    const endIndex = Math.min(pageInfo.totalResults, startIndex + pageInfo.pageSize);

    return (
        <div className="page-control no-select">
            <p>{pageInfo.totalResults} results ({startIndex} - {endIndex})</p>
            <div className="page-arrows">
                <SvgIcon
                    label={"previous page"}
                    icon={prevPageIcon}
                    onClick={() => prevPage()}
                    disabled={pageInfo.currentPage <= 1}
                />
                <span
                    className="no-select">Page {pageInfo.currentPage.toString().padStart(pageInfo.totalPages.toString().length, "0")} of {pageInfo.totalPages}</span>

                <SvgIcon
                    label={"next page"}
                    icon={nextPageIcon}
                    onClick={() => nextPage()}
                    disabled={pageInfo.currentPage >= pageInfo.totalPages}
                />
            </div>
        </div>
    );
}

export default PageControls;