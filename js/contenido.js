// q(título, opciones separadas por |, índice correcto desde 0, explicación, ilustración)
// s(título, consigna, ilustración)

const names = [
  "¿Dónde queda Uruguay?",
  "Navidad al revés",
  "¡Qué animales!",
  "¿Hablás uruguayo?",
  "Sabores de casa",
  "¡Vamos, la Celeste!",
  "El ritmo del barrio",
];
// Pregunta, opciones, respuesta, explicación e ilustración.
const q = (t, a, k, e, i) => ({ t, a: a.split("|"), k, e, i }),
  s = (t, e, i) => ({ t, e, i });
const games = [
  [
    q(
      "¿En qué continente está Uruguay?",
      "Europa|América del Sur|África",
      1,
      "¡Cruzamos el océano Atlántico desde España!",
    ),
    s(
      "De Valencia a Montevideo, la capital de Uruguay",
      "¿Les parece que Uruguay está cerca o lejos de España? ¿Podríamos llegar en coche?",
      "map",
    ),
    q(
      "¿Qué dibujo esconde la bandera?",
      "Una luna|Una estrella|Un sol",
      2,
      "Bandera de Uruguay con el sol en la esquina superior izquierda",
      "bandera",
    ),
  ],
  [
    s(
      "¿Qué hace Papá Noel ahí?",
      "Miren bien el dibujo. ¿Qué se llevarían ustedes para pasar el día con él?",
      1,
    ),
    q(
      "En Navidad, en Uruguay es…",
      "Invierno|Verano|Otoño",
      1,
      "¡Verano! Mientras en Valencia nos ponemos el abrigo, en Uruguay vamos a la playa.",
    ),
  ],
  [
    q(
      "¿Qué hay más en Uruguay?",
      "Personas|Vacas|Hay un empate",
      1,
      "¡Hay más de tres vacas por cada persona! Imaginen que cada uno de ustedes tuviera tres vacas en casa.",
      4,
    ),
    q(
      "El carpincho es el roedor más grande del mundo. ¿Qué le encanta hacer?",
      "Trepar palmeras|Volar|Nadar",
      2,
      "¡Nadar! Al carpincho también se lo conoce como capibara.",
      0,
    ),
    q(
      "¿Cuál de estos animales tiene alas, pero no puede volar?",
      "Un ñandú|Una gaviota|Un loro",
      0,
      "¡El ñandú! Es parecido al avestruz y puede correr muy rápido.",
      2,
    ),
  ],
  [
    q(
      "¿Qué son los championes?",
      "Zapatillas|Campeones|Champiñones",
      0,
      "¡Zapatillas! En Uruguay nos ponemos los championes para hacer deporte.",
      "championes",
    ),
    q(
      "Si digo «¡Gurises!», ¿a quién llamo?",
      "A los gatos|A los niños|A los abuelos",
      1,
      "¡A los niños! En Uruguay, «gurises» significa «chicos».",
    ),
    q(
      "¿Dónde me subo si tomo el ómnibus?",
      "En un barco|En un avión|En un autobús",
      2,
      "¡En un autobús! En Uruguay lo llamamos ómnibus.",
    ),
    q(
      "¿Qué fruta es la frutilla?",
      "La fresa|La manzana|La sandía",
      0,
      "¡Una fresa! ¿Quién quiere helado de frutilla?",
    ),
    q(
      "Si digo «¡Ta, vamos!», ¿qué significa?",
      "¡Nunca jamás!|¡Vale, vamos!|¡Hasta mañana!",
      1,
      "¡Vale, vamos! En Uruguay usamos «ta» como en España usamos «vale».",
    ),
    s(
      "¡A traducir en equipo!",
      "«Gurises, pónganse los championes que vamos en ómnibus a comprar frutillas. ¿Ta?»",
      "translate",
    ),
  ],
  [
    q(
      "¿Qué habrá en el paquete?",
      "Césped cortado|Té de menta|Yerba mate",
      2,
      "¡Yerba mate! Con estas hojitas preparamos una bebida muy popular en Uruguay.",
    ),
    s(
      "El equipo del mate",
      "Para tomar mate necesitamos un mate, una bombilla, yerba y un termo con agua caliente. ¿Para qué creen que sirve la bombilla?",
      8,
    ),
    q(
      "¿Qué hay entre las tapas de este alfajor?",
      "Dulce de leche|Crema de chocolate|Mermelada de fresa",
      0,
      "¡Dulce de leche! Es uno de los dulces favoritos de los uruguayos.",
      5,
    ),
  ],
  [
    q(
      "¿Qué apodo tiene la selección uruguaya?",
      "La Roja|La Celeste|La Naranja",
      1,
      "¡La Celeste! Por el color de su camiseta, igual que a la selección española la llaman La Roja.",
      6,
    ),
    q(
      "¿Dónde se jugó el primer Mundial de fútbol?",
      "España|Brasil|Uruguay",
      2,
      "¡En Uruguay! En 1930 organizamos el primer Mundial de fútbol y además lo ganamos. ¡Le ganamos 4 a 2 a Argentina en la final!",
    ),
    q(
      "¿Cuántas veces salió Uruguay campeón del mundo?",
      "Dos|Cuatro|Seis",
      1,
      "¡Cuatro! Antes del primer Mundial, Uruguay ganó dos veces el oro en fútbol en los Juegos Olímpicos. Después ganó dos Mundiales. ¡Por eso lleva cuatro estrellas!",
      6,
    ),
    s(
      "¡Relatores por diez segundos!",
      "La pelota se acerca al arco… ¡remata! Cuando levante la camiseta, gritamos juntos «¡Gooooool!».",
      6,
    ),
  ],
  [
    s(
      "¿Qué suena en la calle?",
      "El candombe es una música de Uruguay que nació de las tradiciones africanas. En Uruguay, grupos de personas salen a bailar y tocar los tambores por las calles.",
      7,
    ),
    q(
      "¿Qué baile nació en Uruguay y Argentina?",
      "El flamenco|El tango|La salsa",
      1,
      "¡El tango! Nació en Montevideo y Buenos Aires. Se baila en pareja, muy juntitos.",
      "tango",
    ),
  ],
];
