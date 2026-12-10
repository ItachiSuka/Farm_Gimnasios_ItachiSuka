const EQUIPOS = [
  {
    nombre: "Equipo Juego De Tronos",
    etiqueta: "PRINCIPAL",
    descripcion: "Ruta completa Hoenn → Teselia → Kanto → Johto → Sinnoh.",
    pokemon: [
      { nombre: "Heatran", sprite: "heatran", color: "#ee2828", objeto: "Pañuelo / Gafas Elegidas", naturaleza: "Modesta" },
      { nombre: "Typhlosion", sprite: "typhlosion", color: "#f1592b", objeto: "Gafas Elegigas", naturaleza: "Modesta" },
      { nombre: "Weezing", sprite: "weezing", color: "#a75fe2", objeto: "Cinta Elegida", naturaleza: "Firme" },
      { nombre: "Meloetta", sprite: "meloetta", color: "#28e295", objeto: "Gafas Elegidas", naturaleza: "Activa" },
      { nombre: "Blastoise", sprite: "blastoise", color: "#487cec", objeto: "Pañuelo Elegido", naturaleza: "Afable" },
      { nombre: "Vanilluxe", sprite: "vanilluxe", color: "#2bd1e7", objeto: "Pañuelo Elegido", naturaleza: "Modesta" }
    ],
    regiones: [
      {
        nombre: "HOENN",
        rango: "1–5",
        avisoRegion: "Heatran inicia con Pañuelo Elegido equipado.",
        gimnasios: [
          {
            numero: 1,
            ciudad: "Pueblo Lavacalda",
            lider: "Candela",
            tipo: "FUEGO",
            leads: ["blastoise", "vanilluxe"],
            aviso: "",
            variantes: [
              {
                rival: "Houndoom",
                pasos: ["[blastoise:SALPICAR] + [vanilluxe:VOZARRÓN]"]
              },
              {
                rival: "Arcanine (Nv. 84) y Charizard/Typhlosion",
                pasos: [
                  "[blastoise:SALPICAR] + [vanilluxe:DANZA LLUVIA]",
                  "[blastoise:SALPICAR] + [vanilluxe:VOZARRÓN]"
                ],
              },
              {
                rival: "Arcanine (Nv. 85)",
                pasos: [
                  "[blastoise:SALPICAR] + [vanilluxe:DANZA LLUVIA]",
                  "[blastoise:SALPICAR] + [vanilluxe:VOZARRÓN]"
                ],
              }
            ]
          },
          {
            numero: 2,
            ciudad: "Ciudad Malvalona",
            lider: "Erico",
            tipo: "ELÉCTRICO",
            leads: ["heatran", "meloetta"],
            aviso: "Pikachu puede usar Sorpresa pero no importa",
            variantes: [
              {
                rival: "Cualquier inicial",
                pasos: ["[heatran:ESTALLIDO] + [meloetta:VOZARRÓN] "]
              }
            ]
          },
          {
            numero: 3,
            ciudad: "Pueblo Azuliza",
            lider: "Marcial",
            tipo: "LUCHA",
            leads: ["vanilluxe", "blastoise"],
            aviso: "",
            variantes: [
              {
                rival: "Cualquier inicial",
                pasos: ["[vanilluxe:VENTISCA] + [blastoise:SALPICAR]"]
              },
              {
                rival: "Staraptor + Hitmontop",
                pasos: ["DEPENDES DE SER MAS RAPIDO",
                "[vanilluxe:VENTISCA] + [blastoise:SALPICAR]"]
              }
            ]
          },
          {
            numero: 4,
            ciudad: "Ciudad Férrica",
            lider: "Petra",
            tipo: "ROCA",
            leads: ["weezing", "blastoise"],
            aviso: "",
            variantes: [
              {
                rival: "Cualquier inicial",
                pasos: ["[weezing:BUENA BAZA] + [blastoise:SALPICAR]"]
              },
              {
                rival: "Probopass + Cradily",
                pasos: ["[weezing:BUENA BAZA] + [blastoise:SORPRESA]",
                "SI SALE EN OTRO TURNO [weezing:BUENA BAZA] + [blastoise:SALPICAR]"]
              }
            ]
          },
          {
            numero: "4.1",
            ciudad: "Ciudad Petalia (OPCIONAL)",
            lider: "Norman",
            tipo: "NORMAL",
            leads: ["heatran", "typhlosion"],
            aviso: "",
            variantes: [
              {
                rival: "Stantler",
                pasos: ["[heatran:HUMAREDA] + [typhlosion:HUMAREDA]"]
              },
              {
                rival: "Kecleon",
                pasos: ["[heatran:HUMAREDA] + [typhlosion:ESTALLIDO]"]
              },
              {
                rival: "Spinda/Blissey/Chansey (4T)",
                pasos: ["[heatran:ESTALLIDO] + [typhlosion:HUMAREDA]"]
              }
            ]
          },
          {
            numero: "5",
            ciudad: "Ciudad Arbolada",
            lider: "Alana",
            tipo: "Volador",
            leads: ["weezing", "blastoise"],
            aviso: "DESPUES DE ESTE GYM CURAR. VIAJA A TESELIA",
            variantes: [
              {
                rival: "Pelipper",
                pasos: ["[weezing:EXPLOSIÓN] + [blastoise:REFUERZO]","[vanilluxe:VENTISCA] + [meloetta:VOZARRÓN]"]
              },
              {
                rival: "Swellow",
                pasos: ["[weezing:EXPLOSIÓN] + [blastoise:SALPICAR]","[vanilluxe:VENTISCA] + [meloetta:VOZARRÓN]"]
              },
              {
                rival: "Masquerain",
                pasos: ["[weezing:EXPLOSIÓN] + [blastoise:REFUERZO]","[typhlosion:ESTALLIDO] + [meloetta:VOZARRÓN]"]
              },
              {
                rival: "Skarmory",
                pasos: ["[weezing:EXPLOSIÓN] + [blastoise:SALPICAR]","[vanilluxe:RAYO HIELO] A ALTARIA + [meloetta:VOZARRÓN]"], 
              },
            ]
          }
        ]
      },
      {
         nombre: "TESELIA",
        rango: "6–14",
        avisoRegion: "Heatran inicia con Pañuelo Elegido equipado.",
        gimnasios: [
          {
            numero: 6,
            ciudad: "Ciudad Porcelana",
            lider: "Camus",
            tipo: "BICHO",
            leads: ["heatran", "blastoise"],
            aviso: "",
            variantes: [
               {
                rival: "Gliscor",
                pasos: ["[heatran:ESTALLIDO] + [blastoise:BURBUJA] A GLISCOR"]
              },
              {
                rival: "Shuckle/Volcarona",
                pasos: ["[heatran:CALCINACIÓN] + [blastoise:SALPICAR]"]
              },
              {
                rival: "Flygon/Smeargle",
                pasos: ["[heatran:ESTALLIDO] + [blastoise:SALPICAR]"]
              }
            ] 
          },
          {
            numero: 7,
            ciudad: "Ciudad Mayólica",
            lider: "Camila",
            tipo: "ELÉCTRICO",
            leads: ["meloetta", "blastoise"],
            aviso: "",
            variantes: [
              {
                rival: "Emolga",
                pasos: ["[meloetta:VOZARRÓN] + [blastoise:SALPICAR]"]
              },
              {
                rival: "Milotic",
                pasos: ["[meloetta:VOZARRÓN] + CAMBIA A [typhlosion:TYPHLOSION]", "[meloetta:VOZARRÓN] + [typhlosion:ESTALLIDO]"]
              },
              {
                rival: "Stunfisk",
                pasos: ["CAMBIA A [vanilluxe:VANILLUXE] + [blastoise:SALPICAR]", "[vanilluxe:VENTISCA] + [blastoise:SALPICAR]"]
              }
            ] 
          },
          {
            numero: 8,
            ciudad: "Ciudad Fayenza",
            lider: "Yakón",
            tipo: "TIERRA",
            leads: ["vanilluxe", "blastoise"],
            aviso: "Cura o Restaura los PP de Salpicar a Blastoide antes de entrar",
            variantes: [
              {
                rival: "Seismitoad",
                pasos: ["[vanilluxe:VENTISCA] + [blastoise:BURBUJA]"]
              },
              {
                rival: "Sandslash",
                pasos: ["[vanilluxe:DANZA LLUVIA] + [blastoise:SALPICAR]"]
              },
              {
                rival: "Steelix",
                pasos: ["CAMBIA A [weezing:WEEZING] + [blastoise:SALPICAR]", "[weezing:BUENA BAZA] + [blastoise:SALPICAR]"]
              },
              {
                rival: "Torterra",
                pasos: ["[vanilluxe:VENTISCA] + [blastoise:SALPICAR]", "Cambia a [meloetta:MELOETTA] + [blastoise:SALPICAR]"]
              },
              {
                rival: "Excadrill",
                pasos: ["CAMBIA A [weezing:WEEZING] + [blastoise:SALPICAR] ", "SI SALE FLYGON [weezing:BUENA BAZA] + [blastoise:SALPICAR]", "SI NO SALE FLYGON [weezing:DANZA LLUVIA] + [blastoise:SALPICAR]"]
              }
            ]
          },
          {
            numero: 9,
            ciudad: "Ciudad Loza",
            lider: "Gerania",
            tipo: "VOLADOR",
            leads: ["vanilluxe", "blastoise"],
            aviso: "Cura los PS de Blastoise",
            variantes: [
              {
                rival: "Cualquier inicial",
                pasos: ["[vanilluxe:VENTISCA] + [blastoise:SALPICAR]"]
              },
              {
                rival: "Unfezant",
                pasos: ["[vanilluxe:VOZARRÓN] + [blastoise:SALPICAR]", "SI [blastoise:BLASTOISE] MUERE ENTRA [meloetta:MELOETTA] Y USA [meloetta:RAYO]"]
              },
            ]
          },
          {
            numero: "10",
            ciudad: "Ciudad Teja",
            lider: "Junco",
            tipo: "HIELO",
            leads: ["heatran", "typhlosion"],
            aviso: "",
            variantes: [
              {
                rival: "Cualquier Inicial",
                pasos: ["[heatran:ATAQUE ESPECIAL X] + [typhlosion:HUMAREDA]", "[heatran:HUMAREDA] + [typhlosion:HUMAREDA]"]
              },
              {
                rival: "Beartic",
                pasos: ["[heatran:ESTALLIDO] + [typhlosion:HUMAREDA]", "[heatran:ESTALLIDO] + [typhlosion:ATAQUE ESPECIAL X]"]
              }
            ]
          },    
          {
            numero: "11",
            ciudad: "Ciudad Gres",
            lider: "Millo",
            tipo: "PLANTA",
            leads: ["weezing", "typhlosion"],
            aviso: "",
            variantes: [
              {
                rival: "Cualquier Inicial",
                pasos: ["[weezing:BILLIS] + [typhlosion:ESTALLIDO]"]
              }
            ]
          },    
          {
            numero: "12",
            ciudad: "Ciudad Gres",
            lider: "Maíz",
            tipo: "AGUA",
            leads: ["weezing", "typhlosion"],
            aviso: "",
            variantes: [
              {
                rival: "Cualquier Inicial",
                pasos: ["[weezing:BUENA BAZA] + [typhlosion:ESTALLIDO]"]
              },
              {
                rival: "Slowbro",
                pasos: ["[weezing:EXPLOSIÓN] + [typhlosion:CALCINACIÓN]", "[blastoise:REFUERZO] + [meloetta:VOZARRÓN]"]
              },
            ]
          },  
          {
            numero: "13",
            ciudad: "Ciudad Gres",
            lider: "Zeo",
            tipo: "FUEGO",
            leads: ["vanilluxe", "blastoise"],
            aviso: "Al termniar este Gimnasio debes quedar con un PP en Salpicar y 4 PP en Ventisca",
            variantes: [
              {
                rival: "Cualquier Inicial",
                pasos: ["[vanilluxe:DANZA LLUVIA] + [blastoise:SALPICAR]"]
              }
            ]
          },  
          {
            numero: "13.1",
            ciudad: "Ciudad Esmalte (OPCIONAL)",
            lider: "Aloe",
            tipo: "NORMAL",
            leads: ["typhlosion", "weezing"],
            aviso: "Asegúrate de tener a Typhlosion vivo y con full PP",
            variantes: [
              {
                rival: "Dragonite/Braviary",
                pasos: ["[typhlosion:ESTALLIDO] + [weezing:BUENA BAZA]"]
              },
              {
                rival: "Chansey + Blissey",
                pasos: ["[typhlosion:ESTALLIDO] + [weezing:EXPLOSIÓN]", "[vanilluxe:VENTISCA] + [blastoise:SALPICAR]"]
              },
              {
                rival: "Stantler",
                pasos: ["[typhlosion:ESTALLIDO] + [weezing:BUENA BAZA] PRIORIZA A CHANSEY/BLISSEY"]
              },
              {
                rival: "Snorlax",
                pasos: ["[typhlosion:ESTALLIDO] + [weezing:BUENA BAZA] TESTEO (DAR VELO X)"]
              },
            ]
          },  
          {
            numero: "14",
            ciudad: "Ciudad Caolín",
            lider: "Iris",
            tipo: "DRAGÓN",
            leads: ["vanilluxe", "meloetta"],
            aviso: "Si tienes heridos o debilitados no es obligatorio curar aún (usa objetos o cura solo si faltan PP). Viaja a Kanto.",
            variantes: [
              {
                rival: "Serperior/Dragonit/Druddigon",
                pasos: ["[vanilluxe:VENTISCA] + [meloetta:VOZARRÓN]"]
              },
              {
                rival: "Aggron",
                pasos: ["[vanilluxe:VENTISCA] + [meloetta:PSÍQUICO]"]
              },
              {
                rival: "Hydreigon (Typhlosion debilitado)",
                pasos: ["[vanilluxe:VENTISCA] + [meloetta:RAYO] PRIORIZAR A AGGRON/HAXORUS"]
              },
              {
                rival: "Hydreigon (Typhlosion vivo)",
                pasos: ["[vanilluxe:VENTISCA] + [meloetta:MELOETTA] CAMBIA A [typhlosion:TYPHLOSION]", "[vanilluxe:VENTISCA] + [typhlosion:ESTALLIDO]", "SI [typhlosion:TYPHLOSION] MUERE ENTRA [meloetta:MELOETTA] Y USA [meloetta:PSÍQUICO]"]
              }
            ]
          }, 
        ]   
      }
      // Aquí puedes copiar y pegar el bloque de Teselia, Kanto, Johto y Sinnoh...
    ]
  }
];