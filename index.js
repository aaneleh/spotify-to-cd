const { exec } = require("child_process");
const readline = require("readline-sync");
const axios = require('axios');
const fs = require("fs");
const prompts = require('prompts');

require('dotenv').config()
const CLIENT_ID = process.env.SPOTIFY_CLIENT_ID;
const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET;
const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

async function fetchToken() {
    const res = await axios.post(
        'https://accounts.spotify.com/api/token',
        new URLSearchParams({
            'grant_type': 'client_credentials',
            'client_id': CLIENT_ID,
            'client_secret': CLIENT_SECRET
        })
    );
    return res.data.access_token;
}

async function getAlbum(accessToken, albumId) {
    const res = await axios.get(`https://api.spotify.com/v1/albums/${albumId}?market=BR`, {
        headers: {
            'Authorization': `Bearer ${accessToken}`
        }
    });
    return res.data;
}

async function getYoutubeLink(trackName, artistName) {
    const response = await axios.get('https://www.googleapis.com/youtube/v3/search', {
        params: {
            'part': 'snippet',
            'q': `${artistName} - ${trackName}`,
            'type': 'video',
            'maxResults': '1',
            'order': 'relevance',
            'key': GOOGLE_API_KEY
        }
    });
    return response.data.items[0].id.videoId
}

async function downloadAudioFromYoutube(youtubeLink, albumName, trackName) {
    exec(`yt-dlp -o ${albumName.replace(/ /g,"_")}/${trackName.replace(/ /g,"_")}.mp3 https://www.youtube.com/watch?v=${youtubeLink}`, (error, stdout, stderr) => {
        if (error) {
            console.log(`error: ${error.message}`);
            return;
        }
        if (stderr) {
            fs.rename(`${albumName.replace(/ /g,"_")}/${trackName.replace(/ /g,"_")}.mp3`, `${albumName.replace(/ /g,"_")}/${trackName}.mp3`, ()=>{
                console.log(`${trackName} downloaded!`);
            });
            return;
        }
    });
}

/************* MAIN ************/
async function main() {
    const accessToken = await fetchToken();
    let tracks = [];

    let albumLink = String(readline.question("Link do album: "));
    const ALBUM = await getAlbum(accessToken, albumLink.replace("https://open.spotify.com/intl-pt/album/", "").split("?")[0]);

    for(const track of ALBUM.tracks.items){
        tracks.push({
            artist: track.artists,
            name: track.name,
            album: ALBUM.name,
            number: track.track_number
        })
    }

    for(const track of tracks){
        track.youtubeLink = await getYoutubeLink(track.name, track.artist[0].name);
        downloadAudioFromYoutube(track.youtubeLink, track.album, track.name);
        console.log(`${track.artist[0].name} - ${track.name} - ${track.album} - ${track.number} - ${track.youtubeLink}`);
    }
}

main();

/* //PLAYLIST 
async function getPlaylist(accessToken, playlistId) {
    const res = await axios.get(`https://api.spotify.com/v1/playlists/${playlistId}`, {
        headers: {
            'Authorization': `Bearer ${accessToken}`
        }
    });
    return res.data;
}

async function main() {
    (async () => {
        type = await prompts({
            type: 'select',
            name: 'type',
            message: 'Selecione:',
            choices: [
                { title: 'Album', value: 'album' },
                { title: 'Playlist', value: 'playlist' }
            ],
        });
    })();

    if(type.type === 'playlist'){

    } else if(type.type === 'album'){

    }
}
*/