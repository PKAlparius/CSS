document.addEventListener("DOMContentLoaded", function () {
  var cambios = {
    "Montanas": "Monta\u00f1as",
    "Turkis": "T\u00fcrkis"
  };

  var contenedores = document.querySelectorAll(".pkdx-wrap");

  contenedores.forEach(function (contenedor) {
    var walker = document.createTreeWalker(
      contenedor,
      NodeFilter.SHOW_TEXT,
      null,
      false
    );

    var nodo;

    while ((nodo = walker.nextNode())) {
      for (var original in cambios) {
        nodo.nodeValue = nodo.nodeValue.replace(
          new RegExp(original, "g"),
          cambios[original]
        );
      }
    }
  });
});
;
(function () {

  function obtenerNombreSprite(nombre) {

   const equivalencias = {

  // Pokemon Paradoja
  "reptalada": "slither-wing",
  "furioseta": "brute-bonnet",
  "ferroverdor": "iron-leaves",
  "colmilargo": "great-tusk",
  "bellibot": "iron-bundle",
  "ferrodada": "iron-treads",
  "electrofuria": "raging-bolt",
  "ferropuas": "iron-thorns",
  "pelarena": "sandy-shocks",
  "bramaluna": "roaring-moon",
  "colagrito": "scream-tail",
  "ferrocuello": "iron-jugulis",
  "ferropaladin": "iron-valiant",
  "ferropalmas": "iron-hands",
  "ferropolilla": "iron-moth",
  "ferrosaco": "iron-boulder",
  "ferrotesta": "iron-crown",
  "flamariete": "gouging-fire",
  "melenaleteo": "flutter-mane",
  "ondulagua": "walking-wake",

  // Nombres especiales
  "porygonz": "porygon-z",
  "farfetch'd": "farfetchd",
  "sirfetch'd": "sirfetchd",
  "mr. mime": "mr-mime",
  "mr. rime": "mr-rime",
  "mime jr.": "mime-jr",
  "mr. mime galar": "mr-mime-galar",
  "nidoran hembra": "nidoran-f",
  "nidoran macho": "nidoran-m",
  "victreebell": "victreebel",

  // Darmanitan
  "darmanitan daruma": "darmanitan-zen",
  "darmanitan galar daruma": "darmanitan-galar-zen",

  // Oricorio
  "oricorio estilo animado": "oricorio-pom-pom",
"oricorio estilo apasionado": "oricorio",
  "oricorio estilo placido": "oricorio-pau",
  "oricorio estilo refinado": "oricorio-sensu",

  // Rotom
  "rotom forma calor": "rotom-heat",
  "rotom forma corte": "rotom-mow",
  "rotom forma frio": "rotom-frost",
  "rotom forma lavado": "rotom-wash",
  "rotom forma ventilador": "rotom-fan",

  // Tauros de Paldea
"tauros paldea agua": "tauros-paldea-aqua-breed",
"tauros paldea fuego": "tauros-paldea-blaze-breed",
"tauros paldea lucha": "tauros-paldea-combat-breed",

  // Wormadam
  "wormadam tronco arena": "wormadam-sandy",
  "wormadam tronco basura": "wormadam-trash",
"wormadam tronco planta": "wormadam",

  // Squawkabilly
"squawkabilly": "squawkabilly-green-plumage",

};

    const clave = nombre.toLowerCase().trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    return equivalencias[clave] ||
      clave.replace(/\s+/g, "-");

  }


  window.pkdxObtenerNombreSprite = obtenerNombreSprite;

  function probarSprites() {

    document.querySelectorAll(".pkdx-list").forEach(function (lista) {

      const boton = document.createElement("button");
      boton.type = "button";
      boton.className = "pkdx-toggle-sprites";
      boton.textContent = "Ver sprites";

      let contenedor = null;

      boton.addEventListener("click", function () {

        if (!contenedor) {

          contenedor = document.createElement("div");
          contenedor.className = "pkdx-sprites-test";

          const nombres = lista.textContent
            .trim()
            .split(/\s+-\s+/);

          nombres.forEach(function (nombre) {

            const ficha = document.createElement("div");
            const imagen = document.createElement("img");
            const texto = document.createElement("span");

            imagen.width = 68;
            imagen.height = 56;
imagen.loading = "eager";
imagen.decoding = "async";
imagen.alt = nombre;

imagen.addEventListener("load", function () {

  imagen.decode().catch(function () {}).then(function () {
    imagen.classList.add("pkdx-sprite-loaded");
  });

});

imagen.onerror = function () {
  imagen.style.visibility = "hidden";
  ficha.classList.add("pkdx-sprite-missing");

  window.pkdxSpritesFaltantes =
    window.pkdxSpritesFaltantes || new Set();

  window.pkdxSpritesFaltantes.add(nombre);

  console.warn("Sprite faltante:", nombre);
};

            imagen.src =
              "https://raw.githubusercontent.com/darknesspwnsu/pokesprite-v2/main/pokemon/regular/" +
              obtenerNombreSprite(nombre) + ".png";

            texto.textContent = nombre;

            ficha.appendChild(imagen);
            ficha.appendChild(texto);
            contenedor.appendChild(ficha);

          });

          boton.after(contenedor);

        }

        const mostrar = lista.style.display !== "none";

        lista.style.display = mostrar ? "none" : "";
        contenedor.style.display = mostrar ? "grid" : "none";

        boton.textContent = mostrar
          ? "Ver lista"
          : "Ver sprites";

      });

      lista.after(boton);

    });

  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded", probarSprites
    );
  } else {
    probarSprites();
  }

})();
;
(function () {

  function iniciarNavegacion() {

    const menu = document.getElementById("pkdx-city-nav");
    const ciudades = document.querySelectorAll(".pkdx-card");

    if (!menu || !ciudades.length) return;

    menu.innerHTML = "";

    ciudades.forEach(function (ciudad, indice) {

      const boton = document.createElement("button");

      boton.type = "button";
      boton.className = "pkdx-city-btn";

      boton.innerHTML =
        '<i class="fa-solid fa-location-dot"></i>' +
        '<span></span>' +
        '<i class="fa-solid fa-chevron-right"></i>';

boton.querySelector("span").textContent = ciudad.id;

const cantidad = Array.from(
  ciudad.querySelectorAll(".pkdx-list")
).reduce(function (total, lista) {

  return total + lista.textContent
    .trim()
    .split(/\s+-\s+/)
    .filter(Boolean).length;

}, 0);

const contador = document.createElement("small");

contador.className = "pkdx-city-count";
contador.textContent = cantidad;

boton.insertBefore(contador, boton.lastElementChild);
      boton.addEventListener("click", function () {

        ciudades.forEach(function (card) {
          card.style.display = "none";
        });

        menu.querySelectorAll(".pkdx-city-btn").forEach(function (btn) {
          btn.classList.remove("active");
        });

        ciudad.style.display = "flex";
        boton.classList.add("active");

      });

      menu.appendChild(boton);

      if (indice === 0) {
        boton.click();
      } else {
        ciudad.style.display = "none";
      }

    });

  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarNavegacion);
  } else {
    iniciarNavegacion();
  }

})();
;
(function () {

  function actualizarEstadisticas() {

    const ciudades = document.querySelectorAll(".pkdx-card");
    const zonas = document.querySelectorAll(".pkdx-zone");
    const listas = document.querySelectorAll(".pkdx-list");

    const total = Array.from(listas).reduce(function (suma, lista) {

      return suma + lista.textContent
        .trim()
        .split(/\s+-\s+/)
        .filter(Boolean).length;

    }, 0);

    document.getElementById("pkdx-stat-cities").textContent =
      ciudades.length;

    document.getElementById("pkdx-stat-zones").textContent =
      zonas.length;

    document.getElementById("pkdx-stat-pokemon").textContent =
      total;

  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded", actualizarEstadisticas
    );
  } else {
    actualizarEstadisticas();
  }

})();
;
(function () {

  function iniciarBuscador() {

    const input = document.getElementById("pkdx-search-input");
    const resultados = document.getElementById("pkdx-search-results");
    const limpiar = document.getElementById("pkdx-search-clear");

    if (!input || !resultados || !limpiar) return;

    const registros = [];

    function normalizar(texto) {
      return texto.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
    }

    document.querySelectorAll(".pkdx-card").forEach(function (ciudad) {

      ciudad.querySelectorAll(".pkdx-zone").forEach(function (zona) {

        const titulo = zona.querySelector(".pkdx-zone-title");
        const lista = zona.querySelector(".pkdx-list");

        if (!titulo || !lista) return;

        const nombreZona = titulo.textContent.trim();

        lista.textContent.trim()
          .split(/\s+-\s+/)
          .filter(Boolean)
          .forEach(function (nombre) {

            registros.push({
              nombre: nombre.trim(),
              ciudad: ciudad.id,
              zona: nombreZona,
              elemento: zona,
              busqueda: normalizar(
                nombre + " " + ciudad.id + " " + nombreZona
              )
            });

          });

      });

    });

    function cerrarResultados() {
      resultados.hidden = true;
      resultados.innerHTML = "";
    }

    window.pkdxBuscarPokemon = buscar;
function buscar() {

  const consulta = normalizar(input.value);

  const tiposSeleccionados = Array.from(
    document.querySelectorAll(".pkdx-filter-option.active")
  ).map(function (opcion) {
    return opcion.dataset.tipo;
  });

  resultados.innerHTML = "";

  if (consulta.length < 2 && !tiposSeleccionados.length) {
    cerrarResultados();
    return;
  }

  const coincidencias = registros.filter(function (registro) {

    const coincideTexto =
      consulta.length < 2 ||
      registro.busqueda.includes(consulta);

    const tiposPokemon = window.pkdxObtenerTipos
      ? window.pkdxObtenerTipos(registro.nombre)
      : [];

    const coincideTipo = tiposSeleccionados.every(function (tipo) {
      return tiposPokemon.includes(tipo);
    });

    return coincideTexto && coincideTipo;

  });

      resultados.hidden = false;

      const resumen = document.createElement("div");
      resumen.className = "pkdx-search-summary";

      resumen.textContent = coincidencias.length
        ? coincidencias.length + " resultados encontrados"
        : "No se encontraron resultados";

      resultados.appendChild(resumen);

     coincidencias.forEach(function (registro) {

        const ficha = document.createElement("button");
        ficha.type = "button";
        ficha.className = "pkdx-search-result";

        const imagen = document.createElement("img");

        imagen.width = 68;
        imagen.height = 56;
        imagen.loading = "lazy";
        imagen.alt = "";

        imagen.src =
          "https://raw.githubusercontent.com/darknesspwnsu/pokesprite-v2/main/pokemon/regular/" +
          window.pkdxObtenerNombreSprite(registro.nombre) +
          ".png";

        imagen.onerror = function () {
          imagen.style.visibility = "hidden";
        };

        const informacion = document.createElement("div");
        informacion.className = "pkdx-search-info";

        const nombre = document.createElement("strong");
        nombre.textContent = registro.nombre;

        const ubicacion = document.createElement("small");
        ubicacion.textContent =
          registro.ciudad + " \u00B7 " + registro.zona;

const cabeceraNombre = document.createElement("div");
cabeceraNombre.className = "pkdx-result-name";

cabeceraNombre.appendChild(nombre);

const tiposPokemon = window.pkdxObtenerTipos(registro.nombre);

const iconosTipos = document.createElement("span");
iconosTipos.className = "pkdx-result-types";

tiposPokemon.forEach(function (tipo) {

  const referencia = document.querySelector(
    '.pkdx-filter-option[data-tipo="' + tipo + '"]'
  );

  if (!referencia) return;

  const iconoOriginal = referencia.querySelector("em");

  if (!iconoOriginal) return;

  const etiqueta = document.createElement("span");

  etiqueta.className = "pkdx-result-type";
  etiqueta.dataset.tipo = tipo;
  etiqueta.title = referencia.textContent.trim();
  etiqueta.setAttribute("aria-label", etiqueta.title);

  etiqueta.appendChild(iconoOriginal.cloneNode(true));

  iconosTipos.appendChild(etiqueta);

});

cabeceraNombre.appendChild(iconosTipos);

informacion.appendChild(cabeceraNombre);
informacion.appendChild(ubicacion);

        const flecha = document.createElement("i");
        flecha.className = "fa-solid fa-chevron-right";

        ficha.appendChild(imagen);
        ficha.appendChild(informacion);
        ficha.appendChild(flecha);

        ficha.addEventListener("click", function () {

          document.querySelectorAll(".pkdx-city-btn").forEach(function (boton) {

            const texto = boton.querySelector("span");

            if (texto && texto.textContent.trim() === registro.ciudad) {
              boton.click();
            }

          });

          input.value = "";
          cerrarResultados();

registro.elemento.scrollIntoView({
  behavior: "smooth",
  block: "center"
});

const lista = registro.elemento.querySelector(".pkdx-list");

if (lista) {

  const resaltadoAnterior = lista.querySelector(".pkdx-found");

  if (resaltadoAnterior) {
    resaltadoAnterior.replaceWith(
      document.createTextNode(resaltadoAnterior.textContent)
    );
    lista.normalize();
  }

  const walker = document.createTreeWalker(
    lista,
    NodeFilter.SHOW_TEXT
  );

  let nodo;

  while ((nodo = walker.nextNode())) {

    const indice = nodo.textContent.indexOf(registro.nombre);

    if (indice === -1) continue;

    const rango = document.createRange();

    rango.setStart(nodo, indice);
    rango.setEnd(nodo, indice + registro.nombre.length);

    const marca = document.createElement("span");
    marca.className = "pkdx-found";

    rango.surroundContents(marca);

    setTimeout(function () {

      if (marca.parentNode) {
        marca.replaceWith(
          document.createTextNode(marca.textContent)
        );
        lista.normalize();
      }

    }, 5000);

    break;

  }

}

registro.elemento.querySelectorAll(".pkdx-sprites-test > div")
  .forEach(function (ficha) {

    const nombre = ficha.querySelector("span");

    if (nombre && nombre.textContent.trim() === registro.nombre) {

      ficha.classList.remove("pkdx-found");
      void ficha.offsetWidth;
      ficha.classList.add("pkdx-found");

      clearTimeout(ficha.pkdxFoundTimer);

      ficha.pkdxFoundTimer = setTimeout(function () {
        ficha.classList.remove("pkdx-found");
      }, 5000);

    }

  });

        });

        resultados.appendChild(ficha);

      });

    }

    input.addEventListener("input", buscar);

    limpiar.addEventListener("click", function () {
      input.value = "";
      cerrarResultados();
      input.focus();
    });

    input.addEventListener("keydown", function (evento) {
      if (evento.key === "Escape") {
        cerrarResultados();
      }
    });

    document.addEventListener("click", function (evento) {
      if (!evento.target.closest(".pkdx-searchbar")) {
        cerrarResultados();
      }
    });

    input.addEventListener("focus", buscar);

  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded", iniciarBuscador
    );
  } else {
    iniciarBuscador();
  }

})();
;
(function () {

  function iniciarSelectorVista() {

    const botones = document.querySelectorAll("[data-pkdx-view]");

    if (!botones.length) return;

let vista = "sprites";

try {
  if (localStorage.getItem("pkdx-vista") === "lista") {
    vista = "lista";
  }
} catch (error) {}

    function aplicarVista() {

      botones.forEach(function (boton) {

        const activo = boton.dataset.pkdxView === vista;

        boton.classList.toggle("active", activo);
        boton.setAttribute("aria-pressed", String(activo));

      });

      document.querySelectorAll(".pkdx-card").forEach(function (ciudad) {

        if (getComputedStyle(ciudad).display === "none") return;

        ciudad.querySelectorAll(".pkdx-zone").forEach(function (zona) {

          const lista = zona.querySelector(".pkdx-list");
          const boton = zona.querySelector(".pkdx-toggle-sprites");

          if (!lista || !boton) return;

          const spritesVisibles =
            getComputedStyle(lista).display === "none";

          if (vista === "sprites" && !spritesVisibles) {
            boton.click();
          }

          if (vista === "lista" && spritesVisibles) {
            boton.click();
          }

        });

      });

    }

    botones.forEach(function (boton) {

      boton.addEventListener("click", function () {

        vista = boton.dataset.pkdxView;

        try {
          localStorage.setItem("pkdx-vista", vista);
        } catch (error) {}

        aplicarVista();

      });

    });

    document.addEventListener("click", function (evento) {

      if (evento.target.closest(".pkdx-city-btn")) {
        aplicarVista();
      }

    });

aplicarVista();
document.documentElement.classList.add("pkdx-vista-lista");
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded", iniciarSelectorVista
    );
  } else {
    iniciarSelectorVista();
  }

})();
;
/* --- PRECARGA GLOBAL DE SPRITES --- */

