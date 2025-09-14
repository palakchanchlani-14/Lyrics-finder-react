import React, { useState } from 'react';
import axios from 'axios';
import './LyricsFinder.css';

function LyricsFinder() {
    const [artist, setArtist] = useState('');
    const [song, setSong] = useState('');
    const [lyrics, setLyrics] = useState('');

    function getLyrics() {
        if (song === "" || artist === "") {
            return;
        }
        axios.get(`https://api.lyrics.ovh/v1/${artist}/${song}`)
            .then(res => setLyrics(res.data.lyrics))
            .catch(err => setLyrics("Lyrics not found."));
    }

    return (
        <div className="lyrics-finder-container">
            <div className="lyrics-card">
                <h2 className="card-title">Lyrics Finder App</h2>
                <div className="input-group">
                    <input
                        className="input-field"
                        type="text"
                        placeholder="Artist Name"
                        onChange={(e) => setArtist(e.target.value)}
                    />
                    <input
                        className="input-field"
                        type="text"
                        placeholder="Song Name"
                        onChange={(e) => setSong(e.target.value)}
                    />
                </div>
                <button className="search-button" onClick={getLyrics}>Search</button>
                <div className="divider"></div>
                <div className="lyrics-display">
                    <pre>{lyrics}</pre>
                </div>
            </div>
        </div>
    );
}

export default LyricsFinder;
