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
        rango: "1–6",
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
                rival: "Cualquier inicial",
                pasos: [
                  "[blastoise:SALPICAR] + [vanilluxe:DANZA LLUVIA]"
                ],
              },
              {
                rival: "Houndoom",
                pasos: ["[blastoise:SALPICAR] + [vanilluxe:VOZARRÓN]"]
              },
              {
                rival: "Arcanine (Nv. 85)",
                pasos: [
                  "[blastoise:SALPICAR] + [vanilluxe:DANZA LLUVIA]",
                  "[blastoise:SALPICAR] + [vanilluxe:ATAQUE ESPECIAL X]",
                  "[blastoise:SALPICAR] + [vanilluxe:DANZA LLUVIA]"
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
            aviso: "PIKACHU PUEDE USAR SORPRESA PERO NO IMPORTA",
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
            aviso: "LUEGO DE ESTE GIMNASIO USAR ZANAMA PARA RESTAURAR PP EN SALPICAR",
            variantes: [
              {
                rival: "Cualquier inicial",
                pasos: ["[vanilluxe:VENTISCA] + [blastoise:SALPICAR]"]
              },
              {
                rival: "Staraptor + Hitmontop",
                pasos: ["[vanilluxe:VENTISCA] + [blastoise:ATAQUE ESPECIAL X]",
                  "[vanilluxe:VENTISCA] + [blastoise:SALPICAR]"
                ]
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
                rival: "Archeops",
                pasos: ["[weezing:BUENA BAZA] + [blastoise:SALPICAR]",
                  "SI APARECE (PROBOPASS + CRADILY): [weezing:ATAQUE ESPECIAL X] + [blastoise:SALPICAR]"]
              }
            ]
          },
          {
            numero: "5",
            ciudad: "Ciudad Petalia (OPCIONAL)",
            lider: "Norman",
            tipo: "NORMAL",
            leads: ["heatran", "typhlosion"],
            aviso: "",
            variantes: [
              {
                rival: "Spinda/Blissey (4T)",
                pasos: ["[heatran:ESTALLIDO] + [typhlosion:HUMAREDA]"]
              },
              {
                rival: "Stantler",
                pasos: ["[heatran:HUMAREDA] + [typhlosion:HUMAREDA]"]
              },
              {
                rival: "Chansey (4T)",
                pasos: ["[heatran:ESTALLIDO] + [typhlosion:ATAQUE ESPECIAL X]", "[heatran:ESTALLIDO] + [typhlosion:HUMAREDA]"]
              },
              {
                rival: "Kecleon",
                pasos: ["[heatran:ATAQUE ESPECIAL X] + [typhlosion:ESTALLIDO]", "[heatran:HUMAREDA] + [typhlosion:ESTALLIDO]"]
              }
            ]
          },
          {
            numero: "6",
            ciudad: "Ciudad Arbolada",
            lider: "Alana",
            tipo: "Volador",
            leads: ["weezing", "blastoise"],
            aviso: "DESPUES DE ESTE GYM CURAR Y VIAJAR A TESELIA",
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
                pasos: ["[weezing:EXPLOSIÓN] + [blastoise:SALPICAR]","[vanilluxe:RAYO HIELO] A ALTARIA/NOCTOWL + [meloetta:VOZARRÓN]"], 
              },
            ]
          }
        ]
      },
      {
        nombre: "TESELIA",
        rango: "7–16",
        avisoRegion: "",
        gimnasios: [
          {
            numero: 7,
            ciudad: "Ciudad Porcelana",
            lider: "Camus",
            tipo: "BICHO",
            leads: ["heatran", "blastoise"],
            aviso: "",
            variantes: [
               {
                rival: "Gliscor",
                pasos: ["[heatran:ESTALLIDO] + [blastoise:BURBUJA]"]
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
            numero: 8,
            ciudad: "Ciudad Mayólica",
            lider: "Camila",
            tipo: "ELÉCTRICO",
            leads: ["meloetta", "blastoise"],
            aviso: "LUEGO DE ESTE GIMNASIO CURAR LOS PP EN SALPICAR",
            variantes: [
              {
                rival: "Galvantula/X2 Intimidacion",
                pasos: ["[meloetta:VOZARRÓN] + [blastoise:SALPICAR]"]
              },
              {
                rival: "Emolga",
                pasos: ["[meloetta:VOZARRÓN] + [blastoise:SALPICAR]", "[meloetta:ATAQUE ESPECIAL X] + [blastoise:SALPICAR]"]
              },
              {
                rival: "Stunfisk",
                pasos: ["CAMBIA A [vanilluxe:VANILLUXE] + [blastoise:SALPICAR]", "[vanilluxe:VOZARRÓN] + [blastoise:SALPICAR]"]
              },
              {
                rival: "Milotic",
                pasos: ["[meloetta:VOZARRÓN] + [blastoise:ATAQUE ESPECIAL X]", "[meloetta:VOZARRÓN] + CAMBIA A [typhlosion:TYPHLOSION]", "[meloetta:VOZARRÓN] + [typhlosion:ESTALLIDO]"]
              },
            ] 
          },
          {
            numero: 9,
            ciudad: "Ciudad Fayenza",
            lider: "Yakón",
            tipo: "TIERRA",
            leads: ["vanilluxe", "blastoise"],
            aviso: "",
            variantes: [
              {
                rival: "Sandslash",
                pasos: ["[vanilluxe:DANZA LLUVIA] + [blastoise:SALPICAR]"]
              },
              {
                rival: "Seismitoad",
                pasos: ["[vanilluxe:VENTISCA] + [blastoise:ATAQUE ESPECIAL X]", "[vanilluxe:VENTISCA] + [blastoise:BURBUJA]"]
              },
              {
                rival: "Steelix",
                pasos: ["CAMBIA A [weezing:WEEZING] + [blastoise:SALPICAR]", "[weezing:BUENA BAZA] + [blastoise:SALPICAR]"]
              },
              {
                rival: "Torterra",
                pasos: ["[vanilluxe:VENTISCA] + [blastoise:SALPICAR]", "Cambia a [meloetta:MELOETTA] + [blastoise:SALPICAR]", "[meloetta:VOZARRÓN] + [blastoise:SALPICAR]"]
              },
              {
                rival: "Excadrill",
                pasos: ["CAMBIA A [weezing:WEEZING] + [blastoise:SALPICAR] ", "SI SALE FLYGON [weezing:ATAQUE ESPECIAL X] + [blastoise:SALPICAR]", "SI NO SALE FLYGON [weezing:DANZA LLUVIA] + [blastoise:SALPICAR]"]
              }
            ]
          },
          {
            numero: 10,
            ciudad: "Ciudad Loza",
            lider: "Gerania",
            tipo: "VOLADOR",
            leads: ["vanilluxe", "blastoise"],
            aviso: "CURA A BLASTOISE SI RECIBIÓ DAÑO EN EL ANTERIOR GIMNASIO",
            variantes: [
              {
                rival: "Cualquier inicial",
                pasos: ["[vanilluxe:VENTISCA] + [blastoise:SALPICAR]"]
              },
              {
                rival: "Unfezant",
                pasos: ["[vanilluxe:VOZARRÓN] + [blastoise:SALPICAR] (MIRA TU SITUACION)", "VS PELIPPER/SWANNA [vanilluxe:VOZARRÓN] + [blastoise:SALPICAR]", "VS OTRO POKE [vanilluxe:ATAQUE ESPECIAL X] + [blastoise:SALPICAR]"]
              },
            ]
          },
          {
            numero: 11,
            ciudad: "Ciudad Teja",
            lider: "Junco",
            tipo: "HIELO",
            leads: ["heatran", "typhlosion"],
            aviso: "PRESTA ATENCIÓN A LOS PP DE HEATRAN",
            variantes: [
              {
                rival: "Cualquier Inicial",
                pasos: ["[heatran:ATAQUE ESPECIAL X] + [typhlosion:HUMAREDA]", "[heatran:HUMAREDA] + [typhlosion:HUMAREDA]"]
              },
              {
                rival: "Beartic",
                pasos: ["[heatran:ESTALLIDO] + [typhlosion:HUMAREDA]", "[heatran:ESTALLIDO] + [typhlosion:ATAQUE ESPECIAL X]", "[heatran:ESTALLIDO] + [typhlosion:HUMAREDA]"]
              }
            ]
          },    
          {
            numero: 12,
            ciudad: "Ciudad Gres",
            lider: "Millo",
            tipo: "PLANTA",
            leads: ["weezing", "typhlosion"],
            aviso: "",
            variantes: [
              {
                rival: "Cualquier Inicial",
                pasos: ["[weezing:ÁCIDO] + [typhlosion:ESTALLIDO]"]
              }
            ]
          },    
          {
            numero: 13,
            ciudad: "Ciudad Gres",
            lider: "Maíz",
            tipo: "AGUA",
            leads: ["weezing", "typhlosion"],
            aviso: "",
            variantes: [
              {
                rival: "Cualquier Inicial",
                pasos: ["[weezing:ATAQUE ESPECIAL X] + [typhlosion:ESTALLIDO]", "[weezing:BUENA BAZA] + [typhlosion:ESTALLIDO]"]
              },
              {
                rival: "Slowbro",
                pasos: ["[weezing:EXPLOSIÓN] + [typhlosion:CALCINACIÓN]", "[blastoise:REFUERZO] + [meloetta:VOZARRÓN]"]
              },
            ]
          },  
          {
            numero: 14,
            ciudad: "Ciudad Gres",
            lider: "Zeo",
            tipo: "FUEGO",
            leads: ["vanilluxe", "blastoise"],
            aviso: "AL TERMINAR ESTE GIMNASIO DEBES TENER UN PP EN SALPICAR Y 4 EN VENTICA",
            variantes: [
              {
                rival: "Cualquier Inicial",
                pasos: ["[vanilluxe:DANZA LLUVIA] + [blastoise:SALPICAR]"]
              }
            ]
          },  
          {
            numero: 15,
            ciudad: "Ciudad Esmalte (OPCIONAL)",
            lider: "Aloe",
            tipo: "NORMAL",
            leads: ["typhlosion", "weezing"],
            aviso: "ASEGÚRATE DE TENER A TYPHLOSION VIVO Y CON FULL PP",
            variantes: [
              {
                rival: "Chansey + Blissey",
                pasos: ["[typhlosion:ESTALLIDO] + [weezing:EXPLOSIÓN]", "[vanilluxe:VENTISCA] + [blastoise:SALPICAR]"]
              },
              {
                rival: "Stantler/Dragonite/Braviary",
                pasos: ["[typhlosion:ESTALLIDO] + [weezing:BUENA BAZA] PRIORIZA A CHANSEY/BLISSEY"]
              },
              {
                rival: "Snorlax",
                pasos: ["[typhlosion:ESTALLIDO] + [weezing:ATAQUE ESPECIAL X]", "[typhlosion:ESTALLIDO] + [weezing:BUENA BAZA]"]
              },
            ]
          },  
          {
            numero: 16,
            ciudad: "Ciudad Caolín",
            lider: "Iris",
            tipo: "DRAGÓN",
            leads: ["vanilluxe", "meloetta"],
            aviso: "SI TIENES HERIDO O BEDILITADOS NO ES NECESARIO CURAR (USAR ZANAMAS SOLO SI FALTAN PP). LUEGO VIAJA A KANTO",
            variantes: [
              {
                rival: "Serperior/Dragonite",
                pasos: ["[vanilluxe:VENTISCA] + [meloetta:VOZARRÓN]"]
              },
              {
                rival: "Aggron",
                pasos: ["[vanilluxe:VENTISCA] + [meloetta:PSÍQUICO]"]
              },
              {
                rival: "Druddigon",
                pasos: ["[vanilluxe:ATAQUE ESPECIAL X] + [meloetta:VOZARRÓN]",
                  "[vanilluxe:VENTISCA] + [meloetta:VOZARRÓN]"
                ]
              },
              {
                rival: "Hydreigon (Typhlosion debilitado)",
                pasos: ["[vanilluxe:VENTISCA] + [meloetta:RAYO] PRIORIZAR A AGGRON/LAPRAS/HAXORUS"]
              },
              {
                rival: "Hydreigon (Typhlosion vivo)",
                pasos: ["[vanilluxe:VENTISCA] + CAMBIA A [typhlosion:TYPHLOSION]", "[vanilluxe:VENTISCA] + [typhlosion:ESTALLIDO]", "SI [typhlosion:TYPHLOSION] MUERE ENTRA [meloetta:MELOETTA] Y USA [meloetta:PSÍQUICO]"]
              }
            ]
          }, 
        ]   
      },
      {
        nombre: "KANTO",
        rango: "17–23",
        avisoRegion: "Equipar Gafas Elegidas a Hetran antes del Gimnasio de Ciudad Azulona",
        gimnasios: [
          {
            numero: 17,
            ciudad: "Ciudad Carmín",
            lider: "Surge",
            tipo: "ELÉCTRICO",
            leads: ["meloetta", "heatran"],
            aviso: "CURAR DESPUES DE ESTE GIMNASIO",
            variantes: [
              {
                rival: "Cualquier inicial",
                pasos: ["[meloetta:VOZARRÓN] + [heatran:ESTALLIDO]"]
              },
              {
                rival: "Pelipper/Politoed",
                pasos: ["[meloetta:VOZARRÓN] + [heatran:ATAQUE ESPECIAL X]", "[meloetta:VOZARRÓN] + [heatran:CUALQUIER MOVIMIENTO]"]
              }
            ]
          },
          {
            numero: 18,
            ciudad: "Ciudad Azafrán (OPCIONAL)",
            lider: "Sabrina",
            tipo: "PSÍQUICO",
            leads: ["weezing", "typhlosion"],
            aviso: "",
            variantes: [
              {
                rival: "Slowking/Lapras (4T)",
                pasos: ["[weezing:BUENA BAZA] + [typhlosion:ESTALLIDO]"]
              },
              {
                rival: "Metagross",
                pasos: ["CAMBIA A [blastoise:BLASTOISE] + [typhlosion:ESTALLIDO]", "[blastoise:SALPICAR] + [typhlosion:ESTALLIDO]"]
              },
              {
                rival: "Scizor",
                pasos: ["CAMBIA A [meloetta:MELOETTA] + [typhlosion:ESTALLIDO]", "[meloetta:VOZARRÓN] + [typhlosion:ESTALLIDO]"]
              },
              {
                rival: "Snorlax",
                pasos: ["[weezing:ATAQUE ESPECIAL X] + [typhlosion:ESTALLIDO]", 
                  "[weezing:VELOCIDAD X] + [typhlosion:ESTALLIDO]"] 
              },
            ]
          },
          {
            numero: 19,
            ciudad: "Ciudad Azulona",
            lider: "Erika",
            tipo: "PLANTA",
            leads: ["heatran", "Typhlosion"],
            aviso: "EQUIPAR GAFAS ELEGIDAS A HEATRAN ANTES DE INICIAR EL GIMNASIO",
            variantes: [
              {
                rival: "Cualquier inicial",
                pasos: ["[heatran:ESTALLIDO] + CAMBIA A [weezing:WEEZING]", "[heatran:ESTALLIDO] + [weezing:BUENA BAZA]"]
              },
              {
                rival: "Dragonite",
                pasos: ["[heatran:ESTALLIDO] + [typhlosion:HUMAREDA]", "[heatran:ESTALLIDO] + CAMBIA A [weezing:WEEZING]", "[heatran:ESTALLIDO] + [weezing:BUENA BAZA]"]
              }
            ]
          },
          {
            numero: 20,
            ciudad: "Ciudad Fucsia",
            lider: "Koga",
            tipo: "VENENO",
            leads: ["meloetta", "heatran"],
            aviso: "",
            variantes: [
              {
                rival: "Ariados/Beedrill",
                pasos: ["[meloetta:IDA Y VUELTA] + [heatran:ESTALLIDO]", "[weezing:BUENA BAZA] + [heatran:ESTALLIDO]"]
              },
              {
                rival: "Tentacruel",
                pasos: ["[meloetta:VOZARRÓN] + [heatran:ATAQUE ESPECIAL X]", "[meloetta:VOZARRÓN] + [heatran:ESTALLIDO]"]
              },
              {
                rival: "Nidoqueen",
                pasos: ["[meloetta:VELOCIDAD X] + [heatran:ESTALLIDO] (MIRA TU CASO)", "CASO 1 (ZOROARK): [meloetta:VOZARRÓN] + [heatran:ESTALLIDO]", "CASO 2 (GENGAR + ELECTRODE): [meloetta:IDA Y VUELTA] + [heatran:ESTALLIDO], LUEGO [vanilluxe:VENTISCA] + [heatran:ESTALLIDO]", "CASO 3 (GENGAR + VOLADOR): [meloetta:IDA Y VUELTA] + [heatran:ESTALLIDO], LUEGO [typhlosion:HUMAREDA] + [heatran:ESTALLIDO]", "CASO 4 (NO APARECE GENGAR): [meloetta:RAYO] + [heatran:ESTALLIDO]"]
              },
            ]
          },
          {
            numero: 21,
            ciudad: "Isla Canela",
            lider: "Blaine",
            tipo: "FUEGO",
            leads: ["weezing", "blastoise"],
            aviso: "Si te quedan menos de 26 minutos, puedes saltarte este gimnasio.",
            variantes: [
              {
                rival: "Moltres",
                pasos: ["[weezing:ATAQUE ESPECIAL X] + [blastoise:SALPICAR]", "[weezing:BUENA BAZA] + [blastoise:SALPICAR]"]
              },  
              {
                rival: "Flareon",
                pasos: ["[weezing:DANZA LLUVIA] + [blastoise:SALPICAR]"]
              },
              {
                rival: "Charizard/Typhlosion/Arcanine",
                pasos: ["CAMBIA A [vanilluxe:VANILLUXE] + [blastoise:SALPICAR]", "[vanilluxe:VENTISCA] + [blastoise:SALPICAR]"]
              }
            ]
          },
          {
            numero: 22,
            ciudad: "Ciudad Plateada",
            lider: "Brock",
            tipo: "ROCA",
            leads: ["weezing", "blastoise"],
            aviso: "CURAR DESPUES SOLO SI WEEZING MUERE EN ESTE GIMNASIO",
            variantes: [
              {
                rival: "Toxicroak",
                pasos: ["[weezing:BUENA BAZA] + [blastoise:SALPICAR]"]
              },
              {
                rival: "Swampert",
                pasos: ["[weezing:BUENA BAZA] PRIORIZA A STEELIX/CROBAT + [blastoise:SALPICAR]"]
              },
              {
                rival: "Ludicolo",
                pasos: ["[weezing:BUENA BAZA] PRIORIZA A KABUTOPS/RELICANTH + [blastoise:SALPICAR]"]
              },
              {
                rival: "Tyranitar + Golem",
                pasos: ["[weezing:ATAQUE ESPECIAL X] + [blastoise:SALPICAR]", "[weezing:BUENA BAZA] + [blastoise:SALPICAR]"]
              },  
              {
                rival: "Slowbro",
                pasos: ["[weezing:EXPLOSIÓN] + [blastoise:SALPICAR]", "[vanilluxe:VENTISCA] + [meloetta:VOZARRÓN]"]
              }  
            ]
          },
          {
            numero: 23,
            ciudad: "Ciudad Celeste",
            lider: "Misty",
            tipo: "AGUA",
            leads: ["weezing", "meloetta"],
            aviso: "DESPUES DE ESTE GYM CURAR Y VIAJAR A JHOTO",
            variantes: [
              {
                rival: "Cualquier inicial",
                pasos: ["[weezing:ATAQUE ESPECIAL X] + [meloetta:VOZARRÓN]", "[weezing:ÁCIDO] + [meloetta:VOZARRÓN]"]
              },
              {
                rival: "Carracosta",
                pasos: ["[weezing:EXPLOSIÓN] + [meloetta:RAYO] A CARRACOSTA", "[typhlosion:HUMAREDA] + [heatran:ESTALLIDO]"]
              }
            ]
          }
        ]
      },
      {
        nombre: "JOHTO",
        rango: "24–29",
        avisoRegion: "",
        gimnasios: [
          {
            numero: 24,
            ciudad: "Ciudad Olivo",
            lider: "Yasmina",
            tipo: "ACERO",
            leads: ["weezing", "typhlosion"],
            aviso: "",
            variantes: [
               {
                rival: "Cualquier inicial",
                pasos: ["[weezing:BUENA BAZA] + [typhlosion:ESTALLIDO]"]
              },
              {
                rival: "Metagross",
                pasos: ["[weezing:ATAQUE ESPECIAL X] + [typhlosion:ESTALLIDO]", "[weezing:BUENA BAZA] + [typhlosion:ESTALLIDO]"]
              },
              {
                rival: "Klinklang",
                pasos: ["[weezing:BUENA BAZA] + [typhlosion:ESTALLIDO]", "SI APARECE (BLASTOISE + TOGEKISS): [weezing:ATAQUE ESPECIAL X] + [typhlosion:ESTALLIDO]"]
              }
            ] 
          },
          {
            numero: 25,
            ciudad: "Ciudad Trigal",
            lider: "Blanca",
            tipo: "NORMAL",
            leads: ["meloetta", "typhlosion"],
            aviso: "DESPUES DE ESTE GIMNASIO CURAR LOS PP DE TYPHLOSION (ESTALLIDO)",
            variantes: [
               {
                rival: "Dodrio",
                pasos: ["[meloetta:VOZARRÓN] + [typhlosion:ESTALLIDO]"]
              },
              {
                rival: "Tauros",
                pasos: ["[meloetta:VOZARRÓN] + [typhlosion:CALCINACIÓN]"]
              },
              {
                rival: "Ambipom",
                pasos: ["[meloetta:IDA Y VUELTA] A AMBIPOM + [typhlosion:HUMAREDA]", "[heatran:HUMAREDA] + [typhlosion:HUMAREDA]"]
              },
              {
                rival: "Cinccino",
                pasos: ["[meloetta:IDA Y VUELTA] A EXCADRILL + [typhlosion:ESTALLIDO]", "[weezing:BUENA BAZA] PRIORIZA A BIBAREL/BLISSEY + [typhlosion:ESTALLIDO]"]
              },
              {
                rival: "Ursaring",
                pasos: ["CAMBIA A [weezing:WEEZING] + [typhlosion:ESTALLIDO]", "[weezing:BUENA BAZA] + [typhlosion:ESTALLIDO]"]
              },
            ] 
          },
          {
            numero: 26,
            ciudad: "Ciudad Azalea",
            lider: "Antón",
            tipo: "BICHO",
            leads: ["meloetta", "heatran"],
            aviso: "Luego de terminar el gimnasio cambiar de canal o cerrar sesión",
            variantes: [
              {
                rival: "Ledian/Scyther",
                pasos: ["CAMBIA A [typhlosion:TYPHLOSION] + [heatran:HUMAREDA]", "[typhlosion:HUMAREDA] + [heatran:HUMAREDA]"]
              },
              {
                rival: "Scizor + Forretress // Butterfree",
                pasos: ["[meloetta:IDA Y VUELTA] + [heatran:HUMAREDA]", "[typhlosion:HUMAREDA] + [heatran:HUMAREDA]"]
              },
              {
                rival: "Beedrill",
                pasos: ["[meloetta:IDA Y VUELTA] + [heatran:ESTALLIDO]", "[weezing:ATAQUE ESPECIAL X] + [heatran:ESTALLIDO]"]
              },
            ]
          },
          {
            numero: 27,
            ciudad: "Ciudad Orquidea",
            lider: "Aníbal",
            tipo: "LUCHA",
            leads: ["meloetta", "heatran"],
            aviso: "",
            variantes: [
              {
                rival: "Hitmonchan/Machamp",
                pasos: ["[meloetta:ATAQUE ESPECIAL X] + [heatran:ESTALLIDO]", "[meloetta:VOZARRÓN] + [heatran:ESTALLIDO]"]
              },
              {
                rival: "Breloom",
                pasos: ["[meloetta:PSÍQUICO] A CONKELDURR/POLIWRATH + [heatran:ESTALLIDO]"]
              },
              {
                rival: "Granbul",
                pasos: ["[meloetta:VOZARRÓN] + [heatran:ATAQUE ESPECIAL X]", "[meloetta:VOZARRÓN] + [heatran:CALCINACIÓN]"]
              },
              {
                rival: "Poliwrath",
                pasos: ["[meloetta:PSÍQUICO] A POLIWRATH + [heatran:ESTALLIDO]", "[meloetta:ATAQUE ESPECIAL X] + [heatran:ESTALLIDO]"]
              }
            ]
          },
          {
            numero: 28,
            ciudad: "Ciudad Malva",
            lider: "Pegaso",
            tipo: "VOLADOR",
            leads: ["vanilluxe", "blastoise"],
            aviso: "",
            variantes: [
              {
                rival: "Cualquier inicial",
                pasos: ["[vanilluxe:VENTISCA] + [blastoise:SALPICAR]"]
              },
              {
                rival: "Peliper",
                pasos: ["[vanilluxe:RAYO HIELO] A PELIPER + [blastoise:SALPICAR]", "[meloetta:MELOETTA] + [blastoise:SALPICAR]"]
              },
              {
                rival: "Pidgeot",
                pasos: ["[vanilluxe:VENTISCA] + [blastoise:VELOCIDAD X]", "[vanilluxe:VENTISCA] + [blastoise:SALPICAR]"]
              },
            ]
          },
          {
            numero: 29,
            ciudad: "Ciudad Endrino",
            lider: "Débora",
            tipo: "DRAGÓN",
            leads: ["weezing", "blastoise"],
            aviso: "DESPUES DE ESTE GYM CURAR Y VIAJAR A SINNOH",
            variantes: [
              {
                rival: "Cualquier inicial",
                pasos: ["[weezing:EXPLOSIÓN] + [blastoise:REFUERZO]", "[vanilluxe:VENTISCA] + [meloetta:VOZARRÓN]"]
              },
              {
                rival: "Blastoise",
                pasos: ["[weezing:EXPLOSIÓN] + [blastoise:SORPRESA] A BLASTOISE", "[vanilluxe:VENTISCA] + [meloetta:VOZARRÓN]"]
              }
            ]
          },
        ]
      },
      {
        nombre: "SINNOH",
        rango: "30–36",
        avisoRegion: "",
        gimnasios: [
          {
            numero: 30,
            ciudad: "Ciudad Pirita",
            lider: "Roco",
            tipo: "ROCA",
            leads: ["weezing", "blastoise"],
            aviso: "",
            variantes: [
               {
                rival: "Cualquier inicial",
                pasos: ["[weezing:BUENA BAZA] + [blastoise:SALPICAR]"]
              },
              {
                rival: "Tyranitar + Excadrill",
                pasos: ["[weezing:ATAQUE ESPECIAL X] + [blastoise:SALPICAR]", "[weezing:BUENA BAZA] + [blastoise:SALPICAR]"]
              },
              {
                rival: "Probopass",
                pasos: ["CAMBIA A [vanilluxe:VANILLUXE] + [blastoise:SALPICAR]", "[vanilluxe:VENTISCA] + [blastoise:SALPICAR]"]
              }
            ] 
          },
          {
            numero: 31,
            ciudad: "Ciudad Rocavelo",
            lider: "Brega",
            tipo: "LUCHA",
            leads: ["blastoise", "typhlosion"],
            aviso: "Luego de terminar el gimnasio cambiar de canal o cerrar sesión",
            variantes: [
               {
                rival: "Cualquier inicial",
                pasos: ["[blastoise:REFUERZO] + [typhlosion:ESTALLIDO]"]
              },
              {
                rival: "Mienshao",
                pasos: ["[blastoise:BURBUJA] + [typhlosion:ESTALLIDO]"]
              },
              {
                rival: "Breloom",
                pasos: ["[blastoise:ATAQUE ESPECIAL X] + [typhlosion:ESTALLIDO]", "[blastoise:REFUERZO] + [typhlosion:ESTALLIDO]"]
              }
            ] 
          },
          {
            numero: 32,
            ciudad: "Ciudad Marina",
            lider: "Lectro",
            tipo: "ELÉCTRICO",
            leads: ["meloetta", "blastoise"],
            aviso: "",
            variantes: [
              {
                rival: "Cualquier inicial",
                pasos: ["[meloetta:VOZARRÓN] + [blastoise:SALPICAR]"]
              },
              {
                rival: "Lanturn",
                pasos: ["[meloetta:VOZARRÓN] + [blastoise:ATAQUE ESPECIAL X]", "[meloetta:VOZARRÓN] + [blastoise:SALPICAR]"]
              }
            ]
          },
          {
            numero: 33,
            ciudad: "Ciudad Vetusta",
            lider: "Gardenia",
            tipo: "PLANTA",
            leads: ["meloetta", "heatran"],
            aviso: "",
            variantes: [
              {
                rival: "Leavanny/Whimsicott/Rotom",
                pasos: ["[meloetta:IDA Y VUELTA] + [heatran:HUMAREDA]", "[typhlosion:HUMAREDA] + [heatran:HUMAREDA]"]
              },
              {
                rival: "Rose",
                pasos: ["[meloetta:VOZARRÓN] + [heatran:ESTALLIDO]"]
              },
              {
                rival: "Ninetales",
                pasos: ["[meloetta:VOZARRÓN] + [heatran:CALCINACIÓN]", "CAMBIA A [weezing:WEEZING] + [heatran:CALCINACIÓN]", "[weezing:BUENA BAZA] + [heatran:CALCINACIÓN]"]
              }
            ]
          },
          {
            numero: 34,
            ciudad: "Ciudad Corazón (OPCIONAL)",
            lider: "Fantina",
            tipo: "FANTASMA",
            leads: ["typhlosion", "heatran"],
            aviso: "CURAR DESPUES DE ESTE GIMNASIO",
            variantes: [
              {
                rival: "Misdreavus",
                pasos: ["[typhlosion:HUMAREDA] + [heatran:HUMAREDA]"]
              },
              {
                rival: "Marowak/Haunter",
                pasos: ["[typhlosion:HUMAREDA] + [heatran:ESTALLIDO]"]
              },
              {
                rival: "Mismagius",
                pasos: ["[typhlosion:HUMAREDA] + [heatran:ESTALLIDO]", "CAMBIA A [weezing:WEEZING] + [heatran:ESTALLIDO]", "[weezing:BUENA BAZA] + [heatran:ESTALLIDO]"]
              },
              {
                rival: "Gengar",
                pasos: ["[heatran:HUMAREDA] + [typhlosion:HUMAREDA] (MIRAR CUERPO MALDITO)", "(SE ACTIVA CUERPO MALDITO): CAMBIA A [blastoise:BLASTOISE] + [typhlosion:COMBATE], LUEGO ENTRA [blastoise:SALPICAR] + [heatran:ESTALLIDO]",  "(NO SE ACTIVA CUERPO MALDITO): CAMBIA A [weezing:WEEZING] + [typhlosion:HUMAREDA], LUEGO USAR [weezing:BUENA BAZA] + [typhlosion:HUMAREDA]"]
              },
            ]
          },
          {
            numero: 35,
            ciudad: "Ciudad Pradera",
            lider: "Mananti",
            tipo: "AGUA",
            leads: ["weezing", "typhlosion"],
            aviso: "LUEGO DE ESTE GIMNASIO, PONER EL PAÑUELO ELEGIDO A HEATRAN PARA LA PROXIMA SESIÓN DE FARMEO",
            variantes: [
              {
                rival: "Cualquier inicial",
                pasos: ["[weezing:EXPLOCIÓN] + [typhlosion:DIA SOLEADO]", "[heatran:CALCINACIÓN] + [meloetta:VOZARRÓN]"]
              },
              {
                rival: "Ludicolo",
                pasos: ["[weezing:EXPLOCIÓN] + [typhlosion:DIA SOLEADO]", "[heatran:ESTALLIDO] + [meloetta:VOZARRÓN]"]
              },
              {
                rival: "Sharpedo + Gyarados",
                pasos: ["[weezing:EXPLOSIÓN] + [typhlosion:CALCINACIÓN]", "[heatran:ESTALLIDO] + [meloetta:VOZARRÓN]"]
              },
              {
                rival: "Sharpedo + Mantine",
                pasos: ["[weezing:EXPLOSIÓN] + [typhlosion:CALCINACIÓN]", "[heatran:ATAQUE ESPECIAL X] + [meloetta:VOZARRÓN]", "[heatran:ESTALLIDO] + [meloetta:VOZARRÓN]"]
              },
            ]
          },
        ]
      }
    ]
  }
];