(function () {

  const baseSprites =
    "https://raw.githubusercontent.com/darknesspwnsu/pokesprite-v2/main/pokemon/regular/";

  const preparados = new Map();

  let ciudades = [];
  let pendientes = [];
  let trabajando = false;

  function obtenerUrls(ciudad) {

    const urls = new Set();

    ciudad.querySelectorAll(".pkdx-list").forEach(function (lista) {

      lista.textContent.split(/\s+-\s+/).forEach(function (nombre) {

        nombre = nombre.trim();

        if (!nombre) return;

        urls.add(
          baseSprites +
          window.pkdxObtenerNombreSprite(nombre) +
          ".png"
        );

      });

    });

    return Array.from(urls);

  }

  function prepararSprite(url, prioridad) {

    if (preparados.has(url)) {
      return preparados.get(url).promesa;
    }

    const imagen = new Image();

    imagen.fetchPriority = prioridad || "low";
    imagen.decoding = "async";
    imagen.src = url;

    const registro = {
      imagen: imagen,
      listo: false,
      promesa: null
    };

    registro.promesa = imagen.decode().then(function () {

      registro.listo = true;

      return true;

    }).catch(function () {

      preparados.delete(url);

      return false;

    });

    preparados.set(url, registro);

    return registro.promesa;

  }

  window.pkdxSpritesPreparados = preparados;

  function esperar(ms) {

    return new Promise(function (resolver) {
      setTimeout(resolver, ms);
    });

  }

  async function precargarRegion() {

    if (trabajando) return;

    trabajando = true;

    try {

      while (pendientes.length) {

        if (document.hidden) {
          await esperar(1000);
          continue;
        }

        const tanda = pendientes.splice(0, 8);

        await Promise.all(
          tanda.map(function (url) {
            return prepararSprite(url, "low");
          })
        );

        await esperar(80);

      }

    } finally {

      trabajando = false;

    }

  }

  function priorizarCiudad() {

    const ciudad = ciudades.find(function (card) {
      return getComputedStyle(card).display !== "none";
    });

    if (!ciudad) return;

    const urls = obtenerUrls(ciudad).filter(function (url) {
      return !preparados.has(url);
    });

    const prioritarios = new Set(urls);

    pendientes = urls.concat(
      pendientes.filter(function (url) {
        return !prioritarios.has(url);
      })
    );

    precargarRegion();

  }

  async function iniciarPrecarga() {

    try {

      ciudades = Array.from(
        document.querySelectorAll(".pkdx-card")
      );

      const primera = ciudades.find(function (ciudad) {
        return getComputedStyle(ciudad).display !== "none";
      });

      const vistaSprites = document.querySelector(
        '[data-pkdx-view="sprites"].active'
      );

      if (primera && vistaSprites) {

        await Promise.race([

          Promise.all(
            obtenerUrls(primera).map(function (url) {
              return prepararSprite(url, "high");
            })
          ),

          esperar(4000)

        ]);

      }

    } finally {

      document.documentElement.classList.remove(
        "pkdx-esperando-sprites"
      );

    }

    pendientes = Array.from(
      new Set(ciudades.flatMap(obtenerUrls))
    ).filter(function (url) {
      return !preparados.has(url);
    });

    document.addEventListener("click", function (evento) {

      if (evento.target.closest(".pkdx-city-btn")) {
        priorizarCiudad();
      }

    });

    precargarRegion();

  }

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded", iniciarPrecarga
    );

  } else {

    iniciarPrecarga();

  }

})();

