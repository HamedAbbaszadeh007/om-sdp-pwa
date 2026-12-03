# OMSDP Web GIS PWA

A small client-side PWA starter using HTML, CSS, JavaScript, Leaflet and OpenStreetMap.

## Run locally
1. Open this folder in VS Code.
2. Start the project with the Live Server extension.
3. Open the shown `http://localhost:...` address.

Do not open `index.html` directly as a `file://` URL. Service workers require localhost or HTTPS.

## Features
- OpenStreetMap map centered on Jahrom.
- Example marker.
- Browser geolocation button.
- Web app manifest and service worker.
- App-shell caching for basic offline access to the page files.

## Important offline limitation
This starter does **not** cache OSM map tiles. The map tiles and Leaflet library are loaded from the internet, so the map itself needs a connection. Do not bulk-download or pre-cache tiles from the public `tile.openstreetmap.org` service. For production/offline maps, use a tile provider whose terms explicitly permit your intended caching or host your own tile service.

## Next steps
Add parcel GeoJSON, layer controls, feature selection, local data storage, and a properly licensed offline basemap.
