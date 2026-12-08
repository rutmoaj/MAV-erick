import type {SearchCriteria} from "../util/types.ts";
import {useEffect, useState} from "react";
import {scanDatabase} from "../api/metadataProviderApi.ts";
import {useSearchParams} from "react-router-dom";

function ResetDatabaseButton({search, reportError}: {
    search: (s: SearchCriteria, p: number | null) => void,
    reportError: (s: string) => void
}) {

    const [,setSearchParams] = useSearchParams();
    const [loading, setLoading] = useState<boolean>(false);
    const [done, setDone] = useState<boolean>(false);
    const [failed, setFailed] = useState<boolean>(false);

    function handleReset() {
        setLoading(true);
        scanDatabase()
            .then(() => {
                setDone(true)
                setSearchParams(new URLSearchParams())
                search({}, null);
            })
            .catch(e => {
                reportError(e.message);
                setFailed(true);
            })
            .finally(() => setLoading(false));
    }

    useEffect(() => {
        if(!done) return;
        let timeout = setTimeout(() => setDone(false), 1000);
        return () => clearTimeout(timeout);
    },[done])

    useEffect(() => {
        if(!failed) return;
        let timeout = setTimeout(() => setFailed(false), 1000);
        return () => clearTimeout(timeout);
    },[failed])

    function resolveMessage(){
        if(loading){
            return <span>Loading...</span>;
        } else if (failed){
            return <span style={{color: "red"}}>Failed!</span>;
        } else if(done){
            return <span style={{color: "green"}}>Success!</span>;
        }
        return null;
    }

    return (
        <div className="rebuild-database-div">
            <button onClick={handleReset}>Sync database</button>
            {resolveMessage()}
        </div>
    );
}

export default ResetDatabaseButton;