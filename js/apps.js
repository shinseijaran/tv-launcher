// Edit this file to change the homescreen.
// Each row has a title and a list of tiles. "id" is the Tizen app ID,
// or use "url" instead to open a website in the TV's browser.
// Check an ID exists on the TV with (from a computer on the same network):
//   curl "http://<TV_IP>:8086/apps?q=<name>"   (the launcher's own service)
// "color" is the brand colour shown as the tile's glow and top bar.
// Max 5 tiles per row fit on screen.
var LAUNCHER_ROWS = [
    {
        title: '',
        tiles: [
            { name: 'Plex',        id: '3201512006963', color: '#e5a00d' },
            { name: 'YouTube',     id: 'xvvl3S1bvH.TizenBrewStandalone', module: { moduleName: '@foxreis/tizentube', moduleType: 'npm' }, color: '#ff0033' },
            { name: 'Netflix',     id: '3201907018807', color: '#e50914' },
            { name: 'Prime Video', id: '3201910019365', color: '#00a8e1' },
            { name: 'Disney+',     id: '3201901017640', color: '#1fb6c9' }
        ]
    }
];
