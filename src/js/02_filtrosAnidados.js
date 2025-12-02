import { acercamientoEntidad } from "./03_acercamientoFiltro.js";

export function filtrosAnidados(map) {
  const filtroPrimario = document.getElementById('filtro1');
  const filtroSecundario = document.getElementById('filtro2');

  let geojsonData; // guardará los datos del GeoJSON

  // === Cargar el GeoJSON ===
  fetch('./src/assets/data/snp_completo_2024-2025.geojson')
    .then(res => res.json())
    .then(data => {
      geojsonData = data;

      // Obtener entidades primarias únicas (estados)
      const entPrimarias = [...new Set(data.features.map(f => f.properties.DESC_AREA_CONOCIMIENTO))];
      entPrimarias.sort();

      // Llenar el primer select
      entPrimarias.forEach(entidad => {
        const opt = document.createElement('option');
        opt.value = entidad;
        opt.textContent = entidad;
        filtroPrimario.appendChild(opt);
      });
    });

  // === Evento: cambio en el primer filtro (estado) ===
  filtroPrimario.addEventListener('change', () => {
    const elementoSeleccionado = filtroPrimario.value;

    // Reiniciar segundo select (estados)
    filtroSecundario.innerHTML = '<option value="">-- Selecciona un estado --</option>';
    filtroSecundario.disabled = !elementoSeleccionado;

    if (!elementoSeleccionado) {
      // Si no hay estado seleccionado, mostrar toda la capa
      map.setFilter('snp_layer', null);
      return;
    }
    // Acercamiento a entidad seleccionada
    acercamientoEntidad(
      map,
      './src/assets/data/entidades_estatales.geojson',
      'NOMGEO',
      elementoSeleccionado
    )

    // Filtrar estados que correspondan al estado seleccionado
    const estados = [
      ...new Set(
        geojsonData.features
          .filter(f => f.properties.DESC_AREA_CONOCIMIENTO === elementoSeleccionado)
          .map(f => f.properties.nom_estado)
      )
    ];
    estados.sort();

    // Llenar el segundo select
    estados.forEach(estado => {
      const opt = document.createElement('option');
      opt.value = estado;
      opt.textContent = estado;
      filtroSecundario.appendChild(opt);
    });



    // Mostrar solo el estado seleccionado en el mapa
    map.setFilter('snp_layer', ['==', ['get', 'DESC_AREA_CONOCIMIENTO'], elementoSeleccionado]);
  });

  // === Evento: cambio en el segundo filtro (estado) ===
  filtroSecundario.addEventListener('change', () => {
    const estadoseleccionado = filtroSecundario.value;
    const elementoSeleccionado = filtroPrimario.value;

    if (!estadoseleccionado) {
      // Si no hay municipio seleccionado, mostrar todo el estado
      map.setFilter('snp_layer', ['==', ['get', 'DESC_AREA_CONOCIMIENTO'], elementoSeleccionado]);
    } else {
      // Mostrar solo el municipio seleccionado
      map.setFilter('snp_layer', ['==', ['get', 'nom_estado'], estadoseleccionado]);
    }
     // Acercamiento a estados
    // Acercamiento a entidad seleccionada
    acercamientoEntidad(
      map,
      './src/assets/data/entidades_estatales.geojson',
      'NOMGEO',
      estadoseleccionado
    )
  });

 




}

