import {useRef, useState} from "react";
import * as React from "react";


function RegisterScreen({register, loading}: { register: (username: string, name: string, password: string) => void, loading:boolean }) {

    const [error, setError] = useState<string | null>(null);
    const userNameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const passwordRef2 = useRef<HTMLInputElement>(null);
    const nameRef = useRef<HTMLInputElement>(null);

    function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        const username: string | undefined = userNameRef.current?.value;
        const password: string | undefined = passwordRef.current?.value;
        const password2: string | undefined = passwordRef2.current?.value;
        const name: string | undefined = nameRef.current?.value;

        if (!username || !password || !password2 || !name) {
            setError("Thy registration info is incomplete.");
            return;
        }

        if(password !== password2) {
            setError("Thy passwords do not match");
            return;
        }

        if(password.length < 6) {
            setError("Thy password is too short");
            return;
        }

        if(username.length < 3){
            setError("Thy username is too short");
            return;
        }

        register(username, name, password);
    }

    return (
        <form className="login-register-form" onSubmit={handleSubmit}>
            <h2>Register</h2>

            <label>
                Mortal Name
                <input ref={nameRef} type="text"/>
            </label>

            <label>
                Username
                <input ref={userNameRef} type="text"/>
            </label>

            <label>
                Password
                <input ref={passwordRef} type="password"/>
            </label>

            <label>
                Confirm password
                <input ref={passwordRef2} type="password"/>
            </label>

            { loading && <p className="form-loading">loading...</p> }
            {error && <p className="form-error">{error}</p>}

            <input className="submit-button" type="submit" value="Register if you dare"/>
        </form>
    )

}

export default RegisterScreen;