(function () {
  const urlPokemon = "https://raw.githubusercontent.com/AlphaTsundere/PokeList/main/Lista%20de%20Pokemon.json";
  function normalizar(nombre) {
    return nombre.toLowerCase().trim().normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "").replace(/[\u0027\u2019]/g, "").replace(/\s+/g, " ");
  }
  const equivalencias = {
    "nidoran hembra": "nidoran\u2640", "nidoran macho": "nidoran\u2642",
    "tauros paldea agua": "tauros paldea acuatico", "tauros paldea fuego": "tauros paldea ardiente",
    "tauros paldea lucha": "tauros paldea", "victreebell": "victreebel", "porygonz": "porygon-z",
    "wormadam tronco planta": "wormadam", "wormadam tronco arena": "wormadam sandy", "wormadam tronco basura": "wormadam trash",
    "oricorio estilo animado": "oricorio pompom", "oricorio estilo apasionado": "oricorio",
    "oricorio estilo placido": "oricorio pau", "oricorio estilo refinado": "oricorio sensu",
    "rotom forma calor": "rotom heat", "rotom forma corte": "rotom mow", "rotom forma frio": "rotom frost",
    "rotom forma lavado": "rotom wash", "rotom forma ventilador": "rotom fan",
    "darmanitan daruma": "darmanitan zen", "darmanitan galar daruma": "darmanitan galarzen"
  };
  window.pkdxTiposPokemon = new Map();
  window.pkdxObtenerTipos = function (nombre) {
    const clave = normalizar(nombre);
    return window.pkdxTiposPokemon.get(equivalencias[clave] || clave) || [];
  };
  window.pkdxTiposListos = fetch(urlPokemon).then(function (respuesta) {
    if (!respuesta.ok) throw new Error("Error al cargar el JSON");
    return respuesta.json();
  }).then(function (pokemon) {
    pokemon.forEach(function (entrada) {
      if (!entrada.Nombre || !entrada.Tipo) return;
      window.pkdxTiposPokemon.set(normalizar(entrada.Nombre), entrada.Tipo.split("/").map(normalizar));
    });
    if (!window.pkdxTiposPokemon.has("bellibot")) window.pkdxTiposPokemon.set("bellibot", ["hielo", "agua"]);
    console.log("PKDX: Base de tipos cargada:", window.pkdxTiposPokemon.size);
    return true;
  }).catch(function (error) {
    console.error("PKDX: Error de tipos", error);
    return false;
  });
})();


