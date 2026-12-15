import {useRef, useState} from "react";
import * as React from "react";


function LoginScreen({login, loading}: { login: (username: string, password: string) => void, loading:boolean }) {

    const [error, setError] = useState<string | null>(null);
    const userNameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);

    function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        const username: string | undefined = userNameRef.current?.value;
        const password: string | undefined = passwordRef.current?.value;

        if (!username || !password) {
            setError("Thy login info is incomplete.");
            return;
        }

        login(username, password);
    }

    return (
        <form className="login-register-form" onSubmit={handleSubmit}>
            <h2>Login</h2>

            <label>
                Username
                <input ref={userNameRef} type="text" placeholder="Enter username"/>
            </label>

            <label>
                Password
                <input ref={passwordRef} type="password" placeholder="Enter password"/>
            </label>
            { loading && <p className="form-loading">loading...</p> }
            {error && <p className="form-error">{error}</p>}

            <input className="submit-button" type="submit" value="Log in"/>
        </form>
    )

}

export default LoginScreen;