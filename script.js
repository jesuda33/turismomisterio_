
// =====================================================
// ARCHIVOS MISTERIOSOS
// JAVASCRIPT GENERAL DEL SITIO
// =====================================================


// =====================================================
// 1. TRADUCCIONES DE LA PAGINA
// =====================================================

const traducciones = {

    es: {
        inicio: "Inicio",
        mitos: "Mitos y Leyendas",
        ovnis: "Ovnis",
        lugares: "Lugares Misteriosos",
        paranormal: "Fenómenos Paranormales",

        descripcionInicio:
            "¡Explora los misterios del Atlántico! Haz clic en los íconos del mapa y descubre lugares enigmáticos, relatos sorprendentes, leyendas y experiencias que forman parte del patrimonio misterioso del departamento.",

        tituloMapa:
            "EXPLORA EL ATLÁNTICO",

        descripcionMapa:
            "¡Explora los misterios del Atlántico! Haz clic en los íconos del mapa y descubre lugares enigmáticos, relatos sorprendentes, leyendas y experiencias que forman parte del patrimonio misterioso del departamento.",

        creditosMapa:
            "Mapa: CARTO | Datos: OpenStreetMap",

        ariaMapa:
            "Mapa interactivo de lugares misteriosos del Atlántico"
    },

    en: {
        inicio: "Home",
        mitos: "Myths and Legends",
        ovnis: "UFOs",
        lugares: "Mysterious Places",
        paranormal: "Paranormal Phenomena",

        descripcionInicio:
            "Explore the mysteries of Atlántico! Click on the map icons to discover enigmatic places, fascinating stories, legends, and experiences that are part of the department's mysterious heritage.",

        tituloMapa:
            "EXPLORE ATLÁNTICO",

        descripcionMapa:
            "Explore the mysteries of Atlántico! Click on the map icons to discover enigmatic places, fascinating stories, legends, and experiences that are part of the department's mysterious heritage.",

        creditosMapa:
            "Map: CARTO | Data: OpenStreetMap",

        ariaMapa:
            "Interactive map of mysterious places in Atlántico"
    }

};


// =====================================================
// 2. TRADUCCIONES DE LOS MARCADORES
// =====================================================

const nombresMarcadores = {

    es: {

        "Mitos y Leyendas": "Mitos y Leyendas",
        "Ovnis": "Ovnis",
        "Lugares Misteriosos": "Lugares Misteriosos",
        "Fenómenos Paranormales": "Fenómenos Paranormales",

        "La Novia de Puerto Colombia": "La Novia de Puerto Colombia",
        "Castillo de la Alborada": "Castillo de la Alborada",
        "Túneles del centro histórico": "Túneles del centro histórico",
        "Historias de Barrio Abajo": "Historias de Barrio Abajo",
        "La noche en la Ciénaga de Malambo": "La noche en la Ciénaga de Malambo",
        "Los secretos ancestrales de Tubará": "Los secretos ancestrales de Tubará",

        "OVNIS sobre Barranquilla": "OVNIS sobre Barranquilla",
        "Luces sobre Puerto Colombia": "Luces sobre Puerto Colombia",
        "El cielo de Sabanalarga": "El cielo de Sabanalarga",
        "Las luces de Punta Astilleros": "Las luces de Punta Astilleros",
        "Una noche frente al Caribe": "Una noche frente al Caribe",
        "El cielo sobre Piojó": "El cielo sobre Piojó",

        "Cementerio Universal": "Cementerio Universal",
        "Cementerio Calancala": "Cementerio Calancala",
        "Antiguo Hospital de Barranquilla": "Antiguo Hospital de Barranquilla",
        "Los muertos de la Universidad Libre": "Los muertos de la Universidad Libre",
        "Hotel El Prado": "Hotel El Prado",
        "El Seguro Social antiguo": "El Seguro Social antiguo",

        "Nazis en Barranquilla": "Nazis en Barranquilla",
        "La Masacre de las Bananeras": "La Masacre de las Bananeras",
        "Los misterios del río Magdalena": "Los misterios del río Magdalena",
        "La Cueva y Gabriel García Márquez": "La Cueva y Gabriel García Márquez",
        "Relatos del Embalse del Guájaro": "Relatos del Embalse del Guájaro",
        "Voces y relatos de Usiacurí": "Voces y relatos de Usiacurí"

    },

    en: {

        "Mitos y Leyendas": "Myths and Legends",
        "Ovnis": "UFOs",
        "Lugares Misteriosos": "Mysterious Places",
        "Fenómenos Paranormales": "Paranormal Phenomena",

        "La Novia de Puerto Colombia": "The Bride of Puerto Colombia",
        "Castillo de la Alborada": "Alborada Castle",
        "Túneles del centro histórico": "Historic Center Tunnels",
        "Historias de Barrio Abajo": "Stories from Barrio Abajo",
        "La noche en la Ciénaga de Malambo": "Night at Malambo Swamp",
        "Los secretos ancestrales de Tubará": "The Ancestral Secrets of Tubará",

        "OVNIS sobre Barranquilla": "UFOs Over Barranquilla",
        "Luces sobre Puerto Colombia": "Lights Over Puerto Colombia",
        "El cielo de Sabanalarga": "The Skies of Sabanalarga",
        "Las luces de Punta Astilleros": "The Lights of Punta Astilleros",
        "Una noche frente al Caribe": "A Night Facing the Caribbean",
        "El cielo sobre Piojó": "The Skies Above Piojó",

        "Cementerio Universal": "Universal Cemetery",
        "Cementerio Calancala": "Calancala Cemetery",
        "Antiguo Hospital de Barranquilla": "Old Barranquilla Hospital",
        "Los muertos de la Universidad Libre": "The Dead of Universidad Libre",
        "Hotel El Prado": "El Prado Hotel",
        "El Seguro Social antiguo": "The Old Social Security Building",

        "Nazis en Barranquilla": "Nazis in Barranquilla",
        "La Masacre de las Bananeras": "The Banana Massacre",
        "Los misterios del río Magdalena": "The Mysteries of the Magdalena River",
        "La Cueva y Gabriel García Márquez": "La Cueva and Gabriel García Márquez",
        "Relatos del Embalse del Guájaro": "Tales of Guájaro Reservoir",
        "Voces y relatos de Usiacurí": "Voices and Stories of Usiacurí"

    }

};


