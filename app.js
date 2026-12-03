// Create the map, initially centered on Jahrom, Iran.
const map = L.map('map').setView([28.5, 53.55], 13);

// OpenStreetMap standard raster tiles.
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

// Example location marker.
L.marker([28.5, 53.55])
  .addTo(map)
  .bindPopup('Welcome to OMSDP');

// Ask the browser for the device location after a button click.
document.getElementById('locateBtn').addEventListener('click', () => {
  map.locate({ setView: true, maxZoom: 16, enableHighAccuracy: true });
});

map.on('locationfound', (event) => {
  L.marker(event.latlng).addTo(map)
    .bindPopup('Your location').openPopup();
  L.circle(event.latlng, { radius: event.accuracy }).addTo(map);
});

map.on('locationerror', () => {
  alert('Unable to find your location. Check location permission and HTTPS.');
});

// Register the service worker for PWA support.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .catch(error => console.error('Service worker registration failed:', error));
  });
}
