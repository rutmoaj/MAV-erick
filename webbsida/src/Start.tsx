import { useState } from "react";

function Start(){
    useState(() => {
        fetch("http://localhost:9000/metadata")
    },[]);

    return (
        <main>
            <h1>Welcome!</h1>
            <h2>Browse albums</h2>
            <ul>
                <li><a href="#">Album 1</a></li>
                <li><a href="#">Album 2</a></li>
                <li><a href="#">Album 3</a></li>
            </ul>
        </main>
    );
}

export default Start;