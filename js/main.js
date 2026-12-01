/* nueve reinos - main.js
   un solo archivo para las tres páginas. cada parte solo arranca
   si en la página está su elemento (mirar el final del archivo). */
'use strict';

/* datos
   las tarjetas no están en el html, las creo desde este array.
   el poder y el peligro los he puesto yo a ojo. */
const entradas = [
  // --- personajes ---
  { id: 1, categoria: 'Personaje', nombre: 'Kratos', reino: 'Midgard', rol: 'Protagonista', imagen: 'kratos.jpg',
    descripcion: 'Antiguo dios de la guerra griego que vive retirado en Midgard con su hijo e intenta controlar su ira.', poder: 95, peligro: 5 },
  { id: 2, categoria: 'Personaje', nombre: 'Atreus', reino: 'Midgard', rol: 'Hijo de Kratos', imagen: 'atreus.jpg',
    descripcion: 'Joven arquero curioso que entiende las lenguas de los reinos. Aprende mucho sobre sí mismo durante el viaje.', poder: 55, peligro: 2 },
  { id: 3, categoria: 'Personaje', nombre: 'Faye', reino: 'Midgard', rol: 'Madre de Atreus', imagen: 'faye.jpg',
    descripcion: 'Esposa de Kratos. Su último deseo es que sus cenizas se esparzan desde la cima más alta de los nueve reinos.', poder: 60, peligro: 1 },
  { id: 4, categoria: 'Personaje', nombre: 'Mimir', reino: 'Midgard', rol: 'Guía y narrador', imagen: 'mimir.jpg', vertical: true, encuadre: 'center 12%',
    descripcion: 'Cabeza parlante que conoce las historias de todos los reinos y acompaña a Kratos contando leyendas por el camino.', poder: 70, peligro: 1 },
  { id: 5, categoria: 'Personaje', nombre: 'Brok', reino: 'Midgard', rol: 'Herrero enano', imagen: 'brok.jpg', vertical: true,
    descripcion: 'Enano herrero hermano de Sindri. Vende y mejora armas y armaduras, y siempre tiene algún comentario sarcástico.', poder: 45, peligro: 1 },
  { id: 6, categoria: 'Personaje', nombre: 'Sindri', reino: 'Midgard', rol: 'Herrero enano', imagen: 'sindri.jpg', vertical: true, encuadre: 'center 20%',
    descripcion: 'Hermano de Brok y también herrero. Trabaja las runas y las mejoras de equipo, aunque no se lleva bien con su hermano.', poder: 45, peligro: 1 },
  { id: 7, categoria: 'Personaje', nombre: 'Freya', reino: 'Midgard', rol: 'La Bruja del Bosque', imagen: 'freya.jpg',
    descripcion: 'Diosa que vive escondida en el bosque y conoce la magia. Ayuda a Kratos y a Atreus en momentos importantes.', poder: 85, peligro: 4 },

  { id: 25, categoria: 'Personaje', nombre: 'Jörmungandr', reino: 'Midgard', rol: 'La Serpiente del Mundo', imagen: 'jormungandr.jpg',
    descripcion: 'Inmensa serpiente que rodea Midgard bajo las aguas. Es muy sabia, conoce muchos secretos y habla con Atreus.', poder: 99, peligro: 2 },

  // --- enemigos ---
  { id: 8, categoria: 'Enemigo', nombre: 'Baldur', reino: 'Midgard', rol: 'Jefe principal', imagen: 'baldur.jpg', vertical: true, encuadre: 'center top',
    descripcion: 'Dios nórdico que no siente dolor y persigue a Kratos durante toda la historia. Muy rápido y resistente.', poder: 90, peligro: 5 },
  { id: 9, categoria: 'Enemigo', nombre: 'Draugr', reino: 'Varios reinos', rol: 'Enemigo común', imagen: 'draugr.jpg', vertical: true, encuadre: 'center top',
    descripcion: 'Muertos vivientes que atacan en grupo. Son los enemigos más habituales al principio del juego.', poder: 30, peligro: 1 },
  { id: 10, categoria: 'Enemigo', nombre: 'Wulver', reino: 'Midgard', rol: 'Bestia', imagen: 'wulver.jpg', vertical: true,
    descripcion: 'Criaturas parecidas a lobos que atacan con garras y saltos rápidos. Es mejor no dejar que te rodeen.', poder: 40, peligro: 2 },
  { id: 11, categoria: 'Enemigo', nombre: 'Troll', reino: 'Midgard', rol: 'Gigante bruto', imagen: 'troll.jpg',
    descripcion: 'Criatura enorme y fuerte con golpes muy lentos pero muy dañinos. Hay que esquivar y buscar el hueco.', poder: 75, peligro: 3 },
  { id: 12, categoria: 'Enemigo', nombre: 'Ogro', reino: 'Midgard', rol: 'Bruto', imagen: 'ogro.jpg', vertical: true,
    descripcion: 'Enemigo grande que embiste y golpea el suelo. Resiste bastante antes de caer.', poder: 70, peligro: 3 },
  { id: 13, categoria: 'Enemigo', nombre: 'Dragón Hraezlyr', reino: 'Midgard', rol: 'Jefe opcional', imagen: 'dragon-hraezlyr.jpg',
    descripcion: 'Dragón que escupe fuego y vuela por encima del campo de batalla. Uno de los combates más espectaculares.', poder: 88, peligro: 4 },
  { id: 14, categoria: 'Enemigo', nombre: 'Magni y Modi', reino: 'Midgard', rol: 'Hermanos guerreros', imagen: 'magni-y-modi.jpg', vertical: true,
    descripcion: 'Hijos de Thor. Aparecen más tarde en la historia y son agresivos y muy orgullosos.', poder: 80, peligro: 4 },

  // --- armas ---
  { id: 15, categoria: 'Arma', nombre: 'Hacha Leviatán', reino: 'Midgard', rol: 'Arma principal', imagen: 'hacha-leviatan-entera.jpg', encuadre: 'center top',
    descripcion: 'Hacha mágica de hielo. Se puede lanzar y vuelve a la mano de Kratos con solo pulsar un botón.', poder: 85, peligro: 4 },
  { id: 16, categoria: 'Arma', nombre: 'Hojas del Caos', reino: 'Varios reinos', rol: 'Arma de fuego', imagen: 'hojas-del-caos.jpg',
    descripcion: 'Espadas atadas a cadenas con fuego. Son un recuerdo del pasado de Kratos y muy buenas contra grupos.', poder: 92, peligro: 5 },
  { id: 17, categoria: 'Arma', nombre: 'Escudo del Guardián', reino: 'Midgard', rol: 'Defensa', imagen: 'escudo-del-guardian.jpg',
    descripcion: 'Escudo que Kratos lleva en el brazo para bloquear y rechazar golpes. Se puede mejorar con el tiempo.', poder: 50, peligro: 1 },
  { id: 18, categoria: 'Arma', nombre: 'Arco de Atreus', reino: 'Midgard', rol: 'Arma a distancia', imagen: 'atreus-y-su-arco.jpg', encuadre: 'right center',
    descripcion: 'Arco de Atreus con el que ayuda desde lejos. Atonta y distrae a los enemigos mientras Kratos ataca.', poder: 45, peligro: 2 },

  // --- reinos ---
  { id: 19, categoria: 'Reino', nombre: 'Midgard', reino: 'Midgard', rol: 'Reino de los mortales', imagen: 'midgard.jpg',
    descripcion: 'Donde empieza y gran parte de la aventura. Incluye bosques, montañas y el gran Lago de los Nueve.', poder: 50, peligro: 2 },
  { id: 20, categoria: 'Reino', nombre: 'Alfheim', reino: 'Alfheim', rol: 'Reino de los elfos', imagen: 'alfheim.jpg',
    descripcion: 'Reino lleno de luz y de elfos. Hay que visitarlo para avanzar en la historia.', poder: 60, peligro: 3 },
  { id: 21, categoria: 'Reino', nombre: 'Helheim', reino: 'Helheim', rol: 'Reino de los muertos', imagen: 'helheim.jpg',
    descripcion: 'Lugar oscuro y frío donde van los muertos. Tiene puzles y un ambiente muy inquietante.', poder: 65, peligro: 4 },
  { id: 22, categoria: 'Reino', nombre: 'Niflheim', reino: 'Niflheim', rol: 'Reino de la niebla', imagen: 'niflheim.jpg',
    descripcion: 'Reino de hielo y niebla. Contiene pruebas largas para quien quiera completar el juego del todo.', poder: 70, peligro: 4 },
  { id: 23, categoria: 'Reino', nombre: 'Muspelheim', reino: 'Muspelheim', rol: 'Reino del fuego', imagen: 'muspelheim.jpg',
    descripcion: 'Reino lleno de lava y desafíos de combate para los jugadores más expertos.', poder: 75, peligro: 5 },
  { id: 24, categoria: 'Reino', nombre: 'Jötunheim', reino: 'Jötunheim', rol: 'Reino de los gigantes', imagen: 'jotunheim.jpg',
    descripcion: 'Reino de los gigantes y destino final del viaje de Kratos y Atreus.', poder: 80, peligro: 2 }
];

