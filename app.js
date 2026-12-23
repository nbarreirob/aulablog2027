// Coordenadas aproximadas del punto de encuentro en La Benéfica, Infiesto.
// Verifica el pin sobre el terreno antes de publicar la versión definitiva.
const venue = [43.3477, -5.3672];
const map = L.map('map', { scrollWheelZoom: false }).setView(venue, 16);

L.tileLayer(
  'https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=cb1_5uo6_1_a7cb157c32bab3816adc13a6',
  {
    maxZoom: 20,
    attribution:
      '&copy; OpenStreetMap contributors &copy; CARTO'
  }
).addTo(map);

const markerIcon = L.divIcon({
  className: 'custom-marker',
  html: '<span style="display:block;width:22px;height:22px;background:#f47735;border:4px solid white;border-radius:50%;box-shadow:0 2px 10px #18374655"></span>',
  iconSize: [22, 22],
  iconAnchor: [11, 11]
});

const marker = L.marker(venue, { icon: markerIcon }).addTo(map);
marker.bindPopup(
  '<div class="popup-title">La Benéfica · Sede del encuentro</div>' +
  '<div class="popup-text">XXII Encuentro aulaBLOG 2027<br>2, 3 y 4 de julio · Infiesto</div>' +
  '<p><a href="https://www.google.com/maps/search/?api=1&query=La+Ben%C3%A9fica+de+Pilo%C3%B1a+Infiesto" target="_blank" rel="noopener">Cómo llegar ↗</a></p>'
);

document.querySelector('[data-target="venue"]').addEventListener('click', () => {
  map.setView(venue, 17);
  marker.openPopup();
});

document.getElementById('placeSearch').addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && event.target.value.trim()) {
    const term = event.target.value.trim().toLowerCase();
    if ('la benéfica infiesto sede encuentro'.includes(term) || term.includes('benéfica')) {
      map.setView(venue, 17);
      marker.openPopup();
    } else {
      event.target.value = '';
      event.target.placeholder = 'Todavía no hay más puntos publicados';
    }
  }
});

setTimeout(() => map.invalidateSize(), 250);