/* --- SELECTOR DE TIPOS --- */

(function () {

  function iniciarFiltroTipos() {

    const boton = document.getElementById("pkdx-filter-toggle");
    const panel = document.getElementById("pkdx-filter-panel");
    const opciones = document.getElementById("pkdx-filter-options");

    if (!boton || !panel || !opciones) return;

    const tipos = [
      ["normal", "Normal", "fa-regular fa-circle"],
      ["fuego", "Fuego", "fa-solid fa-fire"],
      ["agua", "Agua", "fa-solid fa-droplet"],
      ["planta", "Planta", "fa-solid fa-leaf"],
      ["electrico", "El\u00E9ctrico", "fa-solid fa-bolt"],
      ["hielo", "Hielo", "fa-solid fa-snowflake"],
      ["lucha", "Lucha", "fa-solid fa-hand-fist"],
      ["veneno", "Veneno", "fa-solid fa-skull-crossbones"],
      ["tierra", "Tierra", "fa-solid fa-mountain"],
      ["volador", "Volador", "fa-solid fa-feather"],
      ["psiquico", "Ps\u00EDquico", "fa-solid fa-eye"],
      ["bicho", "Bicho", "fa-solid fa-bug"],
      ["roca", "Roca", "fa-solid fa-gem"],
      ["fantasma", "Fantasma", "fa-solid fa-ghost"],
      ["dragon", "Drag\u00F3n", "fa-solid fa-dragon"],
      ["siniestro", "Siniestro", "fa-solid fa-moon"],
      ["acero", "Acero", "fa-solid fa-shield-halved"],
      ["hada", "Hada", "ra ra-fairy"]
    ];

    tipos.forEach(function (tipo) {

      const opcion = document.createElement("button");

      opcion.type = "button";
      opcion.className = "pkdx-filter-option";
      opcion.dataset.tipo = tipo[0];

      opcion.innerHTML =
        '<em class="' + tipo[2] + '"></em>' +
        '<span>' + tipo[1] + '</span>';

      opciones.appendChild(opcion);

      opcion.setAttribute("aria-pressed", "false");

opcion.addEventListener("click", async function () {

  const seleccionados = opciones.querySelectorAll(".active");

  if (!opcion.classList.contains("active") &&
      seleccionados.length >= 2) {
    return;
  }

  opcion.classList.toggle("active");

  opcion.setAttribute(
    "aria-pressed",
    String(opcion.classList.contains("active"))
  );

  const cantidad = opciones.querySelectorAll(".active").length;
  const contador = document.getElementById("pkdx-filter-count");

  contador.textContent = cantidad;
  contador.hidden = cantidad === 0;
  actualizarTiposActivos();

  const tiposListos = await window.pkdxTiposListos;

  if (tiposListos && typeof window.pkdxBuscarPokemon === "function") {
    window.pkdxBuscarPokemon();
  }

});

    });

    document.getElementById("pkdx-filter-clear")
  .addEventListener("click", function () {

    opciones.querySelectorAll(".pkdx-filter-option")
      .forEach(function (opcion) {
        opcion.classList.remove("active");
        opcion.setAttribute("aria-pressed", "false");
      });

    const contador = document.getElementById("pkdx-filter-count");

    contador.textContent = "0";
    contador.hidden = true;
    actualizarTiposActivos();
    if (typeof window.pkdxBuscarPokemon === "function") {
  window.pkdxBuscarPokemon();
}

  });

    function actualizarTiposActivos() {

  const contenedor = document.getElementById("pkdx-filter-active");

  if (!contenedor) return;

  contenedor.innerHTML = "";

  const seleccionados = opciones.querySelectorAll(
    ".pkdx-filter-option.active"
  );

  contenedor.hidden = seleccionados.length === 0;

  seleccionados.forEach(function (opcion) {

    const etiqueta = document.createElement("button");

    etiqueta.type = "button";
    etiqueta.className = "pkdx-active-type";
    etiqueta.dataset.tipo = opcion.dataset.tipo;

    etiqueta.innerHTML = opcion.innerHTML +
      '<em class="fa-solid fa-xmark pkdx-remove-type"></em>';

    etiqueta.title = "Quitar " + opcion.textContent.trim();

    etiqueta.addEventListener("click", function () {
      opcion.click();
    });

    contenedor.appendChild(etiqueta);

  });

}
    
    function cerrarPanel() {
      panel.hidden = true;
      boton.setAttribute("aria-expanded", "false");
    }

boton.addEventListener("click", function () {

  panel.hidden = !panel.hidden;

  boton.setAttribute("aria-expanded", String(!panel.hidden));

  if (!panel.hidden &&
      opciones.querySelector(".pkdx-filter-option.active")) {

    if (typeof window.pkdxBuscarPokemon === "function") {
      window.pkdxBuscarPokemon();
    }

  }

});

    document.addEventListener("click", function (evento) {
      if (!evento.target.closest(".pkdx-filter")) {
        cerrarPanel();
      }
    });

    document.addEventListener("keydown", function (evento) {
      if (evento.key === "Escape") {
        cerrarPanel();
      }
    });

  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarFiltroTipos);
  } else {
    iniciarFiltroTipos();
  }

})();