// nombres que uso en localStorage
const CLAVE_TEMA = 'nr-tema';
const CLAVE_FAV = 'nr-favoritos';
const CLAVE_PROPIAS = 'nr-propias';


/* funciones que uso en todas partes */

// si no hay nada guardado o el json está mal, devuelvo el valor por defecto
function leerStorage(clave, porDefecto) {
  try {
    const guardado = localStorage.getItem(clave);
    return guardado === null ? porDefecto : JSON.parse(guardado);
  } catch (error) {
    return porDefecto;
  }
}

// devuelve false si no se ha podido guardar (por ejemplo, si no queda espacio)
function guardarStorage(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
    return true;
  } catch (error) {
    return false;
  }
}

// minúsculas y sin tildes, así "jotunheim" encuentra "jötunheim"
function normalizar(texto) {
  return texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

// uso textContent y no innerHTML para que no se pueda meter html desde el formulario
function crearElemento(etiqueta, clase, texto) {
  const elemento = document.createElement(etiqueta);
  if (clase) elemento.className = clase;
  if (texto !== undefined) elemento.textContent = texto;
  return elemento;
}

// botón con data-accion y data-id, para saber luego qué se ha pulsado
function crearBoton(texto, clase, accion, id) {
  const boton = crearElemento('button', clase, texto);
  boton.type = 'button';
  boton.dataset.accion = accion;
  boton.dataset.id = id;
  return boton;
}

// las imágenes que sube la persona ya son un "data:..." y van tal cual en el src.
// las que llevan "vertical" usan la versión grande también en la tarjeta,
// porque la pequeña es apaisada y en la tarjeta (que es vertical) se cortaba mal
function rutaImagen(entrada, grande) {
  if (entrada.imagen.startsWith('data:')) return entrada.imagen;
  return (grande || entrada.vertical ? 'img/grande/' : 'img/') + entrada.imagen;
}

// las de la guía más las que ha creado la persona
function obtenerTodas() {
  return entradas.concat(leerStorage(CLAVE_PROPIAS, []));
}

// 3 -> "★★★☆☆"
function dibujarPeligro(numero) {
  return '★'.repeat(numero) + '☆'.repeat(5 - numero);
}


/* modo oscuro */

// pone el tema en la página y cambia el icono y el texto del botón
function aplicarTema(oscuro) {
  const boton = document.querySelector('#btnTema');
  document.body.classList.toggle('oscuro', oscuro);
  boton.setAttribute('aria-pressed', String(oscuro));
  boton.querySelector('img').src = oscuro ? 'img/modo-oscuro.png' : 'img/modo-claro.png';
  boton.setAttribute('aria-label', oscuro ? 'Modo oscuro activado. Pulsa para el modo claro' : 'Modo claro activado. Pulsa para el modo oscuro');
}

// cargo el tema guardado y preparo el botón para cambiarlo
function iniciarTema() {
  // empieza en oscuro salvo que se haya guardado "claro"
  aplicarTema(leerStorage(CLAVE_TEMA, 'oscuro') === 'oscuro');

  document.querySelector('#btnTema').addEventListener('click', function () {
    const oscuro = !document.body.classList.contains('oscuro');
    aplicarTema(oscuro);
    guardarStorage(CLAVE_TEMA, oscuro ? 'oscuro' : 'claro');
  });
}


/* menú del móvil */

// el botón de hamburguesa abre y cierra el menú en el móvil
function iniciarMenu() {
  const boton = document.querySelector('#btnMenu');
  const menu = document.querySelector('#menu');

  // true lo abre y false lo cierra (y aviso con aria-expanded)
  function mostrarMenu(abrir) {
    menu.classList.toggle('abierto', abrir);
    boton.setAttribute('aria-expanded', String(abrir));
  }

  boton.addEventListener('click', function () {
    mostrarMenu(!menu.classList.contains('abierto'));
  });

  // con escape se cierra y el foco vuelve al botón
  document.addEventListener('keydown', function (evento) {
    if (evento.key === 'Escape' && menu.classList.contains('abierto')) {
      mostrarMenu(false);
      boton.focus();
    }
  });
}


/* catálogo (index.html) */

// se tiene que cumplir todo a la vez: el texto, la categoría y lo de solo favoritos
function filtrarEntradas(lista, texto, categoria, soloFav, favoritos) {
  const buscado = normalizar(texto.trim());
  return lista.filter(function (entrada) {
    // busco en varios campos a la vez
    const contenido = normalizar(entrada.nombre + ' ' + entrada.descripcion + ' ' + entrada.reino + ' ' + entrada.rol);
    return contenido.includes(buscado)
      && (categoria === 'todas' || entrada.categoria === categoria)
      && (!soloFav || favoritos.includes(entrada.id));
  });
}

// ordeno una copia (slice) para no tocar la lista original
function ordenarEntradas(lista, criterio) {
  const copia = lista.slice();
  if (criterio === 'poder') {
    copia.sort((a, b) => b.poder - a.poder);
  } else if (criterio === 'peligro') {
    copia.sort((a, b) => (b.peligro - a.peligro) || (b.poder - a.poder));   // si empatan, por poder
  } else {
    copia.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
  }
  return copia;
}

// si la lista está vacía devuelvo 0 para no dividir entre cero
function calcularMedia(lista, campo) {
  if (lista.length === 0) return 0;
  let suma = 0;
  for (const elemento of lista) suma += elemento[campo];
  return Math.round(suma / lista.length);
}

// recuadro con el icono de la categoría para cuando no hay imagen (el icono lo pone el css)
function crearMarcador(entrada) {
  const marcador = crearElemento('div', 'marcador ' + normalizar(entrada.categoria));
  marcador.setAttribute('aria-hidden', 'true');
  return marcador;
}

// la tarjeta tiene dos caras: delante la imagen, el nombre y el botón redondo de girar,
// y detrás (al girarla) toda la información, los botones y otro botón redondo para volver
function crearTarjeta(entrada, esFavorita) {
  const tarjeta = crearElemento('article', 'tarjeta ' + normalizar(entrada.categoria));
  const frente = crearElemento('div', 'cara frente');
  const dorso = crearElemento('div', 'cara dorso');

  if (entrada.imagen) {
    const imagen = document.createElement('img');
    imagen.src = rutaImagen(entrada, false);
    imagen.alt = entrada.nombre + ' (' + entrada.categoria + ')';
    imagen.loading = 'lazy';
    imagen.width = 640;
    imagen.height = 480;
    // algunas imágenes necesitan otro encuadre para que no se corte la cabeza
    if (entrada.encuadre) imagen.style.objectPosition = entrada.encuadre;
    // si la imagen no carga, pongo el marcador en su sitio
    imagen.addEventListener('error', function () { imagen.replaceWith(crearMarcador(entrada)); }, { once: true });
    frente.appendChild(imagen);
  } else {
    frente.appendChild(crearMarcador(entrada));
  }
  // abajo, sobre la franja oscura, el nombre
  const pie = crearElemento('div', 'frente-pie');
  pie.appendChild(crearElemento('h3', '', entrada.nombre));
  frente.appendChild(pie);

  // botón redondo arriba a la derecha para girar la tarjeta. así lo que se pulsa es un button
  // y no el article (en el móvil es la única forma de girarla). no lleva texto, solo el icono
  // (lo pone el css), por eso el aria-label dice lo que hace
  const verDatos = crearBoton('', 'girar', 'girar', entrada.id);
  verDatos.setAttribute('aria-label', 'Ver los datos de ' + entrada.nombre);
  verDatos.setAttribute('aria-expanded', 'false');   // false = se ve la imagen, true = se ven los datos
  frente.appendChild(verDatos);

  // arriba: la categoría, si la entrada es tuya un enlace pequeño para editarla
  // (abre el formulario con ?editar=id), y el botón redondo para volver a la imagen
  const cabeza = crearElemento('div', 'dorso-cabeza');
  cabeza.appendChild(crearElemento('p', 'etiqueta', entrada.categoria + (entrada.propia ? ' · tuya' : '')));
  if (entrada.propia) {
    const editar = crearElemento('a', 'editar', '✎ Editar');
    editar.href = 'anotar.html?editar=' + entrada.id;
    editar.setAttribute('aria-label', 'Editar ' + entrada.nombre);
    cabeza.appendChild(editar);
  }
  // misma acción "girar" que el de delante, porque los dos hacen lo mismo: darle la vuelta
  const volver = crearBoton('', 'volver', 'girar', entrada.id);
  volver.setAttribute('aria-label', 'Volver a la imagen de ' + entrada.nombre);
  cabeza.appendChild(volver);
  dorso.appendChild(cabeza);
  dorso.appendChild(crearElemento('p', 'dato', entrada.rol ? entrada.rol + ' · ' + entrada.reino : entrada.reino));
  dorso.appendChild(crearElemento('p', 'descripcion', entrada.descripcion));
  dorso.appendChild(crearElemento('p', 'dato', 'Poder: ' + entrada.poder + '/100'));

  // la barra es solo decoración, el número ya está escrito arriba
  const barra = crearElemento('div', 'barra-poder');
  barra.setAttribute('aria-hidden', 'true');
  const relleno = document.createElement('span');
  relleno.style.width = entrada.poder + '%';
  barra.appendChild(relleno);
  dorso.appendChild(barra);

  const peligro = crearElemento('p', 'peligro', dibujarPeligro(entrada.peligro));
  peligro.setAttribute('aria-label', 'Peligro ' + entrada.peligro + ' de 5');
  dorso.appendChild(peligro);

  const acciones = crearElemento('div', 'acciones');
  const botonFav = crearBoton(esFavorita ? '★ Favorito' : '☆ Favorito', 'boton fav', 'fav', entrada.id);
  botonFav.setAttribute('aria-pressed', String(esFavorita));
  acciones.appendChild(botonFav);
  acciones.appendChild(crearBoton('Ver ficha', 'boton', 'ver', entrada.id));
  dorso.appendChild(acciones);

  tarjeta.appendChild(frente);
  tarjeta.appendChild(dorso);
  return tarjeta;
}

// le doy la vuelta a la tarjeta con la clase "girada" (el giro lo hace el css).
// sirve para los dos botones redondos (el de delante y el de volver), por eso busco la tarjeta desde el botón
function girarTarjeta(boton) {
  const tarjeta = boton.closest('.tarjeta');
  const girada = tarjeta.classList.toggle('girada');
  // aria-expanded va en el de delante, para que el lector de pantalla sepa si se ven los datos
  tarjeta.querySelector('.girar').setAttribute('aria-expanded', String(girada));
  // paso el foco al botón de la cara que se ve ahora; si no, con el teclado se quedaría
  // en la cara que se ha ido (y la de atrás no se daría la vuelta, porque el css la gira si tiene el foco)
  tarjeta.querySelector(girada ? '.volver' : '.girar').focus({ preventScroll: true });
}

// preparo los filtros y los botones de las tarjetas, y pinto el catálogo la primera vez
function iniciarCatalogo() {
  const buscador = document.querySelector('#buscador');
  const controles = document.querySelector('#controles');
  const filtroCategoria = document.querySelector('#filtroCategoria');   // el grupo de píldoras
  const orden = document.querySelector('#orden');
  const soloFav = document.querySelector('#soloFav');
  const rejilla = document.querySelector('#rejilla');
  const resumen = document.querySelector('#resumen');
  const vacio = document.querySelector('#vacio');
  let favoritos = leerStorage(CLAVE_FAV, []);   // array de ids

  // animar solo al cargar y al cambiar filtros; con cada letra del buscador parpadeaba todo
  function pintarCatalogo(animar) {
    const todas = obtenerTodas();
    const filtradas = filtrarEntradas(todas, buscador.value, controles.elements.categoria.value, soloFav.checked, favoritos);
    const lista = ordenarEntradas(filtradas, orden.value);

    rejilla.replaceChildren();
    lista.forEach(function (entrada, posicion) {
      const tarjeta = crearTarjeta(entrada, favoritos.includes(entrada.id));
      if (animar) {
        tarjeta.classList.add('aparece');
        tarjeta.style.animationDelay = Math.min(posicion, 12) * 40 + 'ms';   // una detrás de otra
      }
      rejilla.appendChild(tarjeta);
    });

    resumen.textContent = 'Mostrando ' + lista.length + ' de ' + todas.length +
      ' entradas · poder medio: ' + calcularMedia(lista, 'poder');
    vacio.hidden = lista.length > 0;
  }

  // si ya era favorito lo quito, y si no lo añado
  function alternarFavorito(id) {
    // miro antes de redibujar si la tarjeta estaba girada, para dejarla igual
    const selector = 'button[data-accion="fav"][data-id="' + id + '"]';
    const viejo = rejilla.querySelector(selector);
    const estabaGirada = viejo !== null && viejo.closest('.tarjeta').classList.contains('girada');

    if (favoritos.includes(id)) {
      favoritos = favoritos.filter(f => f !== id);
    } else {
      favoritos.push(id);
    }
    guardarStorage(CLAVE_FAV, favoritos);
    pintarCatalogo(false);

    // al redibujar se pierde el foco, así que se lo devuelvo al botón nuevo
    const boton = rejilla.querySelector(selector);
    if (boton) {
      // la tarjeta nueva sale sin girar; si la otra estaba girada, la giro con su botón de delante
      if (estabaGirada) girarTarjeta(boton.closest('.tarjeta').querySelector('.girar'));
      boton.focus();
      boton.classList.add('pop');
      boton.addEventListener('animationend', () => boton.classList.remove('pop'), { once: true });
    }
  }

  // relleno la ventana (dialog) con los datos de la entrada y la abro
  function abrirFicha(id) {
    const entrada = obtenerTodas().find(e => e.id === id);
    if (!entrada) return;

    document.querySelector('#fichaTitulo').textContent = entrada.nombre;
    const fichaImagen = document.querySelector('#fichaImagen');
    fichaImagen.hidden = !entrada.imagen;
    if (entrada.imagen) {
      fichaImagen.src = rutaImagen(entrada, true);   // aquí va la imagen entera
      fichaImagen.alt = entrada.nombre;
    }

    const datos = document.querySelector('#fichaDatos');
    datos.replaceChildren();
    const filas = [
      ['Categoría', entrada.categoria],
      ['Reino', entrada.reino],
      ['Papel', entrada.rol || 'Sin indicar'],
      ['Descripción', entrada.descripcion],
      ['Poder', entrada.poder + ' / 100'],
      ['Peligro', dibujarPeligro(entrada.peligro)]
    ];
    for (const [titulo, valor] of filas) {
      datos.appendChild(crearElemento('dt', '', titulo));
      datos.appendChild(crearElemento('dd', '', valor));
    }
    document.querySelector('#ficha').showModal();
  }

  buscador.addEventListener('input', () => pintarCatalogo(false));
  filtroCategoria.addEventListener('change', () => pintarCatalogo(true));
  orden.addEventListener('change', () => pintarCatalogo(true));
  soloFav.addEventListener('change', () => pintarCatalogo(true));

  // si se pulsa enter en el buscador no quiero que se recargue la página
  controles.addEventListener('submit', evento => evento.preventDefault());

  document.querySelector('#btnLimpiar').addEventListener('click', function () {
    buscador.value = '';
    controles.elements.categoria.value = 'todas';   // marca la píldora "todas"
    orden.value = 'nombre';
    soloFav.checked = false;
    pintarCatalogo(true);
    buscador.focus();
  });

  // un solo click en la rejilla para todos los botones (delegación de eventos),
  // porque las tarjetas se borran y se crean cada dos por tres
  rejilla.addEventListener('click', function (evento) {
    const boton = evento.target.closest('button');
    if (!boton) return;   // si no se ha pulsado un botón no hago nada (la tarjeta en sí no se pulsa)
    const id = Number(boton.dataset.id);
    if (boton.dataset.accion === 'girar') girarTarjeta(boton);
    if (boton.dataset.accion === 'fav') alternarFavorito(id);
    if (boton.dataset.accion === 'ver') abrirFicha(id);
  });

  pintarCatalogo(true);
}


/* formulario (anotar.html) */

// devuelve el error del campo, o '' si está bien
function validarCampo(campo) {
  const valor = campo.value.trim();

  if (campo.id === 'nombre') {
    if (valor === '') return 'Escribe un nombre.';
    if (valor.length < 3) return 'El nombre debe tener al menos 3 letras.';
  }
  if (campo.id === 'categoria' && valor === '') return 'Elige una categoría.';
  if (campo.id === 'reino' && valor === '') return 'Elige un reino.';

  if (campo.id === 'poder' || campo.id === 'peligro') {
    const maximo = campo.id === 'poder' ? 100 : 5;
    const numero = Number(valor);
    if (valor === '') return 'Escribe un número.';
    if (!Number.isInteger(numero) || numero < 1 || numero > maximo) {
      return 'Debe ser un número entero entre 1 y ' + maximo + '.';
    }
  }

  // la imagen no es obligatoria, pero si hay archivo tiene que ser imagen y de 8 mb como mucho
  if (campo.id === 'imagen' && campo.files.length > 0) {
    const archivo = campo.files[0];
    if (!archivo.type.startsWith('image/')) return 'El archivo tiene que ser una imagen (PNG, JPG o WebP).';
    if (archivo.size > 8 * 1024 * 1024) return 'La imagen pesa demasiado (máximo 8 MB).';
  }

  if (campo.id === 'descripcion' && valor.length < 20) {
    return 'La descripción debe tener al menos 20 caracteres (llevas ' + valor.length + ').';
  }
  return '';
}

// pone el error debajo del campo y devuelve true si está bien
function mostrarError(campo) {
  const mensaje = validarCampo(campo);
  document.querySelector('#error-' + campo.id).textContent = mensaje;
  campo.setAttribute('aria-invalid', String(mensaje !== ''));
  return mensaje === '';
}

// recorto la imagen con la forma de las tarjetas con un canvas y la paso a texto
// para poder guardarla en localStorage sin que ocupe demasiado
function prepararImagen(archivo) {
  return new Promise(function (resolver, rechazar) {
    const direccion = URL.createObjectURL(archivo);
    const foto = new Image();
    foto.addEventListener('load', function () {
      // la dejo en 480x600, que es la misma forma que la tarjeta (4:5)
      const ancho = 480;
      const alto = 600;
      const lienzo = document.createElement('canvas');
      lienzo.width = ancho;
      lienzo.height = alto;
      // escalo para que la llene y corto lo que sobra: si sobra de lado, quito lo mismo
      // por cada lado; si sobra de alto, quito más de abajo (las caras suelen estar arriba)
      const escala = Math.max(ancho / foto.width, alto / foto.height);
      const w = foto.width * escala;
      const h = foto.height * escala;
      lienzo.getContext('2d').drawImage(foto, (ancho - w) / 2, (alto - h) * 0.25, w, h);
      URL.revokeObjectURL(direccion);
      resolver(lienzo.toDataURL('image/jpeg', 0.8));
    });
    foto.addEventListener('error', function () {
      URL.revokeObjectURL(direccion);
      rechazar(new Error('No se ha podido leer la imagen'));
    });
    foto.src = direccion;
  });
}

// todo lo del formulario: validar, guardar, editar y la lista de mis entradas
function iniciarFormulario() {
  const formulario = document.querySelector('#formulario');
  const campos = formulario.querySelectorAll('input, select, textarea');
  const descripcion = document.querySelector('#descripcion');
  const contador = document.querySelector('#contador');
  const mensajeOk = document.querySelector('#mensajeOk');
  const lista = document.querySelector('#listaPropias');
  const campoImagen = document.querySelector('#imagen');
  const vistaPrevia = document.querySelector('#vistaPrevia');
  const previa = document.querySelector('#previa');
  const botonGuardar = document.querySelector('#btnGuardar');
  const botonCancelar = document.querySelector('#cancelarEdicion');
  let imagenElegida = '';   // '' = sin imagen
  let editandoId = null;    // null = estoy creando una nueva

  // mensaje encima del formulario; si no le paso clase sale como mensaje bueno
  function avisar(texto, clase) {
    mensajeOk.replaceChildren(crearElemento('p', clase || 'mensaje-ok', texto));
  }

  // dejo el campo de la imagen como al principio, sin vista previa ni error
  function quitarImagen() {
    imagenElegida = '';
    campoImagen.value = '';
    vistaPrevia.hidden = true;
    previa.removeAttribute('src');
    document.querySelector('#error-imagen').textContent = '';
    campoImagen.setAttribute('aria-invalid', 'false');
  }

  // lista "mis entradas", cada una con editar y borrar
  function pintarPropias() {
    const propias = leerStorage(CLAVE_PROPIAS, []);
    lista.replaceChildren();
    for (const entrada of propias) {
      const item = crearElemento('li');
      if (entrada.imagen) {
        const miniatura = document.createElement('img');
        miniatura.src = rutaImagen(entrada, false);
        miniatura.alt = '';
        miniatura.width = 48;
        miniatura.height = 60;
        item.appendChild(miniatura);
      }
      item.appendChild(crearElemento('span', '', entrada.nombre + ' (' + entrada.categoria + ', ' + entrada.reino + ')'));
      for (const [texto, accion] of [['Editar', 'editar'], ['Borrar', 'borrar']]) {
        const boton = crearBoton(texto, 'boton', accion, entrada.id);
        boton.setAttribute('aria-label', texto + ' ' + entrada.nombre);
        item.appendChild(boton);
      }
      lista.appendChild(item);
    }
    document.querySelector('#sinPropias').hidden = propias.length > 0;
  }

  // vuelve a "crear nueva": formulario vacío y sin errores
  function terminarEdicion() {
    editandoId = null;
    quitarImagen();
    formulario.reset();
    contador.textContent = '0';
    campos.forEach(function (campo) {
      campo.setAttribute('aria-invalid', 'false');
      document.querySelector('#error-' + campo.id).textContent = '';
    });
    botonGuardar.textContent = 'Guardar entrada';
    botonCancelar.hidden = true;
  }

  // rellena el formulario con una entrada para cambiarla
  function empezarEdicion(id) {
    const entrada = leerStorage(CLAVE_PROPIAS, []).find(e => e.id === id);
    if (!entrada) return;   // por si el id de la dirección no existe

    terminarEdicion();
    editandoId = id;
    formulario.nombre.value = entrada.nombre;
    formulario.categoria.value = entrada.categoria;
    formulario.reino.value = entrada.reino;
    formulario.poder.value = entrada.poder;
    formulario.peligro.value = entrada.peligro;
    descripcion.value = entrada.descripcion;
    contador.textContent = descripcion.value.length;

    // si tenía imagen la enseño, y se queda salvo que elija otra
    if (entrada.imagen) {
      imagenElegida = entrada.imagen;
      previa.src = entrada.imagen;
      vistaPrevia.hidden = false;
    }

    botonGuardar.textContent = 'Guardar cambios';
    botonCancelar.hidden = false;
    avisar('Estás editando: ' + entrada.nombre);
    formulario.scrollIntoView({ behavior: 'smooth', block: 'start' });
    formulario.nombre.focus({ preventScroll: true });
  }

  botonCancelar.addEventListener('click', function () {
    terminarEdicion();
    avisar('Edición cancelada.');
  });

  descripcion.addEventListener('input', function () {
    contador.textContent = descripcion.value.length;
  });

  // compruebo cada campo al salir de él, y si ya tenía error lo vuelvo a mirar mientras escribe
  campos.forEach(function (campo) {
    campo.addEventListener('change', () => mostrarError(campo));
    campo.addEventListener('input', function () {
      if (campo.getAttribute('aria-invalid') === 'true') mostrarError(campo);
    });
  });

  campoImagen.addEventListener('change', function () {
    imagenElegida = '';
    vistaPrevia.hidden = true;
    if (campoImagen.files.length === 0 || !mostrarError(campoImagen)) return;

    prepararImagen(campoImagen.files[0]).then(function (texto) {
      imagenElegida = texto;
      previa.src = texto;
      vistaPrevia.hidden = false;
    }).catch(function () {
      document.querySelector('#error-imagen').textContent = 'No he podido leer esa imagen. Prueba con otra.';
      campoImagen.setAttribute('aria-invalid', 'true');
    });
  });
  document.querySelector('#quitarImagen').addEventListener('click', quitarImagen);

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    mensajeOk.replaceChildren();

    // miro todos los campos y llevo el foco al primero que esté mal
    let primerError = null;
    campos.forEach(function (campo) {
      if (!mostrarError(campo) && primerError === null) primerError = campo;
    });
    if (primerError) {
      primerError.focus();
      return;
    }

    const propias = leerStorage(CLAVE_PROPIAS, []);
    const datos = {
      categoria: formulario.categoria.value,
      nombre: formulario.nombre.value.trim(),
      reino: formulario.reino.value,
      descripcion: descripcion.value.trim(),
      poder: Number(formulario.poder.value),
      peligro: Number(formulario.peligro.value)
    };
    const estabaEditando = editandoId !== null;

    let entrada;
    if (estabaEditando) {
      // conservo el id, el rol y "propia", y cambio el resto
      const posicion = propias.findIndex(e => e.id === editandoId);
      entrada = Object.assign({}, propias[posicion], datos);
      propias[posicion] = entrada;
    } else {
      // date.now() me sirve de id porque nunca se repite
      entrada = Object.assign({ id: Date.now(), rol: '', propia: true }, datos);
      propias.push(entrada);
    }
    if (imagenElegida !== '') {
      entrada.imagen = imagenElegida;
    } else {
      delete entrada.imagen;   // la ha quitado (o nunca tuvo)
    }

    if (!guardarStorage(CLAVE_PROPIAS, propias)) {
      avisar('No se ha podido guardar: el navegador no tiene espacio. Prueba con una imagen más pequeña o borra alguna entrada.', 'error');
      return;
    }

    terminarEdicion();
    avisar(estabaEditando ? 'Cambios guardados. Ya los puedes ver en el catálogo.' : 'Entrada guardada. Ya puedes verla en el catálogo.');
    pintarPropias();
  });

  // editar y borrar de "mis entradas" (otra vez delegación de eventos)
  lista.addEventListener('click', function (evento) {
    const boton = evento.target.closest('button');
    if (!boton) return;
    const id = Number(boton.dataset.id);
    if (boton.dataset.accion === 'editar') {
      empezarEdicion(id);
      return;
    }
    if (editandoId === id) terminarEdicion();   // si borro la que estaba editando
    guardarStorage(CLAVE_PROPIAS, leerStorage(CLAVE_PROPIAS, []).filter(e => e.id !== id));
    guardarStorage(CLAVE_FAV, leerStorage(CLAVE_FAV, []).filter(f => f !== id));   // y fuera de favoritos
    pintarPropias();
  });

  pintarPropias();

  // si vengo del botón "editar" de una tarjeta, la dirección trae ?editar=id
  const idEnDireccion = new URLSearchParams(window.location.search).get('editar');
  if (idEnDireccion !== null) empezarEdicion(Number(idEnDireccion));
}


