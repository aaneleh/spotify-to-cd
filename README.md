# spotify-to-cd

Script em node.js que recebe link de um album do spotify e faz o download de todas as suas músicas.

### Funcionalidades

- Listar todas as músicas do album informado pelo usuário via console
- Pesquisar músicas no youtube e baixar utilizando yt-dlp

- [Em desenvolvimento] Suporte para playlists
- [Em desenvolvimento] Preencher dados da música (artista, ano, numero, album)

### Como usar

- Necessário yt-dlp.exe na raiz do projeto
- Necessário variáveis de ambiente: SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, GOOGLE_API_KEY

### Documentações utilizadas

- Spotify API https://developer.spotify.com/documentation/web-api
- Youtube API Search https://outlierkit.com/resources/youtube-search-api/
- yt-dlp https://ostechnix.com/yt-dlp-tutorial/, 
- Node.js shell https://stackabuse.com/executing-shell-commands-with-node-js/