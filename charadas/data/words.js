/* El contenido se organiza por categoría y dificultad para que cada mazo
   tenga una cantidad pareja y sea fácil de revisar. */
(function (global) {
  "use strict";

  const decks = {
    peliculas: {
      facil: [
        "Titanic", "El rey león", "Jurassic Park", "Star Wars", "Toy Story",
        "Shrek", "Harry Potter", "Buscando a Nemo", "Mi pobre angelito", "Rocky",
        "Cars", "E.T.", "Frozen", "Coco", "Ratatouille",
        "Los Simpson", "Friends", "Spider-Man", "Batman", "Superman",
        "King Kong", "El mago de Oz", "La sirenita", "Aladdín", "El libro de la selva",
        "Cenicienta", "Blancanieves", "La bella y la bestia", "Los cazafantasmas", "Terminator",
        "Piratas del Caribe", "Karate Kid", "El Zorro", "Godzilla", "Los increíbles",
        "Charlie y la fábrica de chocolate", "El Grinch", "La máscara", "Misión imposible", "Rápidos y furiosos"
      ],
      media: [
        "Volver al futuro", "Breaking Bad", "Game of Thrones", "Stranger Things", "The Office",
        "El padrino", "Forrest Gump", "Indiana Jones", "El señor de los anillos", "Gladiador",
        "Pulp Fiction", "Kill Bill", "El exorcista", "Psicosis", "El resplandor",
        "El juego del calamar", "La casa de papel", "Dragon Ball", "Pokémon", "Bob Esponja",
        "Padre de familia", "Los Picapiedras", "Scooby-Doo", "Los caballeros del Zodiaco", "The Mandalorian",
        "The Last of Us", "Top Gun", "James Bond", "El diablo viste a la moda", "Madagascar",
        "Kung Fu Panda", "Intensa-mente", "Encanto", "El silencio de los inocentes", "Mujer bonita",
        "Ghost", "La novicia rebelde", "El gran hotel Budapest", "Futurama", "South Park"
      ],
      dificil: [
        "Interestelar", "El club de la pelea", "Origen", "El sexto sentido", "Memento",
        "Avatar", "El curioso caso de Benjamin Button", "El código Da Vinci", "Bastardos sin gloria", "Salvar al soldado Ryan",
        "La lista de Schindler", "El último samurái", "El laberinto del fauno", "Mad Max: furia en el camino", "Blade Runner",
        "2001: Odisea del espacio", "Duna", "El viaje de Chihiro", "El castillo ambulante", "Up",
        "Wall-E", "El cadáver de la novia", "El joven manos de tijera", "El gran pez", "La naranja mecánica",
        "Réquiem por un sueño", "El cisne negro", "Black Mirror", "Sherlock", "Dr. House",
        "The Walking Dead", "Lost", "Doctor Who", "Westworld", "The Crown",
        "El cuento de la criada", "Narcos", "House of Cards", "Chernobyl", "The Witcher"
      ]
    },
    objetos: {
      facil: [
        "mate", "guitarra", "cepillo de dientes", "paraguas", "pelota",
        "bicicleta", "celular", "libro", "reloj de pulsera", "anteojos",
        "mochila", "valija", "cuchillo", "tenedor", "cuchara",
        "taza", "botella", "llave", "martillo", "escoba",
        "aspiradora", "plancha", "heladera", "microondas", "lavarropas",
        "control remoto", "televisor", "cámara de fotos", "piano", "sombrero",
        "zapato", "raqueta", "patineta", "casco", "espejo",
        "tijera", "lápiz", "jabón", "peine", "inodoro"
      ],
      media: [
        "sacacorchos", "cafetera", "tostadora", "licuadora", "colador",
        "rallador", "balanza", "despertador", "linterna", "brújula",
        "telescopio", "microscopio", "binoculares", "trípode", "impresora",
        "teclado", "joystick", "auriculares", "micrófono", "megáfono",
        "proyector", "calculadora", "máquina de coser", "taladro", "destornillador",
        "llave inglesa", "serrucho", "cinta métrica", "regadera", "manguera",
        "rastrillo", "carretilla", "escalera", "pala", "acordeón",
        "armónica", "violín", "trompeta", "flauta", "bate de béisbol"
      ],
      dificil: [
        "abrelatas", "sifón de soda", "reloj de arena", "caja musical", "máquina de escribir",
        "tocadiscos", "walkman", "disquete", "cassette", "sextante",
        "soplete", "extintor", "detector de humo", "máscara de buceo", "snorkel",
        "aletas de buceo", "estetoscopio", "muletas", "silla de ruedas", "bastón",
        "marioneta", "caleidoscopio", "mortero", "yoyo", "hula hoop",
        "trompo", "barrilete", "ancla", "remo", "salvavidas",
        "arnés", "caja fuerte", "buzón", "parquímetro", "máquina expendedora",
        "máquina tragamonedas", "torno de alfarero", "yunque", "detector de metales", "búmeran"
      ]
    },
    animales: {
      facil: [
        "perro", "gato", "caballo", "vaca", "oveja",
        "chancho", "gallo", "elefante", "león", "mono",
        "jirafa", "oso", "canguro", "conejo", "tortuga",
        "delfín", "ballena", "tiburón", "pingüino", "cocodrilo",
        "serpiente", "rana", "pato", "águila", "loro",
        "mariposa", "abeja", "araña", "caracol", "cangrejo",
        "pulpo", "murciélago", "ratón", "ardilla", "zorro",
        "lobo", "tigre", "hipopótamo", "rinoceronte", "burro"
      ],
      media: [
        "camaleón", "koala", "panda", "perezoso", "armadillo",
        "zorrino", "castor", "nutria", "foca", "morsa",
        "orca", "raya", "medusa", "estrella de mar", "langosta",
        "camarón", "calamar", "cisne", "flamenco", "colibrí",
        "tucán", "búho", "cóndor", "halcón", "cigüeña",
        "mantis religiosa", "saltamontes", "libélula", "luciérnaga", "escorpión",
        "salamandra", "piraña", "pez payaso", "pez espada", "anguila",
        "lémur", "garza", "mosca", "grillo", "erizo"
      ],
      dificil: [
        "ornitorrinco", "caballito de mar", "ajolote", "oso hormiguero", "pangolín",
        "tapir", "okapi", "bisonte", "alce", "yak",
        "llama", "mangosta", "puercoespín", "topo", "hiena",
        "chacal", "lince", "puma", "guepardo", "jaguar",
        "leopardo", "manatí", "narval", "cachalote", "pez luna",
        "kiwi", "pelícano", "frailecillo", "pájaro carpintero", "escarabajo pelotero",
        "ciempiés", "cochinilla", "babosa", "sanguijuela", "lombriz",
        "cigarra", "cangrejo ermitaño", "pez globo", "pez volador", "grulla"
      ]
    },
    acciones: {
      facil: [
        "cepillarse los dientes", "barrer", "aplaudir", "saltar la soga", "correr",
        "nadar", "andar en bicicleta", "jugar al fútbol", "patear un penal", "jugar al básquet",
        "jugar al tenis", "bailar tango", "cantar", "tocar la guitarra", "tocar el piano",
        "hacer un asado", "cebar mate", "abrir un paraguas", "lavarse las manos", "peinarse",
        "afeitarse", "maquillarse", "dormir", "bostezar", "estornudar",
        "toser", "llorar", "reír", "leer un libro", "escribir en un pizarrón",
        "manejar un auto", "remar", "pescar", "saltar un charco", "atarse los zapatos",
        "comer spaghetti", "tomar sopa", "brindar", "soplar velitas", "caminar con muletas"
      ],
      media: [
        "pedir la cuenta", "pagar con tarjeta", "sacar plata del cajero", "esperar el colectivo", "viajar apretado en el subte",
        "estacionar en paralelo", "cambiar una rueda", "cargar nafta", "hacer fila en el banco", "pelear con el cajero automático",
        "encender el fuego", "amasar pizza", "servir vino", "trapear el piso", "aspirar la alfombra",
        "planchar una camisa", "tender la ropa", "regar las plantas", "cortar el pasto", "colgar un cuadro",
        "armar un mueble", "cambiar un foco", "arreglar una canilla", "usar un taladro", "lijar madera",
        "subir una escalera", "hacer flexiones", "hacer abdominales", "nadar mariposa", "patinar",
        "esquiar", "surfear", "atajar un penal", "hacer un gol de chilena", "hacer jueguito con la pelota",
        "encestar", "jugar al ajedrez", "barajar las cartas", "jugar al ping pong", "boxear"
      ],
      dificil: [
        "hacer trampa en el truco", "destapar la pileta", "rendir un examen", "copiarse en un examen", "hacer una presentación",
        "coser un botón", "vestirse apurado", "resbalar con una cáscara de banana", "armar la carpa", "hacer fuego con ramitas",
        "remontar un barrilete", "podar un árbol", "medir con cinta métrica", "dar una clase", "hacer malabares",
        "caminar en puntas de pie", "caminar contra el viento", "hacer equilibrio", "jugar a la rayuela", "envolver un regalo",
        "abrir un frasco duro", "desenredar auriculares", "buscar señal en el celular", "cambiarle las pilas al control remoto", "descongelar comida",
        "armar un rompecabezas", "hacer una mudanza", "llegar tarde a una reunión", "quedarse dormido en clase", "hacerse el distraído",
        "contar un secreto", "esquivar una gotera", "caminar sobre hielo", "cargar bolsas del supermercado", "hacer una reverencia",
        "hacer una voltereta", "hacer burbujas con chicle", "ganarle al pulso", "despertar a alguien", "elegir ropa frente al placard"
      ]
    }
  };

  const categoryMeta = [
    { id: "peliculas", label: "Películas y series", color: "#7A3E2F" },
    { id: "objetos", label: "Objetos", color: "#2E5F76" },
    { id: "animales", label: "Animales", color: "#4F6B2E" },
    { id: "acciones", label: "Acciones", color: "#8A4A6B" }
  ];
  const difficulties = [
    { id: "todas", label: "Todas", mixed: true },
    { id: "facil", label: "Fácil" },
    { id: "media", label: "Media" },
    { id: "dificil", label: "Difícil" }
  ];
  const items = [];

  categoryMeta.forEach((category) => {
    ["facil", "media", "dificil"].forEach((difficulty) => {
      decks[category.id][difficulty].forEach((text) => {
        items.push({ category: category.id, difficulty: difficulty, text: text });
      });
    });
  });

  global.CHARADAS_DATA = {
    categories: categoryMeta.concat([{ id: "mezcla", label: "Mezcla", color: "#1B1917", mixed: true }]),
    difficulties: difficulties,
    items: items
  };
})(typeof window !== "undefined" ? window : globalThis);