/* easter egg: modo espartano
   con el código konami (↑ ↑ ↓ ↓ ← → ← → b a) la página arde, suben brasas
   y suena un grito. se quita solo a los 7 segundos o con escape. */

const RUTA_GRITO = 'audio/grito.mp3';
const CODIGO_KONAMI = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
const SEGUNDOS_FUEGO = 7;

// cada brasa con posición, tamaño y velocidad al azar
function crearBrasas(cantidad) {
  const contenedor = crearElemento('div', 'brasas');
  contenedor.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < cantidad; i++) {
    const brasa = crearElemento('span', 'brasa');
    brasa.style.left = Math.random() * 100 + '%';
    brasa.style.setProperty('--tam', (2 + Math.random() * 5) + 'px');
    brasa.style.setProperty('--deriva', (Math.random() * 120 - 60) + 'px');
    brasa.style.animationDuration = (2.5 + Math.random() * 3.5) + 's';
    brasa.style.animationDelay = (Math.random() * 3) + 's';
    contenedor.appendChild(brasa);
  }
  return contenedor;
}

// si el navegador no deja reproducirlo, da igual: el fuego sale igual
function reproducirGrito() {
  const sonido = new Audio(RUTA_GRITO);
  sonido.volume = 0.8;
  sonido.play().catch(function () {});
}