// =====================================================
// 3. VARIABLES GENERALES
// =====================================================

let idiomaActual = "es";

// Referencias a los marcadores creados en el mapa
const marcadoresCreados = [];

// Instancia del mapa
let mapa = null;


// =====================================================
// 4. CAMBIAR IDIOMA
// =====================================================

function cambiarIdioma(idioma) {

    // Validar idioma
    if (!traducciones[idioma]) {
        return;
    }

    idiomaActual = idioma;

    // Actualizar idioma del documento
    document.documentElement.lang = idioma;


    // Actualizar textos con data-i18n
    // Los iconos SVG permanecen intactos.

    document.querySelectorAll("[data-i18n]").forEach(elemento => {

        const clave = elemento.dataset.i18n;

        if (traducciones[idioma][clave]) {

            elemento.textContent =
                traducciones[idioma][clave];

        }

    });


    // Actualizar descripción accesible del mapa

    const elementoMapa = document.getElementById("mapa");

    if (elementoMapa) {

        elementoMapa.setAttribute(
            "aria-label",
            traducciones[idioma].ariaMapa
        );

    }


    // Actualizar estado visual de los botones de idioma

    const botonEspanol = document.getElementById("btn-es");
    const botonIngles = document.getElementById("btn-en");

    if (botonEspanol) {

        botonEspanol.classList.toggle(
            "activo",
            idioma === "es"
        );

        botonEspanol.setAttribute(
            "aria-pressed",
            idioma === "es"
        );

    }

    if (botonIngles) {

        botonIngles.classList.toggle(
            "activo",
            idioma === "en"
        );

        botonIngles.setAttribute(
            "aria-pressed",
            idioma === "en"
        );

    }


    // Actualizar nombres de los marcadores

    actualizarMarcadores();


    // Guardar idioma seleccionado

    try {

        localStorage.setItem(
            "idiomaArchivosMisteriosos",
            idioma
        );

    } catch (error) {

        console.warn("No fue posible guardar el idioma.");

    }

}


// =====================================================
// 5. IDENTIFICAR PAGINA ACTUAL
// Y ACTIVAR BOTON DEL MENU
// =====================================================

function actualizarMenuActivo() {

    const enlacesMenu = document.querySelectorAll("nav a");

    const paginaActual =
        window.location.pathname.split("/").pop() || "index.html";

    enlacesMenu.forEach(enlace => {

        const destino = enlace.getAttribute("href");

        if (destino === paginaActual) {

            enlace.classList.add("activo");

            enlace.setAttribute("aria-current", "page");

        } else {

            enlace.classList.remove("activo");

            enlace.removeAttribute("aria-current");

        }

    });

}


// =====================================================
// 6. ICONOS SVG DE LOS MARCADORES
// =====================================================

