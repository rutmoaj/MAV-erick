import {useEffect, useState} from "react";

function Start(){

    const [tracks, setTracks] = useState<any[]>([]);

    useEffect(() => {
        fetch("http://localhost:9000/metadata")
            .then(res => res.json())
            .then(setTracks);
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
            {
                tracks.map((track) => (
                    <div key={track.hashId}>
                        <p>{track.title}</p>
                        <img style={{width: "200px", height: "200px"}} src={track.coverThumbnailUrl} alt=""/>
                        <audio controls={true} src={track.fileUrl}/>
                    </div>
                ))

            }
        </main>
    );
}

export default Start;