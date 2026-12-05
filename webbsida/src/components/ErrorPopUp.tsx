import {useEffect, useState} from "react";
import {ERROR_TIMEOUT, type ErrorMessage} from "../hooks/useError.ts";
import errorImage from "../assets/error.jpg"

function ErrorPopUp({error}:{error:ErrorMessage}) {

    // This is for the transition out
    const [Dissolving, setDissolving] = useState<boolean>(false);


    useEffect(() => {
        let timeout = setTimeout(() => {
            setDissolving(true);
        },ERROR_TIMEOUT - 500)
        return () => clearTimeout(timeout)
    }, [error]);

    return (
        <div className={`error-pop-up ${Dissolving ? "error-dissolving" : ""}`}>
            <h2>ERROR</h2>
            <img src={errorImage} alt="Oh no, Error!"/>
            <p>{error.message}</p>
        </div>
    )
}

export default ErrorPopUp;