// panel del pie con una tecla por paso del código. son botones,
// así que también se puede hacer con el dedo en el móvil
function crearPanelCodigo(alPulsar) {
  const nombres = {
    arrowup: ['↑', 'Flecha arriba'],
    arrowdown: ['↓', 'Flecha abajo'],
    arrowleft: ['←', 'Flecha izquierda'],
    arrowright: ['→', 'Flecha derecha'],
    b: ['B', 'Tecla B'],
    a: ['A', 'Tecla A']
  };
  const panel = crearElemento('div', 'codigo');
  panel.setAttribute('role', 'group');
  panel.setAttribute('aria-label', 'Modo espartano');
  panel.appendChild(crearElemento('p', 'codigo-titulo', 'MODO ESPARTANO'));

  const fila = crearElemento('div', 'codigo-teclas');
  const teclas = CODIGO_KONAMI.map(function (nombre) {
    const tecla = crearElemento('button', 'tecla', nombres[nombre][0]);
    tecla.type = 'button';
    tecla.setAttribute('aria-label', nombres[nombre][1]);
    tecla.addEventListener('click', () => alPulsar(nombre));
    fila.appendChild(tecla);
    return tecla;
  });
  panel.appendChild(fila);
  return { panel: panel, teclas: teclas };
}

// pongo el panel en el pie y voy mirando las teclas para ver si se hace el código
function iniciarEasterEgg() {
  let posicion = 0;          // teclas acertadas seguidas
  let temporizador = null;
  let capa = null;           // la capa del fuego mientras está encendido
  const codigo = crearPanelCodigo(procesarTecla);
  const pie = document.querySelector('.pie .contenedor');
  if (pie) pie.appendChild(codigo.panel);

  // enciendo en rojo las teclas acertadas
  function pintarProgreso() {
    codigo.teclas.forEach((tecla, i) => tecla.classList.toggle('encendida', i < posicion));
  }

  // quito el fuego (cuando pasa el tiempo o al pulsar escape)
  function apagar() {
    clearTimeout(temporizador);
    document.body.classList.remove('espartano');
    if (capa) {
      capa.remove();
      capa = null;
    }
  }

  // creo la capa con las llamas, las brasas y el texto, y la apago sola a los 7 segundos
  function encender() {
    if (capa) return;   // ya está ardiendo
    capa = crearElemento('div', 'fuego-capa');
    capa.setAttribute('aria-hidden', 'true');

    const llamas = crearElemento('div', 'llamas');
    for (let i = 0; i < 28; i++) {
      const llama = crearElemento('span', 'llama');
      llama.style.setProperty('--alto', (90 + Math.random() * 170) + 'px');
      llama.style.animationDelay = (Math.random() * 0.8) + 's';
      llama.style.animationDuration = (0.6 + Math.random() * 0.7) + 's';
      llamas.appendChild(llama);
    }
    capa.appendChild(llamas);
    capa.appendChild(crearBrasas(45));
    capa.appendChild(crearElemento('p', 'grito-texto', '¡ESPARTA!'));

    document.body.appendChild(capa);
    document.body.classList.add('espartano');
    reproducirGrito();
    temporizador = setTimeout(apagar, SEGUNDOS_FUEGO * 1000);
  }

  // sirve tanto para el teclado como para los botones del panel
  function procesarTecla(tecla) {
    if (tecla === CODIGO_KONAMI[posicion]) {
      posicion++;
      pintarProgreso();
      if (posicion === CODIGO_KONAMI.length) {
        // código completo: las teclas parpadean un momento y vuelven a cero
        codigo.panel.classList.add('completo');
        setTimeout(function () {
          codigo.panel.classList.remove('completo');
          posicion = 0;
          pintarProgreso();
        }, 1200);
        encender();
      }
      return;
    }
    // fallo: vuelvo a empezar (aunque si la tecla es ↑ ya cuenta como la primera)
    const habiaProgreso = posicion > 0;
    posicion = tecla === CODIGO_KONAMI[0] ? 1 : 0;
    pintarProgreso();
    if (habiaProgreso) {
      codigo.panel.classList.remove('fallo');
      void codigo.panel.offsetWidth;   // truco para que la animación del temblor se repita
      codigo.panel.classList.add('fallo');
    }
  }

  document.addEventListener('keydown', function (evento) {
    if (evento.key === 'Escape') {
      apagar();
      return;
    }
    const tecla = evento.key.toLowerCase();
    // mayús, ctrl, etc. no cuentan
    if (['shift', 'control', 'alt', 'meta', 'capslock'].includes(tecla)) return;
    // enter o espacio sobre una tecla del panel ya cuentan por el click; así no cuento dos veces
    if (evento.target.closest('.tecla') && (tecla === 'enter' || tecla === ' ')) return;
    procesarTecla(tecla);
  });
}


/* arranque
   el script lleva defer, así que el html ya está cargado aquí */
iniciarTema();
iniciarMenu();
iniciarEasterEgg();

// unas pocas brasas subiendo por la portada (prepend para que queden detrás del texto)
const portada = document.querySelector('.portada');
if (portada) portada.prepend(crearBrasas(22));

if (document.querySelector('#rejilla')) iniciarCatalogo();
if (document.querySelector('#formulario')) iniciarFormulario();
