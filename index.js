const { exec } = require("child_process");
const axios = require('axios');
const fs = require("fs");

require('dotenv').config()
const CLIENT_ID = process.env.CLIENT_ID;
const CLIENT_SECRET = process.env.CLIENT_SECRET;
const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;
const ALBUM_ID = '7MLyEn1CPizpS8bjZ7zzrT';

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
            console.log(`stderr: ${stderr}`);
            return;
        }
        console.log(`stdout: ${stdout}`);
    });
}

/************* MAIN ************/
async function main() {
    
    
    const accessToken = await fetchToken();
    const ALBUM = await getAlbum(accessToken, ALBUM_ID);

    // TODO: Criar lista das músicas armazenando seu Nome, Artista, Album, Número da Faixa, Ano, Link do Youtube 
    const ARTIST_NAME = ALBUM.artists[0].name;
    const TRACK_NAME = ALBUM.tracks.items[0].name;

    const YOUTUBE_LINK = await getYoutubeLink(TRACK_NAME, ARTIST_NAME);
    downloadAudioFromYoutube(YOUTUBE_LINK, ALBUM.name, TRACK_NAME);

    /* 
    Teste:
    downloadAudioFromYoutube('YTUL3W1ociU', 'Ego Death At A Bachelorette Party', 'Good Ol Days'); */
}

main();