const iconos = {

    mitos: `
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 7
                C9 4 5 4 2.5 5.5
                V19 C6 17.5 9.5 18 12 20
                C14.5 18 18 17.5 21.5 19
                V5.5 C19 4 15 4 12 7Z"/>
            <path d="M12 7 V20"/>
        </svg>
    `,

    ovnis: `
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 12
                C7.5 7 10 5 12 5
                S16.5 7 17 12"/>
            <path d="M3 13
                C3 11 8 10 12 10
                S21 11 21 13
                C21 15 16 17 12 17
                S3 15 3 13Z"/>
            <path d="M7 18 L5 20
                M12 18 V21
                M17 18 L19 20"/>
        </svg>
    `,

    lugares: `
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 11 L12 3 L21 11"/>
            <path d="M5 10 V21 H19 V10"/>
            <path d="M9 21 V14 H15 V21"/>
        </svg>
    `,

    paranormal: `
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M2 12
                C4.5 7.5 8 5 12 5
                S19.5 7.5 22 12
                C19.5 16.5 16 19 12 19
                S4.5 16.5 2 12Z"/>
            <circle cx="12" cy="12" r="3.5"/>
            <circle cx="12" cy="12" r="1"/>
        </svg>
    `

};


// =====================================================
// 7. INDICADORES DEL MAPA
// =====================================================

const indicadores = [

    {
        nombre: "La Novia de Puerto Colombia",
        coordenadas: [-74.9528, 10.9922],
        pagina: "experiencia_1.html",
        color: "#ec4899",
        icono: "mitos"
    },

    {
        nombre: "Castillo de la Alborada",
        coordenadas: [-74.7997, 10.9450],
        pagina: "experiencia_2.html",
        color: "#f59e0b",
        icono: "lugares"
    },

    {
        nombre: "Túneles del centro histórico",
        coordenadas: [-74.7813, 10.9820],
        pagina: "experiencia_3.html",
        color: "#06b6d4",
        icono: "lugares"
    },

    {
        nombre: "Historias de Barrio Abajo",
        coordenadas: [-74.7855, 10.9927],
        pagina: "experiencia_4.html",
        color: "#a78bfa",
        icono: "mitos"
    },

    {
        nombre: "La noche en la Ciénaga de Malambo",
        coordenadas: [-74.7700, 10.8500],
        pagina: "experiencia_5.html",
        color: "#f97316",
        icono: "paranormal"
    },

    {
        nombre: "Los secretos ancestrales de Tubará",
        coordenadas: [-74.9786, 10.8742],
        pagina: "experiencia_6.html",
        color: "#84cc16",
        icono: "mitos"
    },

    {
        nombre: "OVNIS sobre Barranquilla",
        coordenadas: [-74.7813, 10.9685],
        pagina: "experiencia_7.html",
        color: "#22c55e",
        icono: "ovnis"
    },

    {
        nombre: "Luces sobre Puerto Colombia",
        coordenadas: [-74.9547, 10.9878],
        pagina: "experiencia_8.html",
        color: "#06b6d4",
        icono: "ovnis"
    },

    {
        nombre: "El cielo de Sabanalarga",
        coordenadas: [-74.9572, 10.6164],
        pagina: "experiencia_9.html",
        color: "#a78bfa",
        icono: "ovnis"
    },

    {
        nombre: "Las luces de Punta Astilleros",
        coordenadas: [-75.15, 10.75],
        pagina: "experiencia_10.html",
        color: "#f59e0b",
        icono: "ovnis"
    },

    {
        nombre: "Una noche frente al Caribe",
        coordenadas: [-75.03, 10.83],
        pagina: "experiencia_11.html",
        color: "#ec4899",
        icono: "ovnis"
    },

    {
        nombre: "El cielo sobre Piojó",
        coordenadas: [-75.1082, 10.7484],
        pagina: "experiencia_12.html",
        color: "#84cc16",
        icono: "ovnis"
    },

    {
        nombre: "Cementerio Universal",
        coordenadas: [-74.8010, 10.9810],
        pagina: "experiencia_13.html",
        color: "#ef4444",
        icono: "paranormal"
    },

    {
        nombre: "Cementerio Calancala",
        coordenadas: [-74.7920, 10.9630],
        pagina: "experiencia_14.html",
        color: "#a78bfa",
        icono: "paranormal"
    },

    {
        nombre: "Antiguo Hospital de Barranquilla",
        coordenadas: [-74.7810, 10.9760],
        pagina: "experiencia_15.html",
        color: "#f97316",
        icono: "paranormal"
    },

    {
        nombre: "Los muertos de la Universidad Libre",
        coordenadas: [-74.8170, 10.9940],
        pagina: "experiencia_16.html",
        color: "#8b5cf6",
        icono: "paranormal"
    },

    {
        nombre: "Hotel El Prado",
        coordenadas: [-74.7980, 10.9900],
        pagina: "experiencia_17.html",
        color: "#06b6d4",
        icono: "lugares"
    },

    {
        nombre: "El Seguro Social antiguo",
        coordenadas: [-74.7900, 10.9750],
        pagina: "experiencia_18.html",
        color: "#eab308",
        icono: "paranormal"
    },

    {
        nombre: "Nazis en Barranquilla",
        coordenadas: [-74.7813, 10.9685],
        pagina: "experiencia_19.html",
        color: "#64748b",
        icono: "lugares"
    },

    {
        nombre: "La Masacre de las Bananeras",
        coordenadas: [-74.2470, 11.0060],
        pagina: "experiencia_20.html",
        color: "#dc2626",
        icono: "lugares"
    },

    {
        nombre: "Los misterios del río Magdalena",
        coordenadas: [-74.8500, 11.1000],
        pagina: "experiencia_21.html",
        color: "#0ea5e9",
        icono: "paranormal"
    },

    {
        nombre: "La Cueva y Gabriel García Márquez",
        coordenadas: [-74.8010, 10.9910],
        pagina: "experiencia_22.html",
        color: "#f59e0b",
        icono: "lugares"
    },

    {
        nombre: "Relatos del Embalse del Guájaro",
        coordenadas: [-75.0500, 10.4500],
        pagina: "experiencia_23.html",
        color: "#14b8a6",
        icono: "paranormal"
    },

    {
        nombre: "Voces y relatos de Usiacurí",
        coordenadas: [-75.2450, 10.7430],
        pagina: "experiencia_24.html",
        color: "#84cc16",
        icono: "mitos"
    }

];


