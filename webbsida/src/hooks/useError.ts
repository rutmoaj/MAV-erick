import {useEffect, useState} from "react";

export const ERROR_TIMEOUT = 4000;

export interface ErrorMessage {
    message: string;
    count: number;
}

export function useError() {

    const [error, setError] = useState<ErrorMessage | null>(null)

    useEffect(() => {
        if (!error) return;

        let timeout = setTimeout(() => {
            setError(null)
        }, ERROR_TIMEOUT);

        return () => clearTimeout(timeout);
    }, [error])

    function reportError(newError: string) {
        setError(prev => {
            return {
                message: newError,
                count: prev ? prev.count + 1 : 1,
            }
        })
    }

    return {
        error,
        reportError
    }
}