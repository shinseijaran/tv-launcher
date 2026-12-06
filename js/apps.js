// Edit this file to change the homescreen.
// Each row has a title and a list of tiles. "id" is the Tizen app ID,
// or use "url" instead to open a website in the TV's browser.
// Check an ID exists on the TV with (from a computer on the same network):
//   curl "http://<TV_IP>:8086/apps?q=<name>"   (the launcher's own service)
// "color" is the brand colour shown as the tile's glow and top bar.
// Max 5 tiles per row fit on screen.
// Logo: "logo" = Simple Icons slug, "tabler" = Tabler icon name, "wordmark" = text, "logoFile" = SVG in this repo.
var LAUNCHER_ROWS = [
    {
        title: '',
        tiles: [
            { name: 'Plex',        id: '3201512006963', logo: 'plex', color: '#e5a00d' },
            { name: 'TizenTube',   id: 'xvvl3S1bvH.TizenBrewStandalone', hint: 'Press Back twice, then OK on TizenTube', logo: 'youtube', color: '#ff0033' },
            { name: 'Netflix',     id: '3201907018807', logo: 'netflix', color: '#e50914' },
            { name: 'Prime Video', id: '3201910019365', logo: 'primevideo', color: '#00a8e1' },
            { name: 'Disney+',     id: '3201901017640', logoFile: 'assets/disney-plus.svg', color: '#1fb6c9' }
        ]
    },
    {
        title: '',
        tiles: [
            { name: 'HBO Max',     id: '3201601007230', logo: 'hbomax', color: '#7b2fff' },
            { name: 'Live TV',     page: 'live', tabler: 'device-tv', color: '#2ecc71' }
        ]
    }
];
