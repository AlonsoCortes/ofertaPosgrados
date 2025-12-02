export function cargarCapas(map) {
  const estilos = getComputedStyle(document.documentElement);

  map.on('load', () => {
    // === Capa de municipios ===
    map.addSource('municipios_source', {
      type: 'geojson',
      data: './src/assets/data/entidades_municipal.geojson'
    });

    map.addLayer({
      id: 'municipios_layer',
      type: 'line',
      source: 'municipios_source',
      paint: {
        'line-color': '#000000ff',
        'line-width': 0.1,
        'line-opacity': 0.1,
      }
    });
    // === Capa de estados ===
    map.addSource('estados_source', {
      type: 'geojson',
      data: './src/assets/data/entidades_estatales.geojson'
    });

    map.addLayer({
      id: 'estados_layer',
      type: 'line',
      source: 'estados_source',
      paint: {
        'line-color': '#000000ff',
        'line-width': 0.5,
        'line-opacity': 1,
      }
    });
    
    // === Capa de posgrados ===
    map.addSource('snp_source', {
      type: 'geojson',
      data: './src/assets/data/snp_completo_2024-2025.geojson'
    });

    map.addLayer({
      id: 'snp_layer',
      type: 'circle',
      source: 'snp_source',
      paint: {
        'circle-color': '#A3E4D7',
        'circle-radius': 4,
        'circle-stroke-width': 0.1,
        'circle-stroke-color': '#000000ff'
        }
    })
    // === Popup para la capa SNP ===
    map.on('click', 'snp_layer', (e) => {
      const propiedades = e.features[0].properties;

      // Construcción del contenido del popup
      const contenido = `
        <strong>Programa:</strong> ${propiedades.PROGRAMA || "N/A"}<br>
        <strong>Institución:</strong> ${propiedades.INSTITUCION || "N/A"}<br>    
        
      `;

      new maplibregl.Popup()
        .setLngLat(e.lngLat)
        .setHTML(contenido)
        .addTo(map);
    });

    // Cambiar cursor a "pointer" cuando pase sobre un punto
    map.on('mouseenter', 'snp_layer', () => {
      map.getCanvas().style.cursor = 'pointer';
    });
    map.on('mouseleave', 'snp_layer', () => {
      map.getCanvas().style.cursor = '';
    });

    
    ;











  })
}