/* --- PREPARACION DE PORTADAS HD --- */

(function () {

  const portadas = new Map();

  async function prepararPortada(ciudad) {

    const valor = getComputedStyle(ciudad)
      .getPropertyValue("--pkdx-city-image")
      .trim();

    const coincidencia = valor.match(
      /url\(["']?(.*?)["']?\)/
    );

    if (!coincidencia) return;

    const url = coincidencia[1];

    if (portadas.has(url)) {
      return portadas.get(url).promesa;
    }

    const imagen = new Image();

    imagen.src = url;

    const promesa = imagen.decode().catch(function () {});

    portadas.set(url, {
      imagen: imagen,
      promesa: promesa
    });

    return promesa;

  }

  async function iniciarPortadas() {

    const ciudades = Array.from(
      document.querySelectorAll(".pkdx-card")
    );

    try {

      const primera = ciudades.find(function (ciudad) {
        return getComputedStyle(ciudad).display !== "none";
      });

      if (primera) {
        await prepararPortada(primera);
      }

    } finally {

      document.documentElement.classList.remove(
        "pkdx-esperando-portada"
      );

    }

    for (const ciudad of ciudades) {

      await prepararPortada(ciudad);

    }

  }

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded", iniciarPortadas
    );

  } else {

    iniciarPortadas();

  }

})();