// =====================================================
// 8. ACTUALIZAR NOMBRES DE LOS MARCADORES
// =====================================================

function actualizarMarcadores() {

    marcadoresCreados.forEach(({ elemento, lugar }) => {

        const nombreTraducido =
            nombresMarcadores[idiomaActual][lugar.nombre]
            || lugar.nombre;

        elemento.title = nombreTraducido;

        elemento.setAttribute(
            "aria-label",
            nombreTraducido
        );

    });

}


// =====================================================
// 9. CREAR MARCADORES DEL MAPA
// =====================================================

function crearMarcadores() {

    indicadores.forEach(function (lugar) {

        const marcador = document.createElement("a");

        marcador.href = lugar.pagina;

        marcador.className = "marcador-misterio";

        marcador.title = lugar.nombre;

        marcador.setAttribute(
            "aria-label",
            lugar.nombre
        );

        marcador.style.setProperty(
            "--color-marcador",
            lugar.color
        );

        marcador.innerHTML = iconos[lugar.icono];


        new maplibregl.Marker({

            element: marcador,

            anchor: "center"

        })

        .setLngLat(lugar.coordenadas)

        .addTo(mapa);


        marcadoresCreados.push({

            elemento: marcador,

            lugar: lugar

        });

    });


    // Aplicar idioma actual a los marcadores
    actualizarMarcadores();

}


// =====================================================
// 10. INICIALIZAR MAPA
// =====================================================

function inicializarMapa() {

    const elementoMapa = document.getElementById("mapa");

    // Si la página no tiene mapa, no ejecutar esta función.
    if (!elementoMapa) {
        return;
    }

    // Comprobar que MapLibre esté disponible.
    if (typeof maplibregl === "undefined") {

        console.error(
            "MapLibre no está disponible. Comprueba que la biblioteca esté cargada."
        );

        return;
    }


    // Crear mapa
    mapa = new maplibregl.Map({

        container: "mapa",

        style: "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",

        center: [-74.88, 10.90],

        zoom: 9,

        minZoom: 6,

        maxZoom: 18

    });


    // Controles de navegación
    mapa.addControl(
        new maplibregl.NavigationControl(),
        "top-right"
    );


    // Ajustar mapa al cambiar el tamaño de la ventana
    window.addEventListener("resize", function () {

        if (mapa) {
            mapa.resize();
        }

    });


    // Crear marcadores cuando el mapa esté listo
    mapa.on("load", function () {

        crearMarcadores();

    });

}


// =====================================================
// 11. CARGAR IDIOMA GUARDADO
// =====================================================

function cargarIdiomaGuardado() {

    let idiomaGuardado = "es";

    try {

        idiomaGuardado =
            localStorage.getItem("idiomaArchivosMisteriosos") || "es";

    } catch (error) {

        console.warn(
            "No fue posible recuperar el idioma. Se utilizará español."
        );

    }


    // Validar idioma almacenado
    if (idiomaGuardado !== "es" && idiomaGuardado !== "en") {

        idiomaGuardado = "es";

    }


    // Aplicar idioma
    cambiarIdioma(idiomaGuardado);

}


// =====================================================
// 12. INICIALIZAR EL SITIO
// =====================================================

document.addEventListener("DOMContentLoaded", function () {

    // Cargar idioma guardado
    cargarIdiomaGuardado();

    // Activar botón del menú correspondiente
    actualizarMenuActivo();

    // Inicializar mapa si la página lo contiene
    inicializarMapa();

});