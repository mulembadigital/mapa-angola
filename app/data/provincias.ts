// GERADO por scripts/gerar-dados.py — não editar à mão.
// Fontes: API AngolaGeoDivisao v0.1.0 (Lei n.º 14/24, CC BY 4.0)
// e Censo 2024 do INE (RGPH).
// Verificado em (API): 2026-11-16

export interface Municipio {
  nome: string
  leiArtigo?: number
  populacao?: number
  homens?: number
  mulheres?: number
}

export interface Provincia {
  /** slug estável da API (ex.: "icolo-e-bengo") */
  slug: string
  nome: string
  sede: string
  origem: string | null
  leiArtigo: number | null
  ordemLei: number
  censo: { total: number | null, homens: number | null, mulheres: number | null }
  municipios: Municipio[]
}

export const CENSO_NACIONAL = {"total": 36604681, "homens": 17931985, "mulheres": 18672696, "urbana": 23991388, "rural": 12613293} as const

/** Endpoint ao vivo da divisão administrativa (API estática, CORS aberto). */
export const DIVISAO_API_URL =
  'https://julogic404.github.io/AngolaGeoDivisao/api/v1/angola.json'

/** Endpoint por província na mesma API (documento JSON completo da província). */
export const divisaoProvinciaUrl = (prov: Provincia) =>
  `https://julogic404.github.io/AngolaGeoDivisao/api/v1/provincias/${prov.slug}.json`

export const provincias: Provincia[] = [
  {
    "slug": "cabinda",
    "nome": "Cabinda",
    "sede": "Cabinda",
    "origem": null,
    "leiArtigo": 5,
    "ordemLei": 1,
    "censo": {
      "total": 903370,
      "homens": 448053,
      "mulheres": 455317
    },
    "municipios": [
      {
        "nome": "Belize",
        "leiArtigo": 10,
        "populacao": 19445,
        "homens": 9724,
        "mulheres": 9721
      },
      {
        "nome": "Buco Zau",
        "leiArtigo": 9,
        "populacao": 32210,
        "homens": 16195,
        "mulheres": 16016
      },
      {
        "nome": "Cabinda",
        "leiArtigo": 6,
        "populacao": 585240,
        "homens": 289584,
        "mulheres": 295656
      },
      {
        "nome": "Cacongo",
        "leiArtigo": 7,
        "populacao": 41716,
        "homens": 20283,
        "mulheres": 21433
      },
      {
        "nome": "Liambo",
        "leiArtigo": 18,
        "populacao": 97547,
        "homens": 48569,
        "mulheres": 48977
      },
      {
        "nome": "Massabi",
        "leiArtigo": 13,
        "populacao": 11976,
        "homens": 6331,
        "mulheres": 5645
      },
      {
        "nome": "Miconje",
        "leiArtigo": 12,
        "populacao": 9173,
        "homens": 4734,
        "mulheres": 4439
      },
      {
        "nome": "Necuto",
        "leiArtigo": 14,
        "populacao": 17495,
        "homens": 8687,
        "mulheres": 8809
      },
      {
        "nome": "Ngoio",
        "leiArtigo": 19,
        "populacao": 61630,
        "homens": 30643,
        "mulheres": 30988
      },
      {
        "nome": "Tando Zinze",
        "leiArtigo": 16,
        "populacao": 26937,
        "homens": 13303,
        "mulheres": 13634
      }
    ]
  },
  {
    "slug": "zaire",
    "nome": "Zaire",
    "sede": "Mbanza Kongo",
    "origem": null,
    "leiArtigo": 20,
    "ordemLei": 2,
    "censo": {
      "total": 682658,
      "homens": 336999,
      "mulheres": 345659
    },
    "municipios": [
      {
        "nome": "Cuimba",
        "leiArtigo": 29,
        "populacao": 67778,
        "homens": 33339,
        "mulheres": 34439
      },
      {
        "nome": "Lufico",
        "leiArtigo": 33,
        "populacao": 16498,
        "homens": 8263,
        "mulheres": 8235
      },
      {
        "nome": "Luvo",
        "leiArtigo": 32,
        "populacao": 13804,
        "homens": 6925,
        "mulheres": 6880
      },
      {
        "nome": "Mbanza Kongo",
        "leiArtigo": 23,
        "populacao": 221141,
        "homens": 108885,
        "mulheres": 112257
      },
      {
        "nome": "Nóqui",
        "leiArtigo": 31,
        "populacao": 16949,
        "homens": 8484,
        "mulheres": 8465
      },
      {
        "nome": "Nzeto",
        "leiArtigo": 25,
        "populacao": 52135,
        "homens": 25932,
        "mulheres": 26203
      },
      {
        "nome": "Quêlo",
        "leiArtigo": 35,
        "populacao": 10503,
        "homens": 5154,
        "mulheres": 5349
      },
      {
        "nome": "Quindeje",
        "leiArtigo": 37,
        "populacao": 14986,
        "homens": 8036,
        "mulheres": 6950
      },
      {
        "nome": "Serra de Canda",
        "leiArtigo": 36,
        "populacao": 7796,
        "homens": 4210,
        "mulheres": 3586
      },
      {
        "nome": "Soyo",
        "leiArtigo": 21,
        "populacao": 221555,
        "homens": 108397,
        "mulheres": 113158
      },
      {
        "nome": "Tomboco",
        "leiArtigo": 27,
        "populacao": 39513,
        "homens": 19375,
        "mulheres": 20137
      }
    ]
  },
  {
    "slug": "uige",
    "nome": "Uíge",
    "sede": "Uíge",
    "origem": null,
    "leiArtigo": 39,
    "ordemLei": 3,
    "censo": {
      "total": 2017921,
      "homens": 1001154,
      "mulheres": 1016767
    },
    "municipios": [
      {
        "nome": "Alto Zaza",
        "leiArtigo": 78,
        "populacao": 27782,
        "homens": 14388,
        "mulheres": 13395
      },
      {
        "nome": "Ambuíla",
        "leiArtigo": 43,
        "populacao": 21499,
        "homens": 11053,
        "mulheres": 10447
      },
      {
        "nome": "Bembe",
        "leiArtigo": 53,
        "populacao": 27283,
        "homens": 13707,
        "mulheres": 13576
      },
      {
        "nome": "Bungo",
        "leiArtigo": 42,
        "populacao": 60462,
        "homens": 29907,
        "mulheres": 30555
      },
      {
        "nome": "Cangola",
        "leiArtigo": 61,
        "populacao": 84647,
        "homens": 41005,
        "mulheres": 43642
      },
      {
        "nome": "Damba",
        "leiArtigo": 49,
        "populacao": 59745,
        "homens": 31038,
        "mulheres": 28707
      },
      {
        "nome": "Dange Quitexe",
        "leiArtigo": 40,
        "populacao": 40044,
        "homens": 20066,
        "mulheres": 19978
      },
      {
        "nome": "Lucunga",
        "leiArtigo": 72,
        "populacao": 14832,
        "homens": 7839,
        "mulheres": 6994
      },
      {
        "nome": "Maquela do Zombo",
        "leiArtigo": 47,
        "populacao": 112438,
        "homens": 56872,
        "mulheres": 55566
      },
      {
        "nome": "Massau",
        "leiArtigo": 74,
        "populacao": 14046,
        "homens": 6940,
        "mulheres": 7106
      },
      {
        "nome": "Milunga",
        "leiArtigo": 55,
        "populacao": 48160,
        "homens": 24071,
        "mulheres": 24089
      },
      {
        "nome": "Mucaba",
        "leiArtigo": 65,
        "populacao": 59467,
        "homens": 29183,
        "mulheres": 30284
      },
      {
        "nome": "Negage",
        "leiArtigo": 44,
        "populacao": 188767,
        "homens": 92578,
        "mulheres": 96189
      },
      {
        "nome": "Nova Esperança",
        "leiArtigo": 67,
        "populacao": 70778,
        "homens": 35463,
        "mulheres": 35315
      },
      {
        "nome": "Nsosso",
        "leiArtigo": 71,
        "populacao": 33933,
        "homens": 16983,
        "mulheres": 16950
      },
      {
        "nome": "Puri",
        "leiArtigo": 46,
        "populacao": 49839,
        "homens": 24567,
        "mulheres": 25272
      },
      {
        "nome": "Quimbele",
        "leiArtigo": 59,
        "populacao": 75338,
        "homens": 38048,
        "mulheres": 37290
      },
      {
        "nome": "Quipedro",
        "leiArtigo": 73,
        "populacao": 7524,
        "homens": 3792,
        "mulheres": 3732
      },
      {
        "nome": "Sacandica",
        "leiArtigo": 69,
        "populacao": 53940,
        "homens": 27817,
        "mulheres": 26123
      },
      {
        "nome": "Sanza Pombo",
        "leiArtigo": 51,
        "populacao": 76802,
        "homens": 37538,
        "mulheres": 39264
      },
      {
        "nome": "Songo",
        "leiArtigo": 57,
        "populacao": 93217,
        "homens": 47019,
        "mulheres": 46198
      },
      {
        "nome": "Uíge",
        "leiArtigo": 63,
        "populacao": 773099,
        "homens": 378967,
        "mulheres": 394132
      },
      {
        "nome": "Vista Alegre",
        "leiArtigo": 76,
        "populacao": 24277,
        "homens": 12312,
        "mulheres": 11966
      }
    ]
  },
  {
    "slug": "bengo",
    "nome": "Bengo",
    "sede": "Dande",
    "origem": null,
    "leiArtigo": 80,
    "ordemLei": 4,
    "censo": {
      "total": 716335,
      "homens": 359163,
      "mulheres": 357172
    },
    "municipios": [
      {
        "nome": "Ambriz",
        "leiArtigo": 89,
        "populacao": 54309,
        "homens": 30627,
        "mulheres": 23682
      },
      {
        "nome": "Barra do Dande",
        "leiArtigo": 93,
        "populacao": 72754,
        "homens": 35801,
        "mulheres": 36953
      },
      {
        "nome": "Bula Atumba",
        "leiArtigo": 87,
        "populacao": 36172,
        "homens": 17818,
        "mulheres": 18355
      },
      {
        "nome": "Dande",
        "leiArtigo": 81,
        "populacao": 145798,
        "homens": 71857,
        "mulheres": 73941
      },
      {
        "nome": "Muxaluando",
        "leiArtigo": 85,
        "populacao": 51676,
        "homens": 25601,
        "mulheres": 26075
      },
      {
        "nome": "Nambuangongo",
        "leiArtigo": 96,
        "populacao": 52435,
        "homens": 26471,
        "mulheres": 25965
      },
      {
        "nome": "Pango Aluquém",
        "leiArtigo": 91,
        "populacao": 19008,
        "homens": 9647,
        "mulheres": 9361
      },
      {
        "nome": "Panguila",
        "leiArtigo": 99,
        "populacao": 158068,
        "homens": 77738,
        "mulheres": 80330
      },
      {
        "nome": "Piri",
        "leiArtigo": 94,
        "populacao": 26265,
        "homens": 13286,
        "mulheres": 12979
      },
      {
        "nome": "Quibaxe",
        "leiArtigo": 83,
        "populacao": 44435,
        "homens": 22311,
        "mulheres": 22123
      },
      {
        "nome": "Quicunzo",
        "leiArtigo": 95,
        "populacao": 13761,
        "homens": 7049,
        "mulheres": 6712
      },
      {
        "nome": "Úcua",
        "leiArtigo": 98,
        "populacao": 41654,
        "homens": 20958,
        "mulheres": 20697
      }
    ]
  },
  {
    "slug": "luanda",
    "nome": "Luanda",
    "sede": "Ingombota",
    "origem": null,
    "leiArtigo": 100,
    "ordemLei": 5,
    "censo": {
      "total": 8816297,
      "homens": 4338624,
      "mulheres": 4477673
    },
    "municipios": [
      {
        "nome": "Belas",
        "leiArtigo": 107,
        "populacao": 381861,
        "homens": 187264,
        "mulheres": 194598
      },
      {
        "nome": "Cacuaco",
        "leiArtigo": 102,
        "populacao": 1025859,
        "homens": 513050,
        "mulheres": 512809
      },
      {
        "nome": "Camama",
        "leiArtigo": 118,
        "populacao": 667094,
        "homens": 325775,
        "mulheres": 341319
      },
      {
        "nome": "Cazenga",
        "leiArtigo": 104,
        "populacao": 823025,
        "homens": 404748,
        "mulheres": 418277
      },
      {
        "nome": "Hoji ya Henda",
        "leiArtigo": 122,
        "populacao": 642050,
        "homens": 317586,
        "mulheres": 324464
      },
      {
        "nome": "Ingombota",
        "leiArtigo": 101,
        "populacao": 144911,
        "homens": 71577,
        "mulheres": 73334
      },
      {
        "nome": "Kilamba",
        "leiArtigo": 120,
        "populacao": 493593,
        "homens": 242090,
        "mulheres": 251504
      },
      {
        "nome": "Kilamba Kiaxi",
        "leiArtigo": 109,
        "populacao": 1120781,
        "homens": 551216,
        "mulheres": 569564
      },
      {
        "nome": "Maianga",
        "leiArtigo": 116,
        "populacao": 727681,
        "homens": 355715,
        "mulheres": 371966
      },
      {
        "nome": "Mulenvos",
        "leiArtigo": 119,
        "populacao": 882014,
        "homens": 434904,
        "mulheres": 447110
      },
      {
        "nome": "Mussulo",
        "leiArtigo": 113,
        "populacao": 15283,
        "homens": 7862,
        "mulheres": 7420
      },
      {
        "nome": "Rangel",
        "leiArtigo": 115,
        "populacao": 190569,
        "homens": 90900,
        "mulheres": 99668
      },
      {
        "nome": "Samba",
        "leiArtigo": 117,
        "populacao": 364986,
        "homens": 178160,
        "mulheres": 186826
      },
      {
        "nome": "Sambizanga",
        "leiArtigo": 114,
        "populacao": 177808,
        "homens": 87789,
        "mulheres": 90020
      },
      {
        "nome": "Talatona",
        "leiArtigo": 111,
        "populacao": 292919,
        "homens": 143092,
        "mulheres": 149827
      },
      {
        "nome": "Viana",
        "leiArtigo": 106,
        "populacao": 865863,
        "homens": 426897,
        "mulheres": 438966
      }
    ]
  },
  {
    "slug": "icolo-e-bengo",
    "nome": "Icolo e Bengo",
    "sede": "Catete",
    "origem": "Luanda",
    "leiArtigo": 123,
    "ordemLei": 6,
    "censo": {
      "total": 1372670,
      "homens": 672723,
      "mulheres": 699947
    },
    "municipios": [
      {
        "nome": "Bom Jesus",
        "leiArtigo": 131,
        "populacao": 35372,
        "homens": 17332,
        "mulheres": 18040
      },
      {
        "nome": "Cabiri",
        "leiArtigo": 129,
        "populacao": 106456,
        "homens": 53804,
        "mulheres": 52652
      },
      {
        "nome": "Cabo Ledo",
        "leiArtigo": 130,
        "populacao": 23089,
        "homens": 11634,
        "mulheres": 11455
      },
      {
        "nome": "Calumbo",
        "leiArtigo": 128,
        "populacao": 652270,
        "homens": 314749,
        "mulheres": 337520
      },
      {
        "nome": "Catete",
        "leiArtigo": 124,
        "populacao": 67183,
        "homens": 33541,
        "mulheres": 33643
      },
      {
        "nome": "Quiçama",
        "leiArtigo": 126,
        "populacao": 30476,
        "homens": 15772,
        "mulheres": 14704
      },
      {
        "nome": "Sequele",
        "leiArtigo": 132,
        "populacao": 457825,
        "homens": 225892,
        "mulheres": 231934
      }
    ]
  },
  {
    "slug": "cuanza-norte",
    "nome": "Cuanza-Norte",
    "sede": "Cazengo",
    "origem": null,
    "leiArtigo": 134,
    "ordemLei": 7,
    "censo": {
      "total": 659097,
      "homens": 324984,
      "mulheres": 334113
    },
    "municipios": [
      {
        "nome": "Aldeia Nova",
        "leiArtigo": 159,
        "populacao": 3394,
        "homens": 1803,
        "mulheres": 1591
      },
      {
        "nome": "Ambaca",
        "leiArtigo": 143,
        "populacao": 56989,
        "homens": 27564,
        "mulheres": 29425
      },
      {
        "nome": "Banga",
        "leiArtigo": 147,
        "populacao": 9630,
        "homens": 4952,
        "mulheres": 4679
      },
      {
        "nome": "Bolongongo",
        "leiArtigo": 149,
        "populacao": 11576,
        "homens": 5738,
        "mulheres": 5839
      },
      {
        "nome": "Caculo Cabaça",
        "leiArtigo": 160,
        "populacao": 3439,
        "homens": 1764,
        "mulheres": 1675
      },
      {
        "nome": "Cambambe",
        "leiArtigo": 139,
        "populacao": 100199,
        "homens": 49388,
        "mulheres": 50811
      },
      {
        "nome": "Cazengo",
        "leiArtigo": 135,
        "populacao": 248171,
        "homens": 121147,
        "mulheres": 127025
      },
      {
        "nome": "Cêrca",
        "leiArtigo": 155,
        "populacao": 10478,
        "homens": 5295,
        "mulheres": 5183
      },
      {
        "nome": "Golungo Alto",
        "leiArtigo": 137,
        "populacao": 43503,
        "homens": 21307,
        "mulheres": 22196
      },
      {
        "nome": "Lucala",
        "leiArtigo": 145,
        "populacao": 31817,
        "homens": 16001,
        "mulheres": 15816
      },
      {
        "nome": "Luinga",
        "leiArtigo": 161,
        "populacao": 24916,
        "homens": 12130,
        "mulheres": 12787
      },
      {
        "nome": "Massangano",
        "leiArtigo": 153,
        "populacao": 34421,
        "homens": 17429,
        "mulheres": 16992
      },
      {
        "nome": "Ngonguembo",
        "leiArtigo": 151,
        "populacao": 9996,
        "homens": 5163,
        "mulheres": 4832
      },
      {
        "nome": "Quiculungo",
        "leiArtigo": 150,
        "populacao": 16320,
        "homens": 8177,
        "mulheres": 8143
      },
      {
        "nome": "Samba Cajú",
        "leiArtigo": 141,
        "populacao": 34491,
        "homens": 17208,
        "mulheres": 17284
      },
      {
        "nome": "Tango",
        "leiArtigo": 156,
        "populacao": 14892,
        "homens": 7411,
        "mulheres": 7481
      },
      {
        "nome": "Terreiro",
        "leiArtigo": 157,
        "populacao": 4863,
        "homens": 2509,
        "mulheres": 2354
      }
    ]
  },
  {
    "slug": "cuanza-sul",
    "nome": "Cuanza-Sul",
    "sede": "Sumbe",
    "origem": null,
    "leiArtigo": 162,
    "ordemLei": 8,
    "censo": {
      "total": 2327981,
      "homens": 1133553,
      "mulheres": 1194428
    },
    "municipios": [
      {
        "nome": "Amboiva",
        "leiArtigo": 193,
        "populacao": 73920,
        "homens": 35810,
        "mulheres": 38110
      },
      {
        "nome": "Boa Entrada",
        "leiArtigo": 197,
        "populacao": 43196,
        "homens": 21245,
        "mulheres": 21951
      },
      {
        "nome": "Calulo",
        "leiArtigo": 165,
        "populacao": 87169,
        "homens": 43250,
        "mulheres": 43920
      },
      {
        "nome": "Cassongue",
        "leiArtigo": 169,
        "populacao": 147276,
        "homens": 72118,
        "mulheres": 75158
      },
      {
        "nome": "Conda",
        "leiArtigo": 183,
        "populacao": 113363,
        "homens": 55246,
        "mulheres": 58117
      },
      {
        "nome": "Condé",
        "leiArtigo": 192,
        "populacao": 85141,
        "homens": 40975,
        "mulheres": 44167
      },
      {
        "nome": "Ebo",
        "leiArtigo": 181,
        "populacao": 133889,
        "homens": 64827,
        "mulheres": 69062
      },
      {
        "nome": "Gabela",
        "leiArtigo": 167,
        "populacao": 227174,
        "homens": 110399,
        "mulheres": 116775
      },
      {
        "nome": "Gangula",
        "leiArtigo": 190,
        "populacao": 28343,
        "homens": 13489,
        "mulheres": 14854
      },
      {
        "nome": "Gungo",
        "leiArtigo": 188,
        "populacao": 21446,
        "homens": 10667,
        "mulheres": 10779
      },
      {
        "nome": "Lonhe",
        "leiArtigo": 194,
        "populacao": 32585,
        "homens": 16333,
        "mulheres": 16253
      },
      {
        "nome": "Munenga",
        "leiArtigo": 186,
        "populacao": 12493,
        "homens": 6182,
        "mulheres": 6311
      },
      {
        "nome": "Mussende",
        "leiArtigo": 178,
        "populacao": 89649,
        "homens": 44017,
        "mulheres": 45632
      },
      {
        "nome": "Pambangala",
        "leiArtigo": 191,
        "populacao": 82834,
        "homens": 39987,
        "mulheres": 42847
      },
      {
        "nome": "Porto Amboím",
        "leiArtigo": 171,
        "populacao": 133816,
        "homens": 65429,
        "mulheres": 68387
      },
      {
        "nome": "Quenha",
        "leiArtigo": 196,
        "populacao": 6939,
        "homens": 3572,
        "mulheres": 3367
      },
      {
        "nome": "Quibala",
        "leiArtigo": 173,
        "populacao": 141633,
        "homens": 70230,
        "mulheres": 71403
      },
      {
        "nome": "Quilenda",
        "leiArtigo": 180,
        "populacao": 84796,
        "homens": 41391,
        "mulheres": 43404
      },
      {
        "nome": "Quirimbo",
        "leiArtigo": 185,
        "populacao": 21537,
        "homens": 11081,
        "mulheres": 10456
      },
      {
        "nome": "Quissongo",
        "leiArtigo": 187,
        "populacao": 6523,
        "homens": 3389,
        "mulheres": 3134
      },
      {
        "nome": "Sanga",
        "leiArtigo": 189,
        "populacao": 39755,
        "homens": 19959,
        "mulheres": 19797
      },
      {
        "nome": "Seles",
        "leiArtigo": 175,
        "populacao": 191349,
        "homens": 92212,
        "mulheres": 99138
      },
      {
        "nome": "Sumbe",
        "leiArtigo": 163,
        "populacao": 240257,
        "homens": 113908,
        "mulheres": 126349
      },
      {
        "nome": "Waku Kungo",
        "leiArtigo": 177,
        "populacao": 282898,
        "homens": 137838,
        "mulheres": 145060
      }
    ]
  },
  {
    "slug": "malanje",
    "nome": "Malanje",
    "sede": "Malanje",
    "origem": null,
    "leiArtigo": 198,
    "ordemLei": 9,
    "censo": {
      "total": 1298250,
      "homens": 638369,
      "mulheres": 659881
    },
    "municipios": [
      {
        "nome": "Caculama",
        "leiArtigo": 220,
        "populacao": 34864,
        "homens": 17519,
        "mulheres": 17344
      },
      {
        "nome": "Cacuso",
        "leiArtigo": 203,
        "populacao": 55015,
        "homens": 27137,
        "mulheres": 27878
      },
      {
        "nome": "Cahombo",
        "leiArtigo": 214,
        "populacao": 20774,
        "homens": 10466,
        "mulheres": 10308
      },
      {
        "nome": "Calandula",
        "leiArtigo": 199,
        "populacao": 65593,
        "homens": 31708,
        "mulheres": 33885
      },
      {
        "nome": "Cambo Suinginge",
        "leiArtigo": 237,
        "populacao": 6852,
        "homens": 3480,
        "mulheres": 3372
      },
      {
        "nome": "Cambundi Catembo",
        "leiArtigo": 218,
        "populacao": 48543,
        "homens": 24389,
        "mulheres": 24154
      },
      {
        "nome": "Cangandala",
        "leiArtigo": 212,
        "populacao": 50618,
        "homens": 24971,
        "mulheres": 25647
      },
      {
        "nome": "Capunda",
        "leiArtigo": 240,
        "populacao": 20508,
        "homens": 10090,
        "mulheres": 10418
      },
      {
        "nome": "Cateco Cangola",
        "leiArtigo": 226,
        "populacao": 25950,
        "homens": 12635,
        "mulheres": 13315
      },
      {
        "nome": "Cuale",
        "leiArtigo": 229,
        "populacao": 27435,
        "homens": 13284,
        "mulheres": 14151
      },
      {
        "nome": "Kiwaba Nzoji",
        "leiArtigo": 222,
        "populacao": 21139,
        "homens": 10629,
        "mulheres": 10510
      },
      {
        "nome": "Kunda dya Baze",
        "leiArtigo": 216,
        "populacao": 14843,
        "homens": 7410,
        "mulheres": 7432
      },
      {
        "nome": "Luquembo",
        "leiArtigo": 224,
        "populacao": 45868,
        "homens": 22393,
        "mulheres": 23475
      },
      {
        "nome": "Malanje",
        "leiArtigo": 201,
        "populacao": 377603,
        "homens": 184476,
        "mulheres": 193126
      },
      {
        "nome": "Marimba",
        "leiArtigo": 206,
        "populacao": 14967,
        "homens": 7477,
        "mulheres": 7489
      },
      {
        "nome": "Massango",
        "leiArtigo": 205,
        "populacao": 27685,
        "homens": 13764,
        "mulheres": 13921
      },
      {
        "nome": "Mbanji ya Ngola",
        "leiArtigo": 227,
        "populacao": 14071,
        "homens": 7132,
        "mulheres": 6939
      },
      {
        "nome": "Milando",
        "leiArtigo": 238,
        "populacao": 6550,
        "homens": 3429,
        "mulheres": 3121
      },
      {
        "nome": "Muquixe",
        "leiArtigo": 242,
        "populacao": 10514,
        "homens": 5157,
        "mulheres": 5357
      },
      {
        "nome": "Ngola Luiji",
        "leiArtigo": 231,
        "populacao": 25203,
        "homens": 12430,
        "mulheres": 12773
      },
      {
        "nome": "Pungu a Ndongo",
        "leiArtigo": 230,
        "populacao": 17582,
        "homens": 8933,
        "mulheres": 8649
      },
      {
        "nome": "Quela",
        "leiArtigo": 208,
        "populacao": 14623,
        "homens": 7347,
        "mulheres": 7276
      },
      {
        "nome": "Quêssua",
        "leiArtigo": 243,
        "populacao": 277645,
        "homens": 135893,
        "mulheres": 141752
      },
      {
        "nome": "Quihuhu",
        "leiArtigo": 233,
        "populacao": 24943,
        "homens": 12069,
        "mulheres": 12873
      },
      {
        "nome": "Quirima",
        "leiArtigo": 210,
        "populacao": 35615,
        "homens": 17430,
        "mulheres": 18184
      },
      {
        "nome": "Quitapa",
        "leiArtigo": 239,
        "populacao": 2956,
        "homens": 1510,
        "mulheres": 1446
      },
      {
        "nome": "Xandel",
        "leiArtigo": 235,
        "populacao": 10295,
        "homens": 5210,
        "mulheres": 5085
      }
    ]
  },
  {
    "slug": "lunda-norte",
    "nome": "Lunda-Norte",
    "sede": "Dundo",
    "origem": null,
    "leiArtigo": 244,
    "ordemLei": 10,
    "censo": {
      "total": 1742217,
      "homens": 898545,
      "mulheres": 843673
    },
    "municipios": [
      {
        "nome": "Cafunfo",
        "leiArtigo": 273,
        "populacao": 266976,
        "homens": 135772,
        "mulheres": 131204
      },
      {
        "nome": "Camaxilo",
        "leiArtigo": 264,
        "populacao": 24628,
        "homens": 12809,
        "mulheres": 11818
      },
      {
        "nome": "Cambulo",
        "leiArtigo": 256,
        "populacao": 230965,
        "homens": 119880,
        "mulheres": 111085
      },
      {
        "nome": "Canzar",
        "leiArtigo": 267,
        "populacao": 47981,
        "homens": 24708,
        "mulheres": 23272
      },
      {
        "nome": "Capenda Camulemba",
        "leiArtigo": 251,
        "populacao": 99612,
        "homens": 51050,
        "mulheres": 48561
      },
      {
        "nome": "Cassanje Calucala",
        "leiArtigo": 269,
        "populacao": 61686,
        "homens": 33802,
        "mulheres": 27884
      },
      {
        "nome": "Caungula",
        "leiArtigo": 259,
        "populacao": 27945,
        "homens": 14470,
        "mulheres": 13475
      },
      {
        "nome": "Chitato",
        "leiArtigo": 261,
        "populacao": 141892,
        "homens": 70496,
        "mulheres": 71396
      },
      {
        "nome": "Cuango",
        "leiArtigo": 253,
        "populacao": 62552,
        "homens": 32721,
        "mulheres": 29831
      },
      {
        "nome": "Cuilo",
        "leiArtigo": 245,
        "populacao": 32243,
        "homens": 15981,
        "mulheres": 16262
      },
      {
        "nome": "Dundo",
        "leiArtigo": 247,
        "populacao": 240410,
        "homens": 120078,
        "mulheres": 120332
      },
      {
        "nome": "Lóvua",
        "leiArtigo": 260,
        "populacao": 47414,
        "homens": 24420,
        "mulheres": 22995
      },
      {
        "nome": "Luangue",
        "leiArtigo": 265,
        "populacao": 17708,
        "homens": 8910,
        "mulheres": 8799
      },
      {
        "nome": "Lubalo",
        "leiArtigo": 249,
        "populacao": 46429,
        "homens": 24816,
        "mulheres": 21612
      },
      {
        "nome": "Lucapa",
        "leiArtigo": 254,
        "populacao": 298129,
        "homens": 157905,
        "mulheres": 140224
      },
      {
        "nome": "Luremo",
        "leiArtigo": 266,
        "populacao": 27171,
        "homens": 14220,
        "mulheres": 12951
      },
      {
        "nome": "Mussungue",
        "leiArtigo": 271,
        "populacao": 15566,
        "homens": 8629,
        "mulheres": 6938
      },
      {
        "nome": "Xá Cassau",
        "leiArtigo": 262,
        "populacao": 12856,
        "homens": 7137,
        "mulheres": 5719
      },
      {
        "nome": "Xá Muteba",
        "leiArtigo": 258,
        "populacao": 40053,
        "homens": 20739,
        "mulheres": 19314
      }
    ]
  },
  {
    "slug": "lunda-sul",
    "nome": "Lunda-Sul",
    "sede": "Saurimo",
    "origem": null,
    "leiArtigo": 274,
    "ordemLei": 11,
    "censo": {
      "total": 893936,
      "homens": 448936,
      "mulheres": 445000
    },
    "municipios": [
      {
        "nome": "Alto Chicapa",
        "leiArtigo": 284,
        "populacao": 4123,
        "homens": 2185,
        "mulheres": 1938
      },
      {
        "nome": "Cacolo",
        "leiArtigo": 278,
        "populacao": 38153,
        "homens": 19785,
        "mulheres": 18368
      },
      {
        "nome": "Cassai-Sul",
        "leiArtigo": 281,
        "populacao": 15607,
        "homens": 7917,
        "mulheres": 7690
      },
      {
        "nome": "Cassengo",
        "leiArtigo": 290,
        "populacao": 322831,
        "homens": 160868,
        "mulheres": 161962
      },
      {
        "nome": "Cazage",
        "leiArtigo": 288,
        "populacao": 10743,
        "homens": 5578,
        "mulheres": 5166
      },
      {
        "nome": "Chiluage",
        "leiArtigo": 280,
        "populacao": 20419,
        "homens": 10411,
        "mulheres": 10008
      },
      {
        "nome": "Dala",
        "leiArtigo": 279,
        "populacao": 40960,
        "homens": 20606,
        "mulheres": 20354
      },
      {
        "nome": "Luma Cassai",
        "leiArtigo": 287,
        "populacao": 11244,
        "homens": 5762,
        "mulheres": 5482
      },
      {
        "nome": "Muangueji",
        "leiArtigo": 289,
        "populacao": 153402,
        "homens": 76036,
        "mulheres": 77366
      },
      {
        "nome": "Muconda",
        "leiArtigo": 277,
        "populacao": 28892,
        "homens": 15000,
        "mulheres": 13892
      },
      {
        "nome": "Muriege",
        "leiArtigo": 286,
        "populacao": 11494,
        "homens": 5904,
        "mulheres": 5590
      },
      {
        "nome": "Saurimo",
        "leiArtigo": 275,
        "populacao": 221538,
        "homens": 111257,
        "mulheres": 110280
      },
      {
        "nome": "Sombo",
        "leiArtigo": 285,
        "populacao": 2737,
        "homens": 1418,
        "mulheres": 1319
      },
      {
        "nome": "Xassengue",
        "leiArtigo": 282,
        "populacao": 11793,
        "homens": 6207,
        "mulheres": 5585
      }
    ]
  },
  {
    "slug": "moxico",
    "nome": "Moxico",
    "sede": "Luena",
    "origem": null,
    "leiArtigo": 291,
    "ordemLei": 12,
    "censo": {
      "total": 574253,
      "homens": 280847,
      "mulheres": 293405
    },
    "municipios": [
      {
        "nome": "Alto Cuito",
        "leiArtigo": 306,
        "populacao": 7915,
        "homens": 3959,
        "mulheres": 3957
      },
      {
        "nome": "Camanongue",
        "leiArtigo": 298,
        "populacao": 42083,
        "homens": 20926,
        "mulheres": 21157
      },
      {
        "nome": "Cangamba",
        "leiArtigo": 294,
        "populacao": 13877,
        "homens": 6905,
        "mulheres": 6973
      },
      {
        "nome": "Cangumbe",
        "leiArtigo": 304,
        "populacao": 9689,
        "homens": 4939,
        "mulheres": 4750
      },
      {
        "nome": "Chiúme",
        "leiArtigo": 305,
        "populacao": 10645,
        "homens": 5231,
        "mulheres": 5414
      },
      {
        "nome": "Léua",
        "leiArtigo": 299,
        "populacao": 37918,
        "homens": 18933,
        "mulheres": 18985
      },
      {
        "nome": "Lucusse",
        "leiArtigo": 303,
        "populacao": 20328,
        "homens": 10243,
        "mulheres": 10085
      },
      {
        "nome": "Luena",
        "leiArtigo": 292,
        "populacao": 356880,
        "homens": 173385,
        "mulheres": 183494
      },
      {
        "nome": "Lumbala Nguimbo",
        "leiArtigo": 296,
        "populacao": 40702,
        "homens": 19517,
        "mulheres": 21185
      },
      {
        "nome": "Lutembo",
        "leiArtigo": 301,
        "populacao": 22228,
        "homens": 10955,
        "mulheres": 11273
      },
      {
        "nome": "Lutuai",
        "leiArtigo": 308,
        "populacao": 2741,
        "homens": 1353,
        "mulheres": 1389
      },
      {
        "nome": "Ninda",
        "leiArtigo": 307,
        "populacao": 9246,
        "homens": 4502,
        "mulheres": 4745
      }
    ]
  },
  {
    "slug": "moxico-leste",
    "nome": "Moxico Leste",
    "sede": "Cazombo",
    "origem": "Moxico",
    "leiArtigo": 309,
    "ordemLei": 13,
    "censo": {
      "total": 411074,
      "homens": 200923,
      "mulheres": 210151
    },
    "municipios": [
      {
        "nome": "Caianda",
        "leiArtigo": 318,
        "populacao": 7347,
        "homens": 3561,
        "mulheres": 3786
      },
      {
        "nome": "Cameia",
        "leiArtigo": 313,
        "populacao": 41266,
        "homens": 20526,
        "mulheres": 20741
      },
      {
        "nome": "Cazombo",
        "leiArtigo": 310,
        "populacao": 100313,
        "homens": 48383,
        "mulheres": 51929
      },
      {
        "nome": "Lago Dilolo",
        "leiArtigo": 320,
        "populacao": 40882,
        "homens": 20047,
        "mulheres": 20836
      },
      {
        "nome": "Lóvua do Zambeze",
        "leiArtigo": 319,
        "populacao": 8578,
        "homens": 4155,
        "mulheres": 4423
      },
      {
        "nome": "Luacano",
        "leiArtigo": 312,
        "populacao": 27801,
        "homens": 14348,
        "mulheres": 13454
      },
      {
        "nome": "Luau",
        "leiArtigo": 314,
        "populacao": 156975,
        "homens": 75940,
        "mulheres": 81035
      },
      {
        "nome": "Macondo",
        "leiArtigo": 316,
        "populacao": 14466,
        "homens": 7377,
        "mulheres": 7090
      },
      {
        "nome": "Nana Candundo",
        "leiArtigo": 315,
        "populacao": 13445,
        "homens": 6586,
        "mulheres": 6859
      }
    ]
  },
  {
    "slug": "bie",
    "nome": "Bié",
    "sede": "Cuito",
    "origem": null,
    "leiArtigo": 321,
    "ordemLei": 14,
    "censo": {
      "total": 2264874,
      "homens": 1090904,
      "mulheres": 1173970
    },
    "municipios": [
      {
        "nome": "Andulo",
        "leiArtigo": 322,
        "populacao": 285306,
        "homens": 137190,
        "mulheres": 148116
      },
      {
        "nome": "Belo Horizonte",
        "leiArtigo": 351,
        "populacao": 42744,
        "homens": 20585,
        "mulheres": 22159
      },
      {
        "nome": "Calucinga",
        "leiArtigo": 343,
        "populacao": 126383,
        "homens": 61462,
        "mulheres": 64921
      },
      {
        "nome": "Camacupa",
        "leiArtigo": 328,
        "populacao": 209416,
        "homens": 99692,
        "mulheres": 109724
      },
      {
        "nome": "Cambândua",
        "leiArtigo": 350,
        "populacao": 31941,
        "homens": 15428,
        "mulheres": 16512
      },
      {
        "nome": "Catabola",
        "leiArtigo": 332,
        "populacao": 142413,
        "homens": 68162,
        "mulheres": 74251
      },
      {
        "nome": "Chicala",
        "leiArtigo": 344,
        "populacao": 21225,
        "homens": 10411,
        "mulheres": 10814
      },
      {
        "nome": "Chinguar",
        "leiArtigo": 330,
        "populacao": 230187,
        "homens": 110468,
        "mulheres": 119719
      },
      {
        "nome": "Chipeta",
        "leiArtigo": 345,
        "populacao": 57713,
        "homens": 27446,
        "mulheres": 30268
      },
      {
        "nome": "Chitembo",
        "leiArtigo": 324,
        "populacao": 100889,
        "homens": 48532,
        "mulheres": 52357
      },
      {
        "nome": "Cuemba",
        "leiArtigo": 335,
        "populacao": 70603,
        "homens": 34260,
        "mulheres": 36343
      },
      {
        "nome": "Cuito",
        "leiArtigo": 326,
        "populacao": 579498,
        "homens": 278751,
        "mulheres": 300747
      },
      {
        "nome": "Cunhinga",
        "leiArtigo": 334,
        "populacao": 73419,
        "homens": 34853,
        "mulheres": 38566
      },
      {
        "nome": "Luando",
        "leiArtigo": 339,
        "populacao": 8173,
        "homens": 4124,
        "mulheres": 4049
      },
      {
        "nome": "Lúbia",
        "leiArtigo": 348,
        "populacao": 61321,
        "homens": 30601,
        "mulheres": 30720
      },
      {
        "nome": "Mumbué",
        "leiArtigo": 341,
        "populacao": 35464,
        "homens": 17264,
        "mulheres": 18200
      },
      {
        "nome": "Nharêa",
        "leiArtigo": 337,
        "populacao": 157008,
        "homens": 76499,
        "mulheres": 80509
      },
      {
        "nome": "Ringoma",
        "leiArtigo": 340,
        "populacao": 17807,
        "homens": 8654,
        "mulheres": 9153
      },
      {
        "nome": "Umpulo",
        "leiArtigo": 347,
        "populacao": 13363,
        "homens": 6521,
        "mulheres": 6842
      }
    ]
  },
  {
    "slug": "huambo",
    "nome": "Huambo",
    "sede": "Huambo",
    "origem": null,
    "leiArtigo": 352,
    "ordemLei": 15,
    "censo": {
      "total": 2691902,
      "homens": 1296018,
      "mulheres": 1395883
    },
    "municipios": [
      {
        "nome": "Alto Hama",
        "leiArtigo": 380,
        "populacao": 47989,
        "homens": 22622,
        "mulheres": 25367
      },
      {
        "nome": "Bailundo",
        "leiArtigo": 353,
        "populacao": 258073,
        "homens": 124399,
        "mulheres": 133674
      },
      {
        "nome": "Bimbe",
        "leiArtigo": 374,
        "populacao": 105829,
        "homens": 51108,
        "mulheres": 54721
      },
      {
        "nome": "Caála",
        "leiArtigo": 359,
        "populacao": 263415,
        "homens": 127115,
        "mulheres": 136300
      },
      {
        "nome": "Cachiungo",
        "leiArtigo": 362,
        "populacao": 153450,
        "homens": 73649,
        "mulheres": 79801
      },
      {
        "nome": "Chicala Choloanga",
        "leiArtigo": 360,
        "populacao": 59829,
        "homens": 28777,
        "mulheres": 31052
      },
      {
        "nome": "Chilata",
        "leiArtigo": 381,
        "populacao": 50566,
        "homens": 24283,
        "mulheres": 26283
      },
      {
        "nome": "Chinjenje",
        "leiArtigo": 372,
        "populacao": 46575,
        "homens": 22235,
        "mulheres": 24340
      },
      {
        "nome": "Cuima",
        "leiArtigo": 382,
        "populacao": 103237,
        "homens": 50350,
        "mulheres": 52887
      },
      {
        "nome": "Ecunha",
        "leiArtigo": 370,
        "populacao": 214643,
        "homens": 103503,
        "mulheres": 111140
      },
      {
        "nome": "Galanga",
        "leiArtigo": 378,
        "populacao": 61943,
        "homens": 29339,
        "mulheres": 32604
      },
      {
        "nome": "Huambo",
        "leiArtigo": 355,
        "populacao": 836293,
        "homens": 401758,
        "mulheres": 434535
      },
      {
        "nome": "Londuimbali",
        "leiArtigo": 357,
        "populacao": 77736,
        "homens": 37393,
        "mulheres": 40343
      },
      {
        "nome": "Longonjo",
        "leiArtigo": 366,
        "populacao": 76193,
        "homens": 36613,
        "mulheres": 39580
      },
      {
        "nome": "Mungo",
        "leiArtigo": 364,
        "populacao": 166141,
        "homens": 80451,
        "mulheres": 85690
      },
      {
        "nome": "Sambo",
        "leiArtigo": 376,
        "populacao": 78696,
        "homens": 38094,
        "mulheres": 40603
      },
      {
        "nome": "Ucuma",
        "leiArtigo": 368,
        "populacao": 91293,
        "homens": 44331,
        "mulheres": 46963
      }
    ]
  },
  {
    "slug": "benguela",
    "nome": "Benguela",
    "sede": "Benguela",
    "origem": null,
    "leiArtigo": 384,
    "ordemLei": 16,
    "censo": {
      "total": 2597638,
      "homens": 1246173,
      "mulheres": 1351465
    },
    "municipios": [
      {
        "nome": "Babaera",
        "leiArtigo": 407,
        "populacao": 76056,
        "homens": 36148,
        "mulheres": 39908
      },
      {
        "nome": "Baía Farta",
        "leiArtigo": 394,
        "populacao": 95994,
        "homens": 46207,
        "mulheres": 49787
      },
      {
        "nome": "Balombo",
        "leiArtigo": 391,
        "populacao": 120272,
        "homens": 58516,
        "mulheres": 61755
      },
      {
        "nome": "Benguela",
        "leiArtigo": 385,
        "populacao": 380048,
        "homens": 182079,
        "mulheres": 197969
      },
      {
        "nome": "Biópio",
        "leiArtigo": 404,
        "populacao": 8228,
        "homens": 3938,
        "mulheres": 4290
      },
      {
        "nome": "Bocoio",
        "leiArtigo": 389,
        "populacao": 161009,
        "homens": 76621,
        "mulheres": 84388
      },
      {
        "nome": "Bolonguera",
        "leiArtigo": 410,
        "populacao": 18970,
        "homens": 9476,
        "mulheres": 9495
      },
      {
        "nome": "Caimbambo",
        "leiArtigo": 395,
        "populacao": 79511,
        "homens": 37670,
        "mulheres": 41841
      },
      {
        "nome": "Canhamela",
        "leiArtigo": 411,
        "populacao": 31082,
        "homens": 14952,
        "mulheres": 16131
      },
      {
        "nome": "Capupa",
        "leiArtigo": 403,
        "populacao": 72802,
        "homens": 34453,
        "mulheres": 38349
      },
      {
        "nome": "Catengue",
        "leiArtigo": 409,
        "populacao": 17646,
        "homens": 8526,
        "mulheres": 9119
      },
      {
        "nome": "Catumbela",
        "leiArtigo": 388,
        "populacao": 168774,
        "homens": 81181,
        "mulheres": 87594
      },
      {
        "nome": "Chicuma",
        "leiArtigo": 406,
        "populacao": 40717,
        "homens": 19777,
        "mulheres": 20940
      },
      {
        "nome": "Chila",
        "leiArtigo": 405,
        "populacao": 17474,
        "homens": 8437,
        "mulheres": 9037
      },
      {
        "nome": "Chindumbo",
        "leiArtigo": 401,
        "populacao": 32013,
        "homens": 15608,
        "mulheres": 16405
      },
      {
        "nome": "Chongorói",
        "leiArtigo": 397,
        "populacao": 110326,
        "homens": 52894,
        "mulheres": 57431
      },
      {
        "nome": "Cubal",
        "leiArtigo": 393,
        "populacao": 229379,
        "homens": 109447,
        "mulheres": 119932
      },
      {
        "nome": "Dombe Grande",
        "leiArtigo": 402,
        "populacao": 42918,
        "homens": 20549,
        "mulheres": 22370
      },
      {
        "nome": "Egito Praia",
        "leiArtigo": 399,
        "populacao": 33243,
        "homens": 16127,
        "mulheres": 17116
      },
      {
        "nome": "Ganda",
        "leiArtigo": 386,
        "populacao": 165651,
        "homens": 78816,
        "mulheres": 86835
      },
      {
        "nome": "Iambala",
        "leiArtigo": 408,
        "populacao": 74760,
        "homens": 35380,
        "mulheres": 39381
      },
      {
        "nome": "Lobito",
        "leiArtigo": 387,
        "populacao": 380689,
        "homens": 184153,
        "mulheres": 196536
      },
      {
        "nome": "Navegantes",
        "leiArtigo": 412,
        "populacao": 240075,
        "homens": 115219,
        "mulheres": 124856
      }
    ]
  },
  {
    "slug": "namibe",
    "nome": "Namibe",
    "sede": "Moçâmedes",
    "origem": null,
    "leiArtigo": 413,
    "ordemLei": 17,
    "censo": {
      "total": 815708,
      "homens": 399859,
      "mulheres": 415849
    },
    "municipios": [
      {
        "nome": "Bibala",
        "leiArtigo": 416,
        "populacao": 119295,
        "homens": 57336,
        "mulheres": 61959
      },
      {
        "nome": "Cacimbas",
        "leiArtigo": 426,
        "populacao": 32077,
        "homens": 15697,
        "mulheres": 16379
      },
      {
        "nome": "Camucuio",
        "leiArtigo": 420,
        "populacao": 42073,
        "homens": 20462,
        "mulheres": 21611
      },
      {
        "nome": "Iona",
        "leiArtigo": 424,
        "populacao": 4576,
        "homens": 2384,
        "mulheres": 2192
      },
      {
        "nome": "Lucira",
        "leiArtigo": 422,
        "populacao": 28354,
        "homens": 15037,
        "mulheres": 13318
      },
      {
        "nome": "Moçâmedes",
        "leiArtigo": 414,
        "populacao": 345987,
        "homens": 167277,
        "mulheres": 178710
      },
      {
        "nome": "Sacomar",
        "leiArtigo": 425,
        "populacao": 65692,
        "homens": 32429,
        "mulheres": 33263
      },
      {
        "nome": "Tômbwa",
        "leiArtigo": 415,
        "populacao": 123620,
        "homens": 61981,
        "mulheres": 61639
      },
      {
        "nome": "Virei",
        "leiArtigo": 418,
        "populacao": 54034,
        "homens": 27255,
        "mulheres": 26778
      }
    ]
  },
  {
    "slug": "huila",
    "nome": "Huíla",
    "sede": "Lubango",
    "origem": null,
    "leiArtigo": 427,
    "ordemLei": 18,
    "censo": {
      "total": 3302866,
      "homens": 1599066,
      "mulheres": 1703799
    },
    "municipios": [
      {
        "nome": "Caconda",
        "leiArtigo": 428,
        "populacao": 226236,
        "homens": 110562,
        "mulheres": 115674
      },
      {
        "nome": "Cacula",
        "leiArtigo": 450,
        "populacao": 78498,
        "homens": 37965,
        "mulheres": 40533
      },
      {
        "nome": "Caluquembe",
        "leiArtigo": 441,
        "populacao": 266372,
        "homens": 130265,
        "mulheres": 136107
      },
      {
        "nome": "Capelongo",
        "leiArtigo": 454,
        "populacao": 77215,
        "homens": 37896,
        "mulheres": 39319
      },
      {
        "nome": "Capunda Cavilongo",
        "leiArtigo": 457,
        "populacao": 118392,
        "homens": 57950,
        "mulheres": 60442
      },
      {
        "nome": "Chibia",
        "leiArtigo": 437,
        "populacao": 136328,
        "homens": 64916,
        "mulheres": 71412
      },
      {
        "nome": "Chicomba",
        "leiArtigo": 448,
        "populacao": 158724,
        "homens": 78570,
        "mulheres": 80153
      },
      {
        "nome": "Chicungo",
        "leiArtigo": 462,
        "populacao": 7030,
        "homens": 3499,
        "mulheres": 3531
      },
      {
        "nome": "Chipindo",
        "leiArtigo": 446,
        "populacao": 103482,
        "homens": 50440,
        "mulheres": 53041
      },
      {
        "nome": "Chituto",
        "leiArtigo": 456,
        "populacao": 68334,
        "homens": 33677,
        "mulheres": 34657
      },
      {
        "nome": "Cuvango",
        "leiArtigo": 435,
        "populacao": 38416,
        "homens": 18771,
        "mulheres": 19646
      },
      {
        "nome": "Dongo",
        "leiArtigo": 452,
        "populacao": 48647,
        "homens": 24331,
        "mulheres": 24317
      },
      {
        "nome": "Galangue",
        "leiArtigo": 460,
        "populacao": 56565,
        "homens": 27728,
        "mulheres": 28838
      },
      {
        "nome": "Gambos",
        "leiArtigo": 430,
        "populacao": 109738,
        "homens": 51486,
        "mulheres": 58252
      },
      {
        "nome": "Hoque",
        "leiArtigo": 453,
        "populacao": 86835,
        "homens": 42573,
        "mulheres": 44261
      },
      {
        "nome": "Humpata",
        "leiArtigo": 432,
        "populacao": 114051,
        "homens": 54489,
        "mulheres": 59562
      },
      {
        "nome": "Jamba Mineira",
        "leiArtigo": 444,
        "populacao": 76485,
        "homens": 37659,
        "mulheres": 38826
      },
      {
        "nome": "Lubango",
        "leiArtigo": 433,
        "populacao": 890384,
        "homens": 427224,
        "mulheres": 463160
      },
      {
        "nome": "Matala",
        "leiArtigo": 443,
        "populacao": 233399,
        "homens": 111549,
        "mulheres": 121850
      },
      {
        "nome": "Palanca",
        "leiArtigo": 461,
        "populacao": 43115,
        "homens": 20926,
        "mulheres": 22189
      },
      {
        "nome": "Quilengues",
        "leiArtigo": 439,
        "populacao": 133264,
        "homens": 65033,
        "mulheres": 68232
      },
      {
        "nome": "Quipungo",
        "leiArtigo": 436,
        "populacao": 198247,
        "homens": 95639,
        "mulheres": 102608
      },
      {
        "nome": "Viti Vivali",
        "leiArtigo": 459,
        "populacao": 33106,
        "homens": 15918,
        "mulheres": 17188
      }
    ]
  },
  {
    "slug": "cunene",
    "nome": "Cunene",
    "sede": "Cuanhama",
    "origem": null,
    "leiArtigo": 463,
    "ordemLei": 19,
    "censo": {
      "total": 1806417,
      "homens": 867639,
      "mulheres": 938777
    },
    "municipios": [
      {
        "nome": "Cafima",
        "leiArtigo": 481,
        "populacao": 19163,
        "homens": 9683,
        "mulheres": 9480
      },
      {
        "nome": "Cahama",
        "leiArtigo": 469,
        "populacao": 140925,
        "homens": 67445,
        "mulheres": 73480
      },
      {
        "nome": "Chiéde",
        "leiArtigo": 473,
        "populacao": 99996,
        "homens": 50264,
        "mulheres": 49732
      },
      {
        "nome": "Chissuata",
        "leiArtigo": 482,
        "populacao": 7996,
        "homens": 4131,
        "mulheres": 3864
      },
      {
        "nome": "Chitado",
        "leiArtigo": 480,
        "populacao": 35425,
        "homens": 17602,
        "mulheres": 17823
      },
      {
        "nome": "Cuanhama",
        "leiArtigo": 466,
        "populacao": 500288,
        "homens": 238406,
        "mulheres": 261882
      },
      {
        "nome": "Curoca",
        "leiArtigo": 468,
        "populacao": 35717,
        "homens": 17315,
        "mulheres": 18402
      },
      {
        "nome": "Cuvelai",
        "leiArtigo": 471,
        "populacao": 76582,
        "homens": 37280,
        "mulheres": 39301
      },
      {
        "nome": "Humbe",
        "leiArtigo": 476,
        "populacao": 198400,
        "homens": 95952,
        "mulheres": 102448
      },
      {
        "nome": "Mupa",
        "leiArtigo": 478,
        "populacao": 40257,
        "homens": 19218,
        "mulheres": 21039
      },
      {
        "nome": "Namacunde",
        "leiArtigo": 472,
        "populacao": 138859,
        "homens": 67067,
        "mulheres": 71792
      },
      {
        "nome": "Naulila",
        "leiArtigo": 479,
        "populacao": 83504,
        "homens": 39625,
        "mulheres": 43879
      },
      {
        "nome": "Nehone",
        "leiArtigo": 474,
        "populacao": 181969,
        "homens": 86455,
        "mulheres": 95513
      },
      {
        "nome": "Ombadja",
        "leiArtigo": 464,
        "populacao": 247338,
        "homens": 117195,
        "mulheres": 130142
      }
    ]
  },
  {
    "slug": "cubango",
    "nome": "Cubango",
    "sede": "Menongue",
    "origem": "Cuando Cubango",
    "leiArtigo": 483,
    "ordemLei": 20,
    "censo": {
      "total": 570447,
      "homens": 278701,
      "mulheres": 291746
    },
    "municipios": [
      {
        "nome": "Caiundo",
        "leiArtigo": 492,
        "populacao": 22193,
        "homens": 10989,
        "mulheres": 11204
      },
      {
        "nome": "Calai",
        "leiArtigo": 486,
        "populacao": 27932,
        "homens": 13734,
        "mulheres": 14198
      },
      {
        "nome": "Chinguanja",
        "leiArtigo": 498,
        "populacao": 7226,
        "homens": 3627,
        "mulheres": 3599
      },
      {
        "nome": "Cuangar",
        "leiArtigo": 489,
        "populacao": 12681,
        "homens": 6252,
        "mulheres": 6429
      },
      {
        "nome": "Cuchi",
        "leiArtigo": 485,
        "populacao": 30231,
        "homens": 14926,
        "mulheres": 15305
      },
      {
        "nome": "Cutato",
        "leiArtigo": 496,
        "populacao": 31419,
        "homens": 15646,
        "mulheres": 15773
      },
      {
        "nome": "Longa",
        "leiArtigo": 494,
        "populacao": 28014,
        "homens": 14043,
        "mulheres": 13971
      },
      {
        "nome": "Mavengue",
        "leiArtigo": 499,
        "populacao": 2465,
        "homens": 1324,
        "mulheres": 1141
      },
      {
        "nome": "Menongue",
        "leiArtigo": 484,
        "populacao": 382635,
        "homens": 185488,
        "mulheres": 197147
      },
      {
        "nome": "Nancova",
        "leiArtigo": 487,
        "populacao": 8460,
        "homens": 4248,
        "mulheres": 4211
      },
      {
        "nome": "Savate",
        "leiArtigo": 490,
        "populacao": 17192,
        "homens": 8424,
        "mulheres": 8767
      }
    ]
  },
  {
    "slug": "cuando",
    "nome": "Cuando",
    "sede": "Mavinga",
    "origem": "Cuando Cubango",
    "leiArtigo": 501,
    "ordemLei": 21,
    "censo": {
      "total": 138770,
      "homens": 70751,
      "mulheres": 68019
    },
    "municipios": [
      {
        "nome": "Cuito Cuanavale",
        "leiArtigo": 502,
        "populacao": 49794,
        "homens": 25188,
        "mulheres": 24606
      },
      {
        "nome": "Dima",
        "leiArtigo": 509,
        "populacao": 5865,
        "homens": 3029,
        "mulheres": 2836
      },
      {
        "nome": "Dirico",
        "leiArtigo": 504,
        "populacao": 7043,
        "homens": 3694,
        "mulheres": 3350
      },
      {
        "nome": "Luengue",
        "leiArtigo": 513,
        "populacao": 5313,
        "homens": 2925,
        "mulheres": 2388
      },
      {
        "nome": "Luiana",
        "leiArtigo": 511,
        "populacao": 9330,
        "homens": 4790,
        "mulheres": 4540
      },
      {
        "nome": "Mavinga",
        "leiArtigo": 506,
        "populacao": 24757,
        "homens": 12644,
        "mulheres": 12113
      },
      {
        "nome": "Mucusso",
        "leiArtigo": 512,
        "populacao": 5639,
        "homens": 3035,
        "mulheres": 2604
      },
      {
        "nome": "Rivungo",
        "leiArtigo": 507,
        "populacao": 19789,
        "homens": 9856,
        "mulheres": 9932
      },
      {
        "nome": "Xipundo",
        "leiArtigo": 508,
        "populacao": 11240,
        "homens": 5590,
        "mulheres": 5650
      }
    ]
  }
]
