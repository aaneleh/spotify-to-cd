# spotify-to-cd
![Node.js version](https://img.shields.io/badge/node_js-24-green) ![GitHub commit activity](https://img.shields.io/github/commit-activity/m/aaneleh/spotify-to-cd) [![wakatime](https://wakatime.com/badge/user/63a62ebf-02b8-40ab-b01b-99f672dace05/project/04a09b83-1e69-4016-b5cc-2c080d408a13.svg)](https://wakatime.com/badge/user/63a62ebf-02b8-40ab-b01b-99f672dace05/project/04a09b83-1e69-4016-b5cc-2c080d408a13)

Script em node.js que recebe link de um album do spotify e faz o download de todas as suas músicas.

### Funcionalidades

- Listar todas as músicas do album informado pelo usuário via console
- Pesquisar músicas no youtube e baixar utilizando yt-dlp

- [TODO] Suporte para playlists
- [TODO] Preencher dados da música (artista, ano, numero, album)

### Como usar

0. Necessário [Node.js](https://nodejs.org/pt-br/download) instalado
1. Baixar arquivos do projeto
2. Baixar binário do [yt-dlp.exe](https://github.com/yt-dlp/yt-dlp/wiki/Installation) e adicionar .exe raiz do projeto
3. Criar .env com as variáveis de ambiente: [SPOTIFY_CLIENT_ID](https://developer.spotify.com/documentation/web-api), [SPOTIFY_CLIENT_SECRET](https://developer.spotify.com/documentation/web-api), [GOOGLE_API_KEY](https://outlierkit.com/resources/youtube-search-api/)
4. Rodar npm i para instalar as dependencias
4. Executar com npm run dev

### Documentações utilizadas

- Spotify API https://developer.spotify.com/documentation/web-api
- Youtube API Search https://outlierkit.com/resources/youtube-search-api/
- yt-dlp https://ostechnix.com/yt-dlp-tutorial/, 
- Node.js shell https://stackabuse.com/executing-shell-commands-with-node-js/