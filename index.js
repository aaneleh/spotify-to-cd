require('dotenv').config()
const axios = require('axios');

const CLIENT_ID = process.env.CLIENT_ID;
const CLIENT_SECRET = process.env.CLIENT_SECRET;
const ALBUM_ID = '6kG4hK9mWCIzMdxOPciwe0';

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

    return res.data.tracks.items;
    
    //criar pasta com res.data.name
    //Salvar nome do artista res.data.artists[0].name
    //Lista de músicas: res.data.tracks.items
        //res.data.tracks.items[0].name
        //res.data.tracks.items[0].track_number
}


async function getYoutubeLink(trackName, artistName) {
    const res = await axios.get(`https://api.spotify.com/v1/albums/${albumId}?market=BR`, {
        headers: {
            'Authorization': `Bearer ${accessToken}`
        }
    });

    return res.data.tracks.items;
}


/************* MAIN ************/

async function main() {
    const accessToken = await fetchToken();
    const album = await getAlbum(accessToken, ALBUM_ID);
    console.log(album);
}
main();

/* 
To include additional details in the filename, such as the title, uploader name, upload date, and playlist name, use the following format:

audio only (mp3): 
yt-dlp -x --audio-format mp3 https://www.youtube.com/watch?v=t5b20oLaIaw

./yt-dlp https://www.youtube.com/watch?v=f_W3ptdAPUk
*/