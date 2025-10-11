  // --- Gasolineras de València (ejemplo) ---
  const gasolineras = [
  {
    "id": 11558,
    "name": "GASOLINERA AGULLENT",
    "lat": 38.828000,
    "lon": -0.560556,
    "addr": "CARRETERA ONTINYENT KM. 1, AGULLENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.329,
    "priceGasolina": 1.369
  },
  {
    "id": 3759,
    "name": "LIBRE",
    "lat": 38.885667,
    "lon": -0.580000,
    "addr": "AUTOVIA VALENCIA/ ALCOY CV 40 KM. 14, AIELO DE MALFERIT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.399,
    "priceGasolina": 1.449
  },
  {
    "id": 11646,
    "name": "BP",
    "lat": 39.449028,
    "lon": -0.460361,
    "addr": "AVENIDA PABLO IGLESIAS, 69, ALAQUAS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.589
  },
  {
    "id": 8959,
    "name": "GALP - AMERICAN PETROL ",
    "lat": 39.448583,
    "lon": -0.472917,
    "addr": "CL. ALADRERS, 16 POLIGONO INDUSTRIAL ELS MOLLONS, ALAQUAS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.529
  },
  {
    "id": 13636,
    "name": "MOLGAS",
    "lat": 39.445944,
    "lon": -0.487417,
    "addr": "CALLE MARIANA PINEDA, 7, ALAQUAS, VALENCIA / VALÈNCIA",
    "priceDiesel": null,
    "priceGasolina": null
  },
  {
    "id": 4124,
    "name": "GALP",
    "lat": 39.456833,
    "lon": -0.467583,
    "addr": "CALLE CUENCA, 59, ALAQUAS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.479,
    "priceGasolina": 1.539
  },
  {
    "id": 12689,
    "name": "ECOIL LEVANTE",
    "lat": 39.455861,
    "lon": -0.472000,
    "addr": "CALLE CUENCA, 95, ALAQUAS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.315,
    "priceGasolina": 1.395
  },
  {
    "id": 13159,
    "name": "BALLENOIL",
    "lat": 39.456694,
    "lon": -0.468472,
    "addr": "CALLE CUENCA, 65, ALAQUAS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.295,
    "priceGasolina": 1.349
  },
  {
    "id": 13421,
    "name": "BENZINA ALAQUAS",
    "lat": 39.447861,
    "lon": -0.469278,
    "addr": "TRAVESSERA BOVALAR, 82, ALAQUAS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.305,
    "priceGasolina": 1.385
  },
  {
    "id": 14308,
    "name": "GASOLBEN",
    "lat": 38.836833,
    "lon": -0.524056,
    "addr": "AVENIDA JOSEP GINER I MARCO DE, 2, ALBAIDA, VALENCIA / VALÈNCIA",
    "priceDiesel": null,
    "priceGasolina": null
  },
  {
    "id": 10545,
    "name": "CEPSA",
    "lat": 38.836222,
    "lon": -0.518056,
    "addr": "N-340 km 818, ALBAIDA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.555,
    "priceGasolina": 1.619
  },
  {
    "id": 13327,
    "name": "PEYMON OIL S.L",
    "lat": 39.390417,
    "lon": -0.406389,
    "addr": "CALLE OCHO, 7, ALBAL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.399
  },
  {
    "id": 15112,
    "name": "GASOLWIN",
    "lat": 39.399778,
    "lon": -0.419750,
    "addr": "CALLE HORT DE MIRALLES, 4, ALBAL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.287,
    "priceGasolina": 1.384
  },
  {
    "id": 10609,
    "name": "CEPSA",
    "lat": 39.392333,
    "lon": -0.407306,
    "addr": "AVENIDA PADRE CARLOS FERRIS, 109, ALBAL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.529,
    "priceGasolina": 1.577
  },
  {
    "id": 16133,
    "name": "PETROPRIX",
    "lat": 39.388528,
    "lon": -0.399083,
    "addr": "CALLE RIU XUQUER, 38, ALBAL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.269,
    "priceGasolina": 1.389
  },
  {
    "id": 12895,
    "name": "LOWCOST24H",
    "lat": 39.392111,
    "lon": -0.407750,
    "addr": "AVENIDA PADRE CARLOS FERRIS, 11, ALBAL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.269,
    "priceGasolina": 1.389
  },
  {
    "id": 1875,
    "name": "E.S.+AGRICOLA+S.C.J.+DE+ALBAL%2C+C.V.",
    "lat": 39.396028,
    "lon": -0.419278,
    "addr": "TRAVESSIA CAMI DE LA FOIA, S/N, ALBAL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.269,
    "priceGasolina": 1.369
  },
  {
    "id": 12923,
    "name": "BALLENOIL",
    "lat": 39.389000,
    "lon": -0.409583,
    "addr": "CALLE UE3-SECTOR2.A3, 1, ALBAL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.269,
    "priceGasolina": 1.389
  },
  {
    "id": 3789,
    "name": "STARMA",
    "lat": 39.203167,
    "lon": -0.391306,
    "addr": "CALLE VIA SUCRONENSE, S/N, ALBALAT DE LA RIBERA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.365,
    "priceGasolina": 1.435
  },
  {
    "id": 3940,
    "name": "REPSOL",
    "lat": 39.530194,
    "lon": -0.313083,
    "addr": "CR N-221, 7,3, ALBALAT DELS SORELLS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.489,
    "priceGasolina": 1.569
  },
  {
    "id": 4064,
    "name": "MOEVE",
    "lat": 39.131444,
    "lon": -0.522278,
    "addr": "CARRETERA A-35 KM. 670,9, ALBERIC, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.549
  },
  {
    "id": 8539,
    "name": "EXOIL ALBERIC",
    "lat": 39.119222,
    "lon": -0.528528,
    "addr": "CALLE TOUS, S/N, ALBERIC, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.359,
    "priceGasolina": 1.399
  },
  {
    "id": 4050,
    "name": "CEPSA",
    "lat": 39.089806,
    "lon": -0.537639,
    "addr": "CARRETERA A-35 KM. 655,6, ALBERIC, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.449,
    "priceGasolina": 1.517
  },
  {
    "id": 9616,
    "name": "REPSOL",
    "lat": 39.129667,
    "lon": -0.508139,
    "addr": "CARRETERA CV.550 CTRA. ALBERIC-ALZIRA KM. 1,4, ALBERIC, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.599
  },
  {
    "id": 3957,
    "name": "BP BERTA",
    "lat": 39.106722,
    "lon": -0.526167,
    "addr": "CARRETERA CR N-340 BARCELONA-CADIZ KM 861 KM. 841, ALBERIC, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.489,
    "priceGasolina": 1.569
  },
  {
    "id": 10509,
    "name": "ELS GAFARRONS",
    "lat": 39.121278,
    "lon": -0.517667,
    "addr": "CARRETERA CARCAGENTE KM. 12, ALBERIC, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.399,
    "priceGasolina": 1.469
  },
  {
    "id": 3835,
    "name": "REPSOL",
    "lat": 39.394194,
    "lon": -0.782861,
    "addr": "CARRETERA BUÑOL-CORTE DE PALLAS KM 4.9 KM. 490, ALBORACHE, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.469,
    "priceGasolina": 1.559
  },
  {
    "id": 3770,
    "name": "REPSOL",
    "lat": 39.500222,
    "lon": -0.346000,
    "addr": "CALLE 7, S/N, ALBORAYA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.479,
    "priceGasolina": 1.589
  },
  {
    "id": 4131,
    "name": "ALCAMPO S.A.",
    "lat": 39.504528,
    "lon": -0.324472,
    "addr": "C.C.ALCAMPO km A-7 SAL 2, ALBORAYA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.359
  },
  {
    "id": 3895,
    "name": "REPSOL",
    "lat": 39.501778,
    "lon": -0.356611,
    "addr": "CARRETERA ALBORAYA - TAVERNES KM. 1,7, ALBORAYA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.489,
    "priceGasolina": 1.589
  },
  {
    "id": 12959,
    "name": "BZ ALBORAYA",
    "lat": 39.502056,
    "lon": -0.345333,
    "addr": "CALLE CERAMISTES, 1, ALBORAYA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.369
  },
  {
    "id": 8366,
    "name": "GASOLINERA ES",
    "lat": 39.510167,
    "lon": -0.332389,
    "addr": "CARRETERA VV-7002 KM. 4,2, ALBORAYA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.379,
    "priceGasolina": 1.427
  },
  {
    "id": 4091,
    "name": "REPSOL",
    "lat": 39.485222,
    "lon": -0.329472,
    "addr": "CL PARTIDA DE VERA,98, ALBORAYA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.599
  },
  {
    "id": 3831,
    "name": "REPSOL",
    "lat": 39.536889,
    "lon": -0.309556,
    "addr": "AVENIDA MEDITERRANEO, 12, ALBUIXECH, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.489,
    "priceGasolina": 1.569
  },
  {
    "id": 3997,
    "name": "SHELL",
    "lat": 39.539472,
    "lon": -0.306528,
    "addr": "AVINGUDA MEDITERRÁNEO, 8, ALBUIXECH, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.319,
    "priceGasolina": 1.379
  },
  {
    "id": 9333,
    "name": "AGRICOLA SAN JOSE ALCASSER COOP.V.",
    "lat": 39.374000,
    "lon": -0.446583,
    "addr": "AVENIDA TORRENT, S/N, ALCASSER, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.379
  },
  {
    "id": 3864,
    "name": "CEPSA",
    "lat": 39.366917,
    "lon": -0.434000,
    "addr": "AVINGUDA ANTIC REGNE DE VALENCIA, , ALCASSER, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.579
  },
  {
    "id": 3830,
    "name": "CEPSA",
    "lat": 39.366972,
    "lon": -0.434000,
    "addr": "V-3065 km 25, ALCASSER, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.389
  },
  {
    "id": 12593,
    "name": "BALLENOIL",
    "lat": 39.364056,
    "lon": -0.439000,
    "addr": "CARRER DELS FUSTERS, 8, ALCASSER, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.280,
    "priceGasolina": 1.370
  },
  {
    "id": 1913,
    "name": "PLENERGY",
    "lat": 39.198889,
    "lon": -0.504278,
    "addr": "AVENIDA ANTONIO ALMELA, 1, ALCUDIA (L'), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.265,
    "priceGasolina": 1.355
  },
  {
    "id": 12939,
    "name": "CAMPSA EXPRESS",
    "lat": 39.196111,
    "lon": -0.498889,
    "addr": "CALLE REPUBLICA ARGENTINA, S/N, ALCUDIA (L'), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.265,
    "priceGasolina": 1.345
  },
  {
    "id": 1926,
    "name": "CANSO+CARBURANTS",
    "lat": 39.192198,
    "lon": -0.511581,
    "addr": "AVDA. COOP. AGRÍCOLA VIRGEN DEL ORETO, 2, ALCUDIA (L'), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.279,
    "priceGasolina": 1.369
  },
  {
    "id": 3761,
    "name": "PLENERGY",
    "lat": 39.190306,
    "lon": -0.509139,
    "addr": "AVENIDA MONTORTAL, S/N, ALCUDIA (L'), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.255,
    "priceGasolina": 1.345
  },
  {
    "id": 12323,
    "name": "AZEROIL",
    "lat": 39.203333,
    "lon": -0.501944,
    "addr": "AVENIDA COMTE SERRALLO, 26, ALCUDIA (L'), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.387,
    "priceGasolina": 1.499
  },
  {
    "id": 11164,
    "name": "NARANJA",
    "lat": 39.185889,
    "lon": -0.509083,
    "addr": "CALLE TEIXIDORS, S/N, ALCUDIA (L'), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.225,
    "priceGasolina": 1.315
  },
  {
    "id": 13039,
    "name": "EL CANARI",
    "lat": 38.968556,
    "lon": -0.613278,
    "addr": "VIAL LA COSTERA, 20, ALCUDIA DE CRESPINS (L'), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.319,
    "priceGasolina": 1.389
  },
  {
    "id": 3798,
    "name": "REPSOL",
    "lat": 38.974333,
    "lon": -0.592528,
    "addr": "AVENIDA CASTILLA, 6, ALCUDIA DE CRESPINS (L'), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.489,
    "priceGasolina": 1.559
  },
  {
    "id": 12321,
    "name": "PETROMAX DE LEVANTE",
    "lat": 39.475306,
    "lon": -0.454444,
    "addr": "CALLE SOLIDARITAT, 28, ALDAIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.379
  },
  {
    "id": 13455,
    "name": "BALLENOIL",
    "lat": 39.470389,
    "lon": -0.463583,
    "addr": "CALLE MIGUEL HERNANDEZ, 35, ALDAIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.295,
    "priceGasolina": 1.349
  },
  {
    "id": 15988,
    "name": "PLENERGY",
    "lat": 39.466000,
    "lon": -0.469500,
    "addr": "CAMI DE LA LLOMA, 2, ALDAIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.295,
    "priceGasolina": 1.349
  },
  {
    "id": 3777,
    "name": "ALCAMPO, S.A.",
    "lat": 39.470722,
    "lon": -0.484833,
    "addr": "ALCAMPO  HIPERMERCADO  (C.C. BONAIRE) CTRA.  N-III KM. 345, ALDAIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.277,
    "priceGasolina": 1.341
  },
  {
    "id": 4084,
    "name": "REPSOL",
    "lat": 39.471306,
    "lon": -0.465361,
    "addr": "CALLE MONTCABRER, 1, ALDAIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.589
  },
  {
    "id": 12456,
    "name": "GASOLWIN",
    "lat": 39.464472,
    "lon": -0.441139,
    "addr": "CALLE RIU XUQUER, 58, ALDAIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.295,
    "priceGasolina": 1.359
  },
  {
    "id": 13260,
    "name": "FULL & GO",
    "lat": 39.463917,
    "lon": -0.440944,
    "addr": "CALLE PARTIDA DE ZAMARRA, 13, ALDAIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.295,
    "priceGasolina": 1.359
  },
  {
    "id": 3898,
    "name": "REPSOL",
    "lat": 39.469528,
    "lon": -0.458472,
    "addr": "CL COLAORS - SAN ONOFRE, S.N., ALDAIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.609
  },
  {
    "id": 11595,
    "name": "GALP",
    "lat": 39.413333,
    "lon": -0.379222,
    "addr": "CALLE RABISANCHO, 21, ALFAFAR, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.294,
    "priceGasolina": 1.389
  },
  {
    "id": 3771,
    "name": "CARREFOUR",
    "lat": 39.420361,
    "lon": -0.378917,
    "addr": "AVENIDA DE LA ALBUFERA, S/N, ALFAFAR, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.399,
    "priceGasolina": 1.469
  },
  {
    "id": 4128,
    "name": "GASOLINERA ALFAFAR",
    "lat": 39.415528,
    "lon": -0.398056,
    "addr": "Pgno. nº 3 - Parcela H-11, ALFAFAR, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.234,
    "priceGasolina": 1.329
  },
  {
    "id": 3852,
    "name": "REPSOL",
    "lat": 39.421472,
    "lon": -0.379056,
    "addr": "AVENIDA ALBUFERA, 66, ALFAFAR, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.589
  },
  {
    "id": 3871,
    "name": "PLENERGY",
    "lat": 39.423222,
    "lon": -0.388056,
    "addr": "AVENIDA ALBUFERA, 9, ALFAFAR, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.269,
    "priceGasolina": 1.389
  },
  {
    "id": 4078,
    "name": "REPSOL",
    "lat": 39.410389,
    "lon": -0.380917,
    "addr": "CR N-332, 282, ALFAFAR, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.529,
    "priceGasolina": 1.599
  },
  {
    "id": 13793,
    "name": "VCC ALFAFAR",
    "lat": 39.417556,
    "lon": -0.382056,
    "addr": "CALLE DOCTOR VENTURA ALABAU, 1, ALFAFAR, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.233,
    "priceGasolina": 1.463
  },
  {
    "id": 13942,
    "name": "DUROIL",
    "lat": 39.549750,
    "lon": -0.384944,
    "addr": "CALLE CRUILLES, 4, ALFARA DEL PATRIARCA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.329,
    "priceGasolina": 1.429
  },
  {
    "id": 3930,
    "name": "BP ALGEMESI II - LA CALANDRIA",
    "lat": 39.192750,
    "lon": -0.429611,
    "addr": "AVENIDA PAIS VALENCIA, 144, ALGEMESI, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.479,
    "priceGasolina": 1.549
  },
  {
    "id": 3901,
    "name": "REPSOL",
    "lat": 39.220694,
    "lon": -0.421806,
    "addr": "CR CV-42, 7, ALGEMESI, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.549
  },
  {
    "id": 13004,
    "name": "BALLENOIL",
    "lat": 39.198333,
    "lon": -0.433583,
    "addr": "CALLE VALENCIA, 206, ALGEMESI, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.289,
    "priceGasolina": 1.369
  },
  {
    "id": 1930,
    "name": "COPAL LOGISTICA",
    "lat": 39.198750,
    "lon": -0.444444,
    "addr": "CALLE COPAL, , ALGEMESI, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.289,
    "priceGasolina": 1.369
  },
  {
    "id": 13212,
    "name": "OIL CITY",
    "lat": 39.199028,
    "lon": -0.434528,
    "addr": "CALLE RONDA DEL CALVARI, 73, ALGEMESI, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.369
  },
  {
    "id": 3920,
    "name": "BP ALGEMESI I - SAN CRISTOBAL",
    "lat": 39.191250,
    "lon": -0.441056,
    "addr": "CALLE RONDA DE ALZIRA, 15, ALGEMESI, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.479,
    "priceGasolina": 1.549
  },
  {
    "id": 9399,
    "name": "COOP EL PORVENIR",
    "lat": 39.748917,
    "lon": -0.366000,
    "addr": "AVENIDA VALENCIA, 32, ALGIMIA DE ALFARA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.399
  },
  {
    "id": 1919,
    "name": "COAGRI",
    "lat": 39.261944,
    "lon": -0.464556,
    "addr": "CALLE TRULLAS, S/N, ALGINET, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.349,
    "priceGasolina": 1.489
  },
  {
    "id": 12725,
    "name": "VCC ALGINET",
    "lat": 39.271389,
    "lon": -0.464639,
    "addr": "CALLE CENSAL DEL, 17, ALGINET, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.297,
    "priceGasolina": 1.497
  },
  {
    "id": 8987,
    "name": "PETROLEOS CN-340",
    "lat": 39.261222,
    "lon": -0.460972,
    "addr": "CALLE TRULLAS, S/N, ALGINET, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.389,
    "priceGasolina": 1.499
  },
  {
    "id": 3877,
    "name": "CRIEL",
    "lat": 39.267306,
    "lon": -0.451583,
    "addr": "POLIGONO NORTE, 1, ALGINET, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.369,
    "priceGasolina": 1.509
  },
  {
    "id": 1928,
    "name": "S2",
    "lat": 39.510472,
    "lon": -0.359528,
    "addr": "AVENIDA BLASCO IBAÑEZ, 1, ALMASSERA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.349,
    "priceGasolina": 1.399
  },
  {
    "id": 3866,
    "name": "REPSOL",
    "lat": 38.922667,
    "lon": -0.269444,
    "addr": "AUTOVIA CV-60 KM. 29, ALMISERA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.599
  },
  {
    "id": 13819,
    "name": "BALLENOIL",
    "lat": 38.949389,
    "lon": -0.180333,
    "addr": "CALLE DELS PINTORS, 5, ALMOINES, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.211,
    "priceGasolina": 1.321
  },
  {
    "id": 11447,
    "name": "COAGAL",
    "lat": 39.307778,
    "lon": -0.418611,
    "addr": "POLIGONO PG I. JUAN CARLOS I, C/TRAMUNTANA, 7, ALMUSSAFES, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.309,
    "priceGasolina": 1.375
  },
  {
    "id": 14201,
    "name": "CCOOPERATIVA DE ALPUENTE",
    "lat": 39.887889,
    "lon": -1.020000,
    "addr": "POLIGONO PARCELAS 281 Y 283, 281/283, ALPUENTE, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.429,
    "priceGasolina": null
  },
  {
    "id": 3782,
    "name": "Q8",
    "lat": 38.936000,
    "lon": -0.148778,
    "addr": "CAMINO CAMINO VIEJO DE OLIVA S/N POL.IND HORT DE LLORET, , ALQUERIA DE LA COMTESSA (L'), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.429,
    "priceGasolina": 1.559
  },
  {
    "id": 15467,
    "name": "AUTOIL",
    "lat": 38.938194,
    "lon": -0.149194,
    "addr": "CARRETERA CARRETERA PILES N5 KM.5 KM. 5, ALQUERIA DE LA COMTESSA (L'), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.219,
    "priceGasolina": 1.329
  },
  {
    "id": 16248,
    "name": "BALLENOIL",
    "lat": 38.938917,
    "lon": -0.150778,
    "addr": "POLIGONO P.I.SECTOR 3-4, C. TARONGERS, PARCELA 8, S/N, ALQUERIA DE LA COMTESSA (L'), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.211,
    "priceGasolina": 1.321
  },
  {
    "id": 3932,
    "name": "REPSOL",
    "lat": 38.938806,
    "lon": -0.151194,
    "addr": "CR N-332 218, ALQUERIA DE LA COMTESSA (L'), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.599
  },
  {
    "id": 12963,
    "name": "BALLENOIL",
    "lat": 39.160389,
    "lon": -0.431167,
    "addr": "CALLE PROYECTO, 14, ALZIRA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.229,
    "priceGasolina": 1.309
  },
  {
    "id": 12948,
    "name": "SUMINISTROS MAZO",
    "lat": 39.163583,
    "lon": -0.424417,
    "addr": "AVENIDA LLIBERTAT, 12, ALZIRA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.229,
    "priceGasolina": 1.309
  },
  {
    "id": 12742,
    "name": "MASOIL",
    "lat": 39.144500,
    "lon": -0.427889,
    "addr": "CALLE GANDIA, 24, ALZIRA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.399,
    "priceGasolina": 1.469
  },
  {
    "id": 3774,
    "name": "CARREFOUR",
    "lat": 39.162306,
    "lon": -0.429861,
    "addr": "CARRETERA DE ALBALAT, SN KM. , ALZIRA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.329,
    "priceGasolina": 1.419
  },
  {
    "id": 12964,
    "name": "LOW COST ALZIRA",
    "lat": 39.165222,
    "lon": -0.424583,
    "addr": "POLIGONO CARRETERA ALBALAT, 93, ALZIRA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.229,
    "priceGasolina": 1.309
  },
  {
    "id": 4035,
    "name": "PLENERGY",
    "lat": 39.158750,
    "lon": -0.429667,
    "addr": "PLAZA PARROCO VILAR, S/N, ALZIRA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.229,
    "priceGasolina": 1.309
  },
  {
    "id": 3804,
    "name": "PETRONOR",
    "lat": 39.161917,
    "lon": -0.445917,
    "addr": "CARRETERA CC - 3320 KM. 22,4, ALZIRA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.569
  },
  {
    "id": 15955,
    "name": "SUMINISTROS MAZO",
    "lat": 39.176528,
    "lon": -0.456056,
    "addr": "POLIGONO AVINGUDA DELS SERRADORS S/N, S/N, ALZIRA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.229,
    "priceGasolina": null
  },
  {
    "id": 3799,
    "name": "REPSOL",
    "lat": 39.140778,
    "lon": -0.424806,
    "addr": "CARRETERA CC-3322 KM. 19,65, ALZIRA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.569
  },
  {
    "id": 10696,
    "name": "COOP. SANT BERNAT",
    "lat": 39.160250,
    "lon": -0.446722,
    "addr": "POLIGONO CALLE SOGUERS, 9, ALZIRA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.269,
    "priceGasolina": null
  },
  {
    "id": 1904,
    "name": "ALZICOOP CARBURANTS",
    "lat": 39.141611,
    "lon": -0.439472,
    "addr": "ALZIRA/CARCAIXENT km 0.400, ALZIRA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.338,
    "priceGasolina": 1.398
  },
  {
    "id": 15735,
    "name": "PLENERGY",
    "lat": 39.161389,
    "lon": -0.430139,
    "addr": "AVENIDA VOLUNTAT POPULAR, 1, ALZIRA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.229,
    "priceGasolina": 1.309
  },
  {
    "id": 4007,
    "name": "ANNA",
    "lat": 39.013556,
    "lon": -0.646083,
    "addr": "CARRETERA 580 KM. 2, ANNA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.399,
    "priceGasolina": 1.459
  },
  {
    "id": 16030,
    "name": "COOPERATIVA SAN MARCOS",
    "lat": 39.922833,
    "lon": -1.130472,
    "addr": "CALLE BODEGA, 6, ARAS DE LOS OLMOS, VALENCIA / VALÈNCIA",
    "priceDiesel": null,
    "priceGasolina": null
  },
  {
    "id": 12282,
    "name": "INFINITY OIL",
    "lat": 38.838667,
    "lon": -0.496167,
    "addr": "CARRETERA CV618 KM. 1,2, ATZENETA D'ALBAIDA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.429,
    "priceGasolina": 1.529
  },
  {
    "id": 1922,
    "name": "LA AYORENSE CARBURANTES",
    "lat": 39.055556,
    "lon": -1.056167,
    "addr": "CALLE FUENTEZUELA, 45, AYORA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.308,
    "priceGasolina": 1.378
  },
  {
    "id": 4021,
    "name": "REPSOL",
    "lat": 39.059722,
    "lon": -1.053306,
    "addr": "TRAVESÍA VIRGEN DEL ROSARIO, S/N, AYORA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.549
  },
  {
    "id": 8174,
    "name": "CARBURANTES Y SERVICIOS AYORA SL",
    "lat": 39.051250,
    "lon": -1.046806,
    "addr": "POLIGONO CALLE 3 PAR 32 36, , AYORA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.379
  },
  {
    "id": 3793,
    "name": "PETROMAR",
    "lat": 39.021444,
    "lon": -0.426361,
    "addr": "CARRETERA XATIVA KM. 12,06, BARXETA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.339,
    "priceGasolina": 1.409
  },
  {
    "id": 15916,
    "name": "PLENERGY",
    "lat": 38.950028,
    "lon": -0.165639,
    "addr": "CAMI VELL DE GANDIA, 32, BELLREGUARD POBLE, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.211,
    "priceGasolina": 1.321
  },
  {
    "id": 4118,
    "name": "REPSOL",
    "lat": 38.949389,
    "lon": -0.165000,
    "addr": "AVENIDA ALICANTE, 143, BELLREGUARD POBLE, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.609
  },
  {
    "id": 12269,
    "name": "DUROIL",
    "lat": 39.599639,
    "lon": -0.582833,
    "addr": "CALLE FRAY LUIS AMIGÓ, 37, BENAGUASIL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.289,
    "priceGasolina": 1.359
  },
  {
    "id": 9751,
    "name": "RURAL SAN VICENTE FERRER",
    "lat": 39.586667,
    "lon": -0.588889,
    "addr": "CRUCE CALLES COOPERATIVA Y JUAN SUBIELA, BENAGUASIL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.289,
    "priceGasolina": 1.359
  },
  {
    "id": 13632,
    "name": "LOWCOST BENAGUACIL",
    "lat": 39.599361,
    "lon": -0.582667,
    "addr": "CALLE FRAY LUIS AMIGO, 38, BENAGUASIL, VALENCIA / VALÈNCIA",
    "priceDiesel": null,
    "priceGasolina": 1.359
  },
  {
    "id": 3896,
    "name": "REPSOL",
    "lat": 39.599472,
    "lon": -0.582583,
    "addr": "CALLE FRAY LUIS AMIGO, S/N, BENAGUASIL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.569
  },
  {
    "id": 9444,
    "name": "GALP",
    "lat": 39.059528,
    "lon": -0.544500,
    "addr": "AUTOVIA A7 KM. 389,80, BENEIXIDA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.319,
    "priceGasolina": 1.399
  },
  {
    "id": 8072,
    "name": "E.S. BENETUSER",
    "lat": 39.421389,
    "lon": -0.396389,
    "addr": "AVENIDA CAMI NOU, 110, BENETUSSER, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.398,
    "priceGasolina": 1.428
  },
  {
    "id": 3983,
    "name": "BENIARJO",
    "lat": 38.934083,
    "lon": -0.183389,
    "addr": "CARRETERA VP-1012 KM. 4,05, BENIARJO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.389
  },
  {
    "id": 3988,
    "name": "GALP",
    "lat": 39.280444,
    "lon": -0.415306,
    "addr": "CARRETERA CV 40 KM. 36,35, BENIFAIO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.444,
    "priceGasolina": 1.534
  },
  {
    "id": 3762,
    "name": "BP",
    "lat": 39.288806,
    "lon": -0.420694,
    "addr": "CALLE ALMUSSAFES, 15, BENIFAIO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.589
  },
  {
    "id": 3987,
    "name": "GALP",
    "lat": 39.280639,
    "lon": -0.415028,
    "addr": "CARRETERA CV-42 KM. 14,50, BENIFAIO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.369,
    "priceGasolina": 1.444
  },
  {
    "id": 3922,
    "name": "AUTOIL BENIFAIÓ",
    "lat": 39.288000,
    "lon": -0.432000,
    "addr": "AV JAIME I  S/N, BENIFAIO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.417,
    "priceGasolina": 1.467
  },
  {
    "id": 8173,
    "name": "SAT BEATA INES",
    "lat": 38.940389,
    "lon": -0.445306,
    "addr": "AVENIDA ALBAIDA, S/N, BENIGANIM, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.309,
    "priceGasolina": 1.367
  },
  {
    "id": 11954,
    "name": "GASOLBEN",
    "lat": 38.938861,
    "lon": -0.447000,
    "addr": "CALLE CREMADES, 17, BENIGANIM, VALENCIA / VALÈNCIA",
    "priceDiesel": null,
    "priceGasolina": null
  },
  {
    "id": 4061,
    "name": "CAMPSA EXPRESS",
    "lat": 38.952000,
    "lon": -0.439556,
    "addr": "CARRETERA VP-1022 KM. 2,2, BENIGANIM, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.309,
    "priceGasolina": 1.365
  },
  {
    "id": 1871,
    "name": "CANSO CARBUANTES BENIMODO",
    "lat": 39.211500,
    "lon": -0.529944,
    "addr": "CAMI VELL D'ALBERIC, S/N, BENIMODO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.279,
    "priceGasolina": 1.369
  },
  {
    "id": 4071,
    "name": "REPSOL",
    "lat": 39.378389,
    "lon": -0.414056,
    "addr": "CARRETERA REAL DE MADRID SUR KM. 18, BENIPARRELL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.589
  },
  {
    "id": 8541,
    "name": "SHELL",
    "lat": 39.386694,
    "lon": -0.410583,
    "addr": "CARRETERA V: 302 KM. 233,84, BENIPARRELL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.589
  },
  {
    "id": 1932,
    "name": "COOPERATIVA DE BENISANO",
    "lat": 39.608750,
    "lon": -0.575583,
    "addr": "POLIGONO ELS PEDREGALS, S/N, BENISANO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.255,
    "priceGasolina": 1.329
  },
  {
    "id": 14039,
    "name": "MULTIMARCA COMBUSTIBLES",
    "lat": 39.611222,
    "lon": -0.572583,
    "addr": "CARRETERA VALENCIA - ADEMUZ KM. 22, BENISANO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.369
  },
  {
    "id": 11451,
    "name": "BP BETERA",
    "lat": 39.584833,
    "lon": -0.468861,
    "addr": "CARRETERA CV-336 KM. 4, BETERA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.579
  },
  {
    "id": 1917,
    "name": "CENTRE LA VEREDA",
    "lat": 39.596417,
    "lon": -0.468028,
    "addr": "CAMINO ALCUBLAS S/N, BETERA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.349,
    "priceGasolina": 1.409
  },
  {
    "id": 8542,
    "name": "E.S. SHELL BETERA",
    "lat": 39.582889,
    "lon": -0.469500,
    "addr": "CARRETERA CTRA.SAN ANTONIO DE BENAGEBER-BETERA PK.3,480 KM. 3,480, BETERA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.477,
    "priceGasolina": 1.547
  },
  {
    "id": 1877,
    "name": "VC ENERGIA",
    "lat": 39.587722,
    "lon": -0.450056,
    "addr": "CARRETERA BURJASOT-TORRES TORRES KM. 10,4, BETERA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.349,
    "priceGasolina": 1.389
  },
  {
    "id": 13015,
    "name": "GASEXPRESS",
    "lat": 39.574389,
    "lon": -0.484083,
    "addr": "CALLE TITETA, 1, BARO (EL), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.369,
    "priceGasolina": 1.489
  },
  {
    "id": 3797,
    "name": "MOEVE",
    "lat": 38.761667,
    "lon": -0.612972,
    "addr": "CARRETERA CV-81 KM. 14,3, BOCAIRENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.469,
    "priceGasolina": 1.569
  },
  {
    "id": 3753,
    "name": "BP",
    "lat": 38.736056,
    "lon": -0.661167,
    "addr": "CARRETERA CV-81 KM. 19,5, BOCAIRENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.479,
    "priceGasolina": 1.569
  },
  {
    "id": 1923,
    "name": "(SIN RÓTULO)",
    "lat": 39.609083,
    "lon": -0.773389,
    "addr": "CALLE CRISTOBAL MESEGUER, 12, BUGARRA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.329,
    "priceGasolina": 1.439
  },
  {
    "id": 13118,
    "name": "BENZINA",
    "lat": 39.429056,
    "lon": -0.781944,
    "addr": "CALLE ISLAS BALEARES, 2, BUÑOL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.325,
    "priceGasolina": 1.395
  },
  {
    "id": 3840,
    "name": "REPSOL",
    "lat": 39.430472,
    "lon": -0.777972,
    "addr": " CARR VP-3031, 1, , BUÑOL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.539,
    "priceGasolina": 1.609
  },
  {
    "id": 3841,
    "name": "REPSOL",
    "lat": 39.444778,
    "lon": -0.754528,
    "addr": "AT A-3, 322, BUÑOL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.529,
    "priceGasolina": 1.599
  },
  {
    "id": 4123,
    "name": "GALP",
    "lat": 39.500111,
    "lon": -0.401167,
    "addr": "CALLE DE VALENCIA, 4, BURJASSOT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.449,
    "priceGasolina": 1.539
  },
  {
    "id": 3851,
    "name": "REPSOL",
    "lat": 39.501167,
    "lon": -0.405694,
    "addr": "CAMINO PONT TRENCAT, S/N, BURJASSOT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.599
  },
  {
    "id": 13391,
    "name": "PETROPRIX",
    "lat": 39.501111,
    "lon": -0.412167,
    "addr": "AVENIDA AVD ILUSTRACION 2(1),AR TERCIARIO ADEMUZ, SN, BURJASSOT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.329,
    "priceGasolina": 1.389
  },
  {
    "id": 4038,
    "name": "REPSOL",
    "lat": 39.651556,
    "lon": -1.404056,
    "addr": "CR VL-502  DE MIRA, 1,1, CAMPORROBLES, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.549
  },
  {
    "id": 3784,
    "name": "REPSOL",
    "lat": 38.959000,
    "lon": -0.588222,
    "addr": "AVENIDA CORTES VALENCIANAS, S/N, CANALS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.479,
    "priceGasolina": 1.549
  },
  {
    "id": 3822,
    "name": "MOEVE",
    "lat": 38.941500,
    "lon": -0.563639,
    "addr": "CARRETERA A7 KM. 406, CANALS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.539,
    "priceGasolina": 1.599
  },
  {
    "id": 4069,
    "name": "REPSOL",
    "lat": 38.975861,
    "lon": -0.578806,
    "addr": "CARRETERA VV-2041 KM. 0,80, CANALS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.489,
    "priceGasolina": 1.549
  },
  {
    "id": 3969,
    "name": "AVIA",
    "lat": 39.678972,
    "lon": -0.216972,
    "addr": "AVENIDA DEL MEDITERRANEO, S/N, CANET D'EN BERENGUER, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.469,
    "priceGasolina": 1.539
  },
  {
    "id": 4003,
    "name": "REPSOL",
    "lat": 39.679778,
    "lon": -0.207611,
    "addr": "AVENIDA JAIME I, 6, CANET D'EN BERENGUER, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.489,
    "priceGasolina": 1.559
  },
  {
    "id": 4082,
    "name": "BP",
    "lat": 39.125111,
    "lon": -0.449472,
    "addr": "CALLE JOSE VIDAL CANET, 7, CARCAIXENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.540,
    "priceGasolina": 1.610
  },
  {
    "id": 3908,
    "name": "REPSOL",
    "lat": 39.126389,
    "lon": -0.449639,
    "addr": "CALLE SANTA BARBARA, 1, CARCAIXENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.559,
    "priceGasolina": 1.633
  },
  {
    "id": 10997,
    "name": " AGRICAR",
    "lat": 39.115528,
    "lon": -0.455028,
    "addr": "CALLE EMILIO DONAT, S/N, CARCAIXENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.295,
    "priceGasolina": 1.375
  },
  {
    "id": 12730,
    "name": "BALLENOIL",
    "lat": 39.127056,
    "lon": -0.442472,
    "addr": "CALLE VICTOR OROVAL I TOMAS, 7, CARCAIXENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.229,
    "priceGasolina": 1.309
  },
  {
    "id": 4002,
    "name": "PETROPRIX",
    "lat": 39.130389,
    "lon": -0.448944,
    "addr": "CARRETERA ALZIRA-CARCAIXENT CV-41 KM. 1,930, CARCAIXENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.229,
    "priceGasolina": 1.309
  },
  {
    "id": 10530,
    "name": "VALCARCE",
    "lat": 39.233472,
    "lon": -0.489417,
    "addr": "CALLE TRAMUNTANA, 11, CARLET, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.469,
    "priceGasolina": 1.519
  },
  {
    "id": 4113,
    "name": "E.S. LA PONDEROSA",
    "lat": 39.228000,
    "lon": -0.514278,
    "addr": "CARRETERA CRUZ NEGRA S/N KM. 0, CARLET, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.359
  },
  {
    "id": 11656,
    "name": "COOPCARLET",
    "lat": 39.228000,
    "lon": -0.512806,
    "addr": "CARRETERA CREU NEGRA KM. 10, CARLET, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.359
  },
  {
    "id": 4117,
    "name": "BP LA REINA CARLET",
    "lat": 39.227528,
    "lon": -0.487639,
    "addr": "N-340 P.I. La Reina km 875,700, CARLET, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.539,
    "priceGasolina": 1.619
  },
  {
    "id": 12771,
    "name": "VCC CARLET",
    "lat": 39.234889,
    "lon": -0.493278,
    "addr": "CARRETERA CREU NEGRA KM. 3, CARLET, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.297,
    "priceGasolina": 1.497
  },
  {
    "id": 15560,
    "name": "PLENERGY",
    "lat": 39.227639,
    "lon": -0.514056,
    "addr": "CARRETERA CREU NEGRA KM. 11, CARLET, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.275,
    "priceGasolina": 1.359
  },
  {
    "id": 4114,
    "name": "E.S. EL CORTIJO",
    "lat": 39.234722,
    "lon": -0.529111,
    "addr": "CALLE VILLANUEVA, 122, CARLET, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.359
  },
  {
    "id": 9970,
    "name": "E.S. AMADO S.L.",
    "lat": 39.697056,
    "lon": -0.712083,
    "addr": "VALENCIA ADEMUZ km 38, CASINOS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.549
  },
  {
    "id": 11002,
    "name": "COOPERATIVA AGRICOLA DE CASINOS",
    "lat": 39.700500,
    "lon": -0.710722,
    "addr": "CL PELAYO Nº8, CASINOS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.378,
    "priceGasolina": null
  },
  {
    "id": 4055,
    "name": " BP BENICADELL",
    "lat": 38.874139,
    "lon": -0.376333,
    "addr": "CL  CAÑI REAL 83, CASTELLO DE RUGAT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.469,
    "priceGasolina": 1.559
  },
  {
    "id": 3826,
    "name": "REPSOL",
    "lat": 40.127028,
    "lon": -1.249028,
    "addr": "CR N-330, 272, MAS DE JACINTO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.455,
    "priceGasolina": 1.549
  },
  {
    "id": 10671,
    "name": "E.S.SANTA BARBARA CAMPSA",
    "lat": 39.272056,
    "lon": -0.574250,
    "addr": "CARRETERA TAVERNES LLIRIA KM.40 KM. , CATADAU, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.479,
    "priceGasolina": 1.569
  },
  {
    "id": 1898,
    "name": "ESTACIO DE SERVICI EL REGAIXO",
    "lat": 39.279111,
    "lon": -0.567194,
    "addr": "CARRETERA CV-5202 KM. 1, CATADAU, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.323,
    "priceGasolina": 1.394
  },
  {
    "id": 4016,
    "name": "BP VILLANUEVA",
    "lat": 39.397083,
    "lon": -0.389861,
    "addr": "AUTOPISTA V31 KM. 253, CATARROJA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.519
  },
  {
    "id": 8367,
    "name": "E.S. HORTETA",
    "lat": 39.410583,
    "lon": -0.407611,
    "addr": "AVENIDA GENERALITAT VALENCIANA, 20, CATARROJA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.549,
    "priceGasolina": 1.609
  },
  {
    "id": 1915,
    "name": "PEYMON OIL S.L",
    "lat": 39.407917,
    "lon": -0.401806,
    "addr": "AVENIDA RAMON Y CAJAL,97, , CATARROJA, VALENCIA / VALÈNCIA",
    "priceDiesel": null,
    "priceGasolina": 1.399
  },
  {
    "id": 1927,
    "name": "PEYMON OIL S.L",
    "lat": 39.402556,
    "lon": -0.392528,
    "addr": "RONDA NORTE INDUSTRIAL, 212, CATARROJA, VALENCIA / VALÈNCIA",
    "priceDiesel": null,
    "priceGasolina": 1.399
  },
  {
    "id": 16242,
    "name": "GAS TRUCK",
    "lat": 39.395306,
    "lon": -0.399639,
    "addr": "CAMINO VELL DE SILLA, 418, CATARROJA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.369
  },
  {
    "id": 12675,
    "name": "VCC CATARROJA ",
    "lat": 39.398333,
    "lon": -0.394389,
    "addr": "CALLE CAMI DEL PORT, 201, CATARROJA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.237,
    "priceGasolina": 1.437
  },
  {
    "id": 12185,
    "name": "STAROIL",
    "lat": 39.550083,
    "lon": -1.283556,
    "addr": "AUTOVIA A-3 KM. 270, CAUDETE DE LAS FUENTES, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.398,
    "priceGasolina": 1.469
  },
  {
    "id": 4094,
    "name": "REPSOL",
    "lat": 39.539694,
    "lon": -1.311667,
    "addr": "CR  A-3 P.K. 266,1 M.D., CAUDETE DE LAS FUENTES, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.599
  },
  {
    "id": 3786,
    "name": "HNOS. FRIGOLS LILA, S.L.",
    "lat": 39.031444,
    "lon": -0.655750,
    "addr": "CR CV-580. P.KM.4.300 (CV-580 km 4,3), CHELLA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.479,
    "priceGasolina": 1.559
  },
  {
    "id": 4049,
    "name": "E.S.CHELVA",
    "lat": 39.749694,
    "lon": -0.992167,
    "addr": "CARRETERA CV-35 KM. 67,5, CHELVA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.359,
    "priceGasolina": 1.459
  },
  {
    "id": 4030,
    "name": "CHESTE AGRARIA",
    "lat": 39.490972,
    "lon": -0.677222,
    "addr": "CR VV-6112, 0,4, CHESTE, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.320,
    "priceGasolina": 1.380
  },
  {
    "id": 11880,
    "name": "CHESTE AGRARIA COOP.V.",
    "lat": 39.488861,
    "lon": -0.687056,
    "addr": "PARTIDA EL BUITRIN, 11, CHESTE, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.320,
    "priceGasolina": 1.380
  },
  {
    "id": 3949,
    "name": "REPSOL",
    "lat": 39.445917,
    "lon": -0.610750,
    "addr": "CARRETERA VALENCIA-GODELLETA KM. 4,1, CHIVA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.579
  },
  {
    "id": 4079,
    "name": "REPSOL",
    "lat": 39.475222,
    "lon": -0.588833,
    "addr": "AT A-3, 337, CHIVA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.529,
    "priceGasolina": 1.599
  },
  {
    "id": 3993,
    "name": "GALP",
    "lat": 39.474500,
    "lon": -0.613222,
    "addr": "CARRETERA CARRETERA N III KM. 322,2, CHIVA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.534,
    "priceGasolina": null
  },
  {
    "id": 16191,
    "name": "BALLENOIL",
    "lat": 39.462222,
    "lon": -0.745528,
    "addr": "CARRETERA MADRID - VALENCIA KM. 72, CHIVA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.319,
    "priceGasolina": 1.380
  },
  {
    "id": 3803,
    "name": "BP CHIVA",
    "lat": 39.469889,
    "lon": -0.708500,
    "addr": "CALLE PROYECTO, 4, CHIVA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.569
  },
  {
    "id": 11890,
    "name": "GALP",
    "lat": 39.472444,
    "lon": -0.644833,
    "addr": "CAMINO REAL, 16, CHIVA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.529,
    "priceGasolina": 1.609
  },
  {
    "id": 12205,
    "name": "LA UNION CHIVANA",
    "lat": 39.472056,
    "lon": -0.722583,
    "addr": "PLAZA ANICETO BLASCO, S/N, CHIVA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.339,
    "priceGasolina": 1.409
  },
  {
    "id": 3825,
    "name": "EXOIL CHIVA",
    "lat": 39.466722,
    "lon": -0.723806,
    "addr": "CALLE RAMON Y CAJAL, 53, CHIVA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.359,
    "priceGasolina": 1.399
  },
  {
    "id": 11001,
    "name": "COOPERATIVA AGRICOLA SANTA BARBARA",
    "lat": 39.647194,
    "lon": -0.885389,
    "addr": "AVENIDA BALNEARIO, S/N, CHULILLA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.369,
    "priceGasolina": 1.439
  },
  {
    "id": 11360,
    "name": "COOPERATIVA DE CORBERA",
    "lat": 39.155972,
    "lon": -0.342917,
    "addr": "POLIGONO GREGAL, 13, CORBERA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.339,
    "priceGasolina": 1.399
  },
  {
    "id": 11604,
    "name": "AYUNTAMIENTO DE CORTES DE PALLÁS",
    "lat": 39.242278,
    "lon": -0.938861,
    "addr": "AVENIDA DR. SANCHEZ URZAIS, 28, CORTES DE PALLAS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.368,
    "priceGasolina": 1.391
  },
  {
    "id": 4108,
    "name": "BP FARO DE CULLERA",
    "lat": 39.173056,
    "lon": -0.261361,
    "addr": "C/ SUECA, 34, CULLERA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.489,
    "priceGasolina": 1.599
  },
  {
    "id": 3758,
    "name": "CARREFOUR",
    "lat": 39.178167,
    "lon": -0.261583,
    "addr": "CARRETERA CULLERA SUECA KM. 1, CULLERA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.379,
    "priceGasolina": 1.489
  },
  {
    "id": 3845,
    "name": "PLENERGY",
    "lat": 39.174611,
    "lon": -0.261500,
    "addr": "CL SUECA, 42 (N-332), CULLERA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.399
  },
  {
    "id": 13141,
    "name": "GASEXPRESS",
    "lat": 39.177833,
    "lon": -0.261639,
    "addr": "CALLE TURIA DEL, 2, CULLERA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.399
  },
  {
    "id": 12966,
    "name": "PEGASOLINA STAR",
    "lat": 39.176444,
    "lon": -0.262500,
    "addr": "CALLE AR PRM-3C/TERCIARIO, 14, CULLERA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.399
  },
  {
    "id": 4067,
    "name": "REPSOL",
    "lat": 39.167444,
    "lon": -0.258833,
    "addr": "CALLE SUECA, 5, CULLERA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.489,
    "priceGasolina": 1.589
  },
  {
    "id": 11497,
    "name": "REPSOL",
    "lat": 39.156111,
    "lon": -0.254167,
    "addr": "CARRER CORBERA, S/N, BULEVAR DEL XUQUER, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.529,
    "priceGasolina": 1.629
  },
  {
    "id": 4051,
    "name": "E.S. DAIMUS",
    "lat": 38.970556,
    "lon": -0.157222,
    "addr": "CARRETERA CALLE OLIVA KM. 2, DAIMUS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.366,
    "priceGasolina": 1.466
  },
  {
    "id": 15935,
    "name": "PLENERGY",
    "lat": 38.971861,
    "lon": -0.157361,
    "addr": "CALLE OLIVA, 4, DAIMUS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.231,
    "priceGasolina": 1.341
  },
  {
    "id": 12887,
    "name": "OPTYME SELF SYSTEM",
    "lat": 39.576306,
    "lon": -0.523972,
    "addr": "CALLE TUEJAR, 22, ELIANA (L'), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.319,
    "priceGasolina": 1.389
  },
  {
    "id": 4039,
    "name": "BP VEGA JUNCAL",
    "lat": 39.556639,
    "lon": -0.512917,
    "addr": "CARRETERA RIBARROJA-S.ANTONIO BENAGEBVER KM. 6, ELIANA (L'), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.579
  },
  {
    "id": 14953,
    "name": "PLENERGY",
    "lat": 39.555167,
    "lon": -0.515944,
    "addr": "CARRETERA DE RIBARROJA KM. 55, ELIANA (L'), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.319,
    "priceGasolina": 1.389
  },
  {
    "id": 4090,
    "name": "REPSOL",
    "lat": 39.559222,
    "lon": -0.505333,
    "addr": "CR VV-6104, 6, ELIANA (L'), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.469,
    "priceGasolina": 1.589
  },
  {
    "id": 3787,
    "name": "REPSOL",
    "lat": 39.572278,
    "lon": -0.520250,
    "addr": "CALLE CAMP.DEL TURIA, S/N, ELIANA (L'), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.479,
    "priceGasolina": 1.589
  },
  {
    "id": 16232,
    "name": "BALLENOIL",
    "lat": 39.555556,
    "lon": -0.515222,
    "addr": "CALLE BURJASSOT, 2, ELIANA (L'), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.269,
    "priceGasolina": 1.335
  },
  {
    "id": 12148,
    "name": "CARREFOUR",
    "lat": 39.576917,
    "lon": -0.530861,
    "addr": "CALLE TUEJAR, 39, ELIANA (L'), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.399,
    "priceGasolina": 1.469
  },
  {
    "id": 12906,
    "name": "GASEXPRESS",
    "lat": 39.574583,
    "lon": -0.520444,
    "addr": "CALLE TUEJAR, S/N, ELIANA (L'), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.319,
    "priceGasolina": 1.389
  },
  {
    "id": 10999,
    "name": "CAMPOENGUERA COOP V",
    "lat": 38.978417,
    "lon": -0.690694,
    "addr": "AVENIDA DIPUTACION, S/N, ENGUERA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.335,
    "priceGasolina": 1.405
  },
  {
    "id": 4023,
    "name": "REPSOL",
    "lat": 38.982000,
    "lon": -0.687639,
    "addr": "AVENIDA CONSTITUCION, 20, ENGUERA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.579
  },
  {
    "id": 1920,
    "name": "SEL",
    "lat": 39.706611,
    "lon": -0.348028,
    "addr": "AVENIDA CAMP DE MORVEDRE, 42, ESTIVELLA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.345,
    "priceGasolina": 1.415
  },
  {
    "id": 3396,
    "name": "AUTOIL FOIOS",
    "lat": 39.539194,
    "lon": -0.349000,
    "addr": "AVENIDA DEL CID, 10, FOIOS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.417,
    "priceGasolina": 1.467
  },
  {
    "id": 15199,
    "name": "GASEXPRESS FOIOS",
    "lat": 39.531528,
    "lon": -0.352556,
    "addr": "CARRETERA ANTIGUA CARRETERA NACIONAL KM. 340, FOIOS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.399
  },
  {
    "id": 1916,
    "name": "PETROMAR",
    "lat": 39.536472,
    "lon": -0.353389,
    "addr": "CALLE HUGO BACHARACH, 10, FOIOS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.419,
    "priceGasolina": 1.479
  },
  {
    "id": 13174,
    "name": "COOP LA VIÑA",
    "lat": 38.809417,
    "lon": -0.883778,
    "addr": "CALLE BARRANCO, S/N, FONT DE LA FIGUERA (LA), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.349,
    "priceGasolina": 1.409
  },
  {
    "id": 11582,
    "name": "SHELL",
    "lat": 38.790028,
    "lon": -0.888806,
    "addr": "CARRETERA N-344 KM. 127, FONT DE LA FIGUERA (LA), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.359,
    "priceGasolina": 1.436
  },
  {
    "id": 12008,
    "name": "BP A35 FUENTE LA HIGUERA",
    "lat": 38.837528,
    "lon": -0.856583,
    "addr": "AUTOVIA A-35 KM. 14,1, FONT DE LA FIGUERA (LA), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.539,
    "priceGasolina": 1.569
  },
  {
    "id": 8544,
    "name": "GALP ",
    "lat": 38.827139,
    "lon": -0.890667,
    "addr": "AUTOVIA A35 KM. 11,000, FONT DE LA FIGUERA (LA), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.519
  },
  {
    "id": 8545,
    "name": "GALP",
    "lat": 38.827917,
    "lon": -0.890583,
    "addr": "AUTOVIA A-35 KM. 11,000, FONT DE LA FIGUERA (LA), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.519
  },
  {
    "id": 4006,
    "name": "LIBRE",
    "lat": 38.919306,
    "lon": -0.167611,
    "addr": "ZONA PARCELA 95, POLIGONO 2, SN, FONT D'EN CARROS (LA), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.339,
    "priceGasolina": 1.439
  },
  {
    "id": 1897,
    "name": "GRUPO CIRUGEDA COLOM SL ",
    "lat": 38.779222,
    "lon": -0.801361,
    "addr": "CV660 km 8, FONTANARS DELS ALFORINS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.279,
    "priceGasolina": 1.379
  },
  {
    "id": 1873,
    "name": "(SIN RÓTULO)",
    "lat": 39.583417,
    "lon": -1.363111,
    "addr": "CALLE PATROCINIO, 27, FUENTERROBLES, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.539,
    "priceGasolina": 1.569
  },
  {
    "id": 3911,
    "name": "CEPSA",
    "lat": 38.964167,
    "lon": -0.173972,
    "addr": "CTRA. DE ALICANTE, 109 (N-332 km 221,6), GANDIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.419,
    "priceGasolina": 1.539
  },
  {
    "id": 13078,
    "name": "GASOLWIN",
    "lat": 38.962278,
    "lon": -0.173056,
    "addr": "AVENIDA ALACANT, 126, GANDIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.254,
    "priceGasolina": 1.359
  },
  {
    "id": 4119,
    "name": "PLENERGY",
    "lat": 38.960667,
    "lon": -0.177556,
    "addr": "CALLE TETUAN, S/N, GANDIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.211,
    "priceGasolina": 1.321
  },
  {
    "id": 3927,
    "name": "CEPSA",
    "lat": 38.983611,
    "lon": -0.185583,
    "addr": "AVENIDA ALCODAR, SN, GANDIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.469,
    "priceGasolina": 1.585
  },
  {
    "id": 3928,
    "name": "CEPSA",
    "lat": 38.983056,
    "lon": -0.184306,
    "addr": "CARRETERA N-332 KM. 224,3, GANDIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.469,
    "priceGasolina": 1.585
  },
  {
    "id": 3773,
    "name": "CARREFOUR",
    "lat": 38.970611,
    "lon": -0.169250,
    "addr": "CARRETERA DE DAIMUZ S/N KM. , GANDIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.369,
    "priceGasolina": 1.499
  },
  {
    "id": 12798,
    "name": "PLENERGY",
    "lat": 38.969750,
    "lon": -0.169333,
    "addr": "CAMINO VELL DE DAIMUS, 12, GANDIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.211,
    "priceGasolina": 1.321
  },
  {
    "id": 14234,
    "name": "SAFOROIL",
    "lat": 38.959028,
    "lon": -0.174056,
    "addr": "AVENIDA BENIETO DE, 3, GANDIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.211,
    "priceGasolina": 1.321
  },
  {
    "id": 15270,
    "name": "UNIGESCO",
    "lat": 38.965417,
    "lon": -0.167306,
    "addr": "POLIGONO 2 CM DELS PARES S/N, 0, GANDIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.409,
    "priceGasolina": null
  },
  {
    "id": 4085,
    "name": "REPSOL VARIANTE GANDIA",
    "lat": 38.968389,
    "lon": -0.202861,
    "addr": "CARRETERA N-332 KM. 224, GANDIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.609
  },
  {
    "id": 15884,
    "name": "BARATOIL",
    "lat": 38.963056,
    "lon": -0.172528,
    "addr": "AVENIDA ALACANT, 111, GANDIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.211,
    "priceGasolina": 1.321
  },
  {
    "id": 4046,
    "name": "REPSOL",
    "lat": 38.971667,
    "lon": -0.181667,
    "addr": "AVENIDA VALENCIA, 23, GANDIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.599
  },
  {
    "id": 3872,
    "name": "REPSOL",
    "lat": 38.957556,
    "lon": -0.189333,
    "addr": "AVINGUDA LA VALL D'ALBAIDA, 55, GANDIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.609
  },
  {
    "id": 14121,
    "name": "VCC GANDIA",
    "lat": 38.984000,
    "lon": -0.164278,
    "addr": "AVENIDA DE LES PLATJETES, 1, GANDIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.317,
    "priceGasolina": 1.497
  },
  {
    "id": 12738,
    "name": "BALLENOIL",
    "lat": 38.965778,
    "lon": -0.174278,
    "addr": "CAMINO VELL DE DAIMUS, 1, GANDIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.211,
    "priceGasolina": 1.321
  },
  {
    "id": 3806,
    "name": "REPSOL",
    "lat": 38.995833,
    "lon": -0.166778,
    "addr": "CR VP-1056, 7, GRAU I PLATJA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.609
  },
  {
    "id": 8365,
    "name": "MOSCARDÓ",
    "lat": 38.989389,
    "lon": -0.161917,
    "addr": " AVENIDA DEL GRAO, 164, , GRAU I PLATJA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.479,
    "priceGasolina": 1.579
  },
  {
    "id": 13299,
    "name": "BP GRAU ",
    "lat": 38.984139,
    "lon": -0.164194,
    "addr": "AVENIDA DEL GRAU S/N, S/N, GRAU I PLATJA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.489,
    "priceGasolina": 1.589
  },
  {
    "id": 9150,
    "name": "GASOLWIN",
    "lat": 38.987667,
    "lon": -0.473194,
    "addr": "POLIGONO POLIGONO INDUSTRIAL, S/N, GENOVES, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.379,
    "priceGasolina": 1.469
  },
  {
    "id": 14175,
    "name": "V.C.",
    "lat": 39.526139,
    "lon": -0.415361,
    "addr": "AVENIDA ESCULTOR ANDRE ALFARO, 2, GODELLA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.349,
    "priceGasolina": 1.399
  },
  {
    "id": 12369,
    "name": "BP OIL GODELLA",
    "lat": 39.525028,
    "lon": -0.424667,
    "addr": "CAMINO CAMARENA PARALELA, 1, GODELLA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.529,
    "priceGasolina": 1.599
  },
  {
    "id": 9380,
    "name": "SHELL",
    "lat": 39.526722,
    "lon": -0.412361,
    "addr": "CALLE FUSTERS, 26, GODELLA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.399,
    "priceGasolina": 1.489
  },
  {
    "id": 1929,
    "name": "(SIN RÓTULO)",
    "lat": 39.427556,
    "lon": -0.682944,
    "addr": "CAMINO CHIVA, S/N, GODELLETA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.319,
    "priceGasolina": 1.390
  },
  {
    "id": 3982,
    "name": "GALP",
    "lat": 39.425028,
    "lon": -0.680722,
    "addr": "CARRETERA DE LA A3 A GODELLETA KM 11,7 KM. 11,7, GODELLETA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.319,
    "priceGasolina": 1.399
  },
  {
    "id": 4115,
    "name": "SERVICOOP +",
    "lat": 39.187750,
    "lon": -0.485028,
    "addr": "AVENIDA DE LA DIPUTACIÓN, 2, , GUADASSUAR, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.279,
    "priceGasolina": 1.369
  },
  {
    "id": 13264,
    "name": "SERVICOOP",
    "lat": 39.180833,
    "lon": -0.476389,
    "addr": "CALLE TABERNES-CHIVA, 13, GUADASSUAR, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.279,
    "priceGasolina": 1.369
  },
  {
    "id": 12903,
    "name": "EL VALLE",
    "lat": 39.186194,
    "lon": -1.076917,
    "addr": "POLIGONO POLIGONO INDUSTRIAL EL CERRO, 1, JALANCE, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.319,
    "priceGasolina": 1.388
  },
  {
    "id": 12430,
    "name": "E.S. SAN CORONADO",
    "lat": 39.138306,
    "lon": -1.075722,
    "addr": "AVENIDA PAIS VALENCIANO, S/N, JARAFUEL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.339,
    "priceGasolina": 1.399
  },
  {
    "id": 12026,
    "name": "E.S. MONTECOLLADO S.L.",
    "lat": 39.633528,
    "lon": -0.610972,
    "addr": "CARRETERA VALENCIA-ADEMUZ KM. 26,200, LLIRIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.288,
    "priceGasolina": 1.375
  },
  {
    "id": 3998,
    "name": "EDETAGAS",
    "lat": 39.621806,
    "lon": -0.588444,
    "addr": "CALLE VALENCIA, , LLIRIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.298,
    "priceGasolina": 1.398
  },
  {
    "id": 9520,
    "name": "GALP",
    "lat": 39.656917,
    "lon": -0.650361,
    "addr": "AUTOVIA CV35 KM. 32,5, LLIRIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.494,
    "priceGasolina": 1.534
  },
  {
    "id": 12251,
    "name": "GASOLWIN LLIRIA",
    "lat": 39.635722,
    "lon": -0.586944,
    "addr": "POLIGONO PLA DE RASCANYA, 12, LLIRIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.319,
    "priceGasolina": 1.399
  },
  {
    "id": 3902,
    "name": "REPSOL",
    "lat": 39.635694,
    "lon": -0.590083,
    "addr": "CL LLANO DEL ARCO, 123, LLIRIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.469,
    "priceGasolina": 1.589
  },
  {
    "id": 4015,
    "name": "PETRONOR",
    "lat": 39.630167,
    "lon": -0.602528,
    "addr": "CALLE DUQUE DE LIRIA, 132, LLIRIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.569
  },
  {
    "id": 1921,
    "name": "COOPERATIVA DE LLIRIA",
    "lat": 39.649000,
    "lon": -0.608111,
    "addr": "CARRETERA ALCUBLAS , KM 2.6, LLIRIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.287,
    "priceGasolina": 1.377
  },
  {
    "id": 13643,
    "name": "ATUNOIL",
    "lat": 39.620639,
    "lon": -0.585806,
    "addr": "CALLE UE SECTOR ST-1, 13, LLIRIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.269,
    "priceGasolina": 1.359
  },
  {
    "id": 9915,
    "name": "GALP",
    "lat": 39.656361,
    "lon": -0.650806,
    "addr": "AUTOVIA CV35 KM. 32,5, LLIRIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.494,
    "priceGasolina": 1.534
  },
  {
    "id": 3994,
    "name": "BP",
    "lat": 38.909667,
    "lon": -0.302778,
    "addr": "AUTOVIA CV-60 KM. 25,5, LLOCNOU DE SANT JERONI, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.469,
    "priceGasolina": 1.559
  },
  {
    "id": 4040,
    "name": "AZEROIL LLOSA ",
    "lat": 39.017167,
    "lon": -0.542056,
    "addr": "CARRETERA ROTGLA KM. S/N, LLOSA DE RANES, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.390,
    "priceGasolina": 1.459
  },
  {
    "id": 1931,
    "name": "CARBURANTS+DEL+CAMP+DE+LLUTXENT",
    "lat": 38.940500,
    "lon": -0.360389,
    "addr": "CAMI DEL PLA, S/N, LLUTXENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.324,
    "priceGasolina": 1.422
  },
  {
    "id": 14703,
    "name": "HAM",
    "lat": 39.481056,
    "lon": -0.566500,
    "addr": "AVENIDA DELS FUSTERS, 42, LORIGUILLA, VALENCIA / VALÈNCIA",
    "priceDiesel": null,
    "priceGasolina": null
  },
  {
    "id": 11435,
    "name": "PLUS-24",
    "lat": 39.494306,
    "lon": -0.563472,
    "addr": "POLIGONO FINCA EQ SECTOR, 9, LORIGUILLA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.519
  },
  {
    "id": 11436,
    "name": "GRUPO LARATRANS",
    "lat": 39.494306,
    "lon": -0.563500,
    "addr": "CAMI MASIA DEL CONDE, S/N, LORIGUILLA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.369,
    "priceGasolina": 1.359
  },
  {
    "id": 1910,
    "name": "GASOLINERA GALMAR",
    "lat": 39.697528,
    "lon": -0.863833,
    "addr": "CV-35 km 51,1, LOSA DEL OBISPO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.409,
    "priceGasolina": 1.499
  },
  {
    "id": 3916,
    "name": "REPSOL",
    "lat": 39.511250,
    "lon": -0.514750,
    "addr": "CARRETERA MANISES RIBARROJA KM. 6,7, MANISES, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.589
  },
  {
    "id": 14210,
    "name": "PETROPRIX",
    "lat": 39.496444,
    "lon": -0.478250,
    "addr": "AVENIDA MAS DE L'OLI, 8, MANISES, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.379
  },
  {
    "id": 10750,
    "name": "BP",
    "lat": 39.505111,
    "lon": -0.500194,
    "addr": "AVINGUDA MAS DEL OLI, 180, MANISES, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.539,
    "priceGasolina": 1.599
  },
  {
    "id": 4018,
    "name": "REPSOL",
    "lat": 39.487500,
    "lon": -0.468528,
    "addr": "CR VV-6116, 1,1, MANISES, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.599
  },
  {
    "id": 4000,
    "name": "EXOIL MANISES",
    "lat": 39.498167,
    "lon": -0.485056,
    "addr": "AVENIDA MAS DEL OLI, 62, MANISES, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.359,
    "priceGasolina": 1.399
  },
  {
    "id": 11281,
    "name": "ESTACIÓN AEROPUERTO",
    "lat": 39.485250,
    "lon": -0.463444,
    "addr": "CALLE REQUENA, 20, MANISES, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.349,
    "priceGasolina": 1.399
  },
  {
    "id": 4032,
    "name": "REPSOL",
    "lat": 39.493972,
    "lon": -0.469639,
    "addr": "CL SANTOS JUSTO Y PASTOR, 49, MANISES, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.609
  },
  {
    "id": 13948,
    "name": "STELS",
    "lat": 39.500194,
    "lon": -0.495889,
    "addr": "CARRER DEL MAESTRAT, 7, MANISES, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.369
  },
  {
    "id": 3829,
    "name": "PETROMAX",
    "lat": 39.673722,
    "lon": -0.559417,
    "addr": "CARRETERA LLIRIA-OLOCAU, KM 6 KM. 6, MARINES, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.319,
    "priceGasolina": 1.399
  },
  {
    "id": 1902,
    "name": "RIBERCOST",
    "lat": 39.162806,
    "lon": -0.518806,
    "addr": "N-340 km 867.50000, MASALAVES, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.345,
    "priceGasolina": 1.385
  },
  {
    "id": 4097,
    "name": "REPSOL",
    "lat": 39.154583,
    "lon": -0.529361,
    "addr": "AUTOPISTA A-7 KM. 659,8, MASALAVES, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.529,
    "priceGasolina": 1.619
  },
  {
    "id": 4096,
    "name": "REPSOL",
    "lat": 39.153972,
    "lon": -0.527806,
    "addr": "AUTOPISTA A-7 KM. 659,8, MASALAVES, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.529,
    "priceGasolina": 1.619
  },
  {
    "id": 12322,
    "name": "PETROMAX LEVANTE",
    "lat": 39.549583,
    "lon": -0.306389,
    "addr": "CALLE MITGERA, 1, MASSALFASSAR, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.319,
    "priceGasolina": 1.379
  },
  {
    "id": 14674,
    "name": "HAM",
    "lat": 39.548583,
    "lon": -0.305028,
    "addr": "CALLE CID, 1, MASSALFASSAR, VALENCIA / VALÈNCIA",
    "priceDiesel": null,
    "priceGasolina": null
  },
  {
    "id": 9457,
    "name": "PLENERGY",
    "lat": 39.552444,
    "lon": -0.299250,
    "addr": "CARRETERA GOMBALDA KM. S/N, MASSALFASSAR, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.319,
    "priceGasolina": 1.379
  },
  {
    "id": 13553,
    "name": "CARREFOUR",
    "lat": 39.553583,
    "lon": -0.303722,
    "addr": "CARRETERA DE GOMBALDA, CV32 KM. 0,5, MASSALFASSAR, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.419,
    "priceGasolina": 1.489
  },
  {
    "id": 4089,
    "name": "REPSOL",
    "lat": 39.574250,
    "lon": -0.327778,
    "addr": "CALLE CAMINO LLARI, S/N, MASSAMAGRELL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.469,
    "priceGasolina": 1.559
  },
  {
    "id": 15870,
    "name": "BARATOIL",
    "lat": 39.410806,
    "lon": -0.392194,
    "addr": "CALLE SEQUIA SEGON BRAÇ, 14, MASSANASSA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.269,
    "priceGasolina": 1.389
  },
  {
    "id": 13494,
    "name": "AUTOIL MASSANASSA",
    "lat": 39.409556,
    "lon": -0.385306,
    "addr": "CARRER CAMI VELL DE L'AZAGADOR, 54, MASSANASSA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.269,
    "priceGasolina": 1.329
  },
  {
    "id": 15704,
    "name": "PLENERGY",
    "lat": 39.410444,
    "lon": -0.382306,
    "addr": "CALLE ACEQUIA DE LA MANEGA, 8, MASSANASSA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.269,
    "priceGasolina": 1.389
  },
  {
    "id": 12483,
    "name": "BP CARY I",
    "lat": 39.409944,
    "lon": -0.381306,
    "addr": "AVENIDA PISTA LA, 2, MASSANASSA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.539,
    "priceGasolina": 1.589
  },
  {
    "id": 13993,
    "name": "E.S. MASSANASSA",
    "lat": 39.412861,
    "lon": -0.387111,
    "addr": "AVENIDA GENERALITAT VALENCIANA, 14, MASSANASSA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.239,
    "priceGasolina": 1.359
  },
  {
    "id": 1934,
    "name": "COOP.+SAN+PEDRO",
    "lat": 39.410444,
    "lon": -0.388000,
    "addr": "CALLE SEQUIA, SEGON BRAC PARCELA, 52, MASSANASSA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.258,
    "priceGasolina": 1.348
  },
  {
    "id": 12508,
    "name": "BALLENOIL",
    "lat": 39.410306,
    "lon": -0.390722,
    "addr": "CALLE POLIESPORTIU, 5, MASSANASSA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.269,
    "priceGasolina": 1.389
  },
  {
    "id": 4025,
    "name": "BP CARY II",
    "lat": 39.409944,
    "lon": -0.380306,
    "addr": "AUTOVIA CV-31 KM. 9, MASSANASSA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.539,
    "priceGasolina": 1.589
  },
  {
    "id": 10507,
    "name": "AGRICOLA SAN ISIDRO",
    "lat": 39.524167,
    "lon": -0.350417,
    "addr": "CAMINO CEMENTERIO, S/N, MELIANA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.379,
    "priceGasolina": 1.439
  },
  {
    "id": 3937,
    "name": "REPSOL",
    "lat": 39.474278,
    "lon": -0.412528,
    "addr": "CALLE SAN ANTONIO, 14, MISLATA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.599
  },
  {
    "id": 3897,
    "name": "REPSOL",
    "lat": 39.472083,
    "lon": -0.429722,
    "addr": "CALLE DOCTOR MORA SANZ, 1, MISLATA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.529,
    "priceGasolina": 1.599
  },
  {
    "id": 11337,
    "name": "GALP",
    "lat": 39.468611,
    "lon": -0.433111,
    "addr": "ACCESO PLAN PARCIAL LES VIÑES CV 403 NUEVO ACCESO A XIRIVELLA C-3215, SN, MISLATA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.454,
    "priceGasolina": 1.524
  },
  {
    "id": 3964,
    "name": "REPSOL",
    "lat": 38.878611,
    "lon": -0.754167,
    "addr": "CARRETERA N-430 KM. 625, MOGENTE/MOIXENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.559
  },
  {
    "id": 11903,
    "name": "AUROSERVICIO CIRUGEDA 24 H",
    "lat": 38.873750,
    "lon": -0.765000,
    "addr": "AVENIDA HIJAS DE LA CARIDAD, 69, MOGENTE/MOIXENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.289,
    "priceGasolina": 1.409
  },
  {
    "id": 4026,
    "name": "BP HOFIRA",
    "lat": 39.545417,
    "lon": -0.387889,
    "addr": "AVENIDA SEMINARIO, 15, MONCADA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.599
  },
  {
    "id": 14749,
    "name": "E.S.METROARTE MONCADA",
    "lat": 39.551389,
    "lon": -0.392361,
    "addr": "CALLE QUART, 72, MONCADA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.349,
    "priceGasolina": 1.429
  },
  {
    "id": 3974,
    "name": "BP CHASAN CAMPOS MONTSERRAT",
    "lat": 39.358556,
    "lon": -0.594389,
    "addr": "AVENIDA BLASCO IBAÑEZ, 75, MONSERRAT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.579
  },
  {
    "id": 1900,
    "name": "BON SERVICI",
    "lat": 39.348278,
    "lon": -0.611194,
    "addr": "CARRETERA VP-405  KILOMETRO 10,10 KM. 10,10, MONSERRAT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.379,
    "priceGasolina": 1.459
  },
  {
    "id": 3801,
    "name": "REPSOL",
    "lat": 39.375417,
    "lon": -0.563167,
    "addr": "CARRETERA VP-3067 KM. 12,1, MONSERRAT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.539,
    "priceGasolina": 1.599
  },
  {
    "id": 11391,
    "name": "COARVAL CARBURANTS",
    "lat": 38.891083,
    "lon": -0.494361,
    "addr": "CAMINO COLATA, S/N, MONTAVERNER, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.399
  },
  {
    "id": 8548,
    "name": "SHELL",
    "lat": 38.954306,
    "lon": -0.629028,
    "addr": "A-35 km 39, MONTESA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.489
  },
  {
    "id": 3814,
    "name": "REPSOL",
    "lat": 38.929444,
    "lon": -0.662611,
    "addr": "CARRETERA N-430 KM. 630,8, MONTESA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.579
  },
  {
    "id": 9183,
    "name": "CENTRE LA ALQUERIA",
    "lat": 39.342500,
    "lon": -0.611806,
    "addr": "CARRETERA MONSERRAT-MONTROY CV-405 KM. 1,8, MONTROY, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.379,
    "priceGasolina": 1.459
  },
  {
    "id": 4042,
    "name": "REPSOL FENOLLOSA",
    "lat": 39.562889,
    "lon": -0.335333,
    "addr": "AVINGUDA BARCELONA 107, , MUSEROS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.489,
    "priceGasolina": 1.559
  },
  {
    "id": 12857,
    "name": "AUTOIL MUSEROS",
    "lat": 39.560250,
    "lon": -0.333778,
    "addr": "AVENIDA CONSTITUCIO, 36, MUSEROS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.417,
    "priceGasolina": 1.467
  },
  {
    "id": 3953,
    "name": "REPSOL",
    "lat": 39.563972,
    "lon": -0.334139,
    "addr": "CR N-340, 9,8, MUSEROS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.479,
    "priceGasolina": 1.569
  },
  {
    "id": 14782,
    "name": "GASOLWIN",
    "lat": 39.600333,
    "lon": -0.398722,
    "addr": "CALLE BOREAS, 1, NAQUERA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.354,
    "priceGasolina": 1.452
  },
  {
    "id": 10362,
    "name": "REPSOL",
    "lat": 39.647194,
    "lon": -0.429306,
    "addr": "POLIGONO POL.IND. LA LLOMA S/N, S/N, NAQUERA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.529,
    "priceGasolina": 1.599
  },
  {
    "id": 15631,
    "name": "SMET SA",
    "lat": 39.597389,
    "lon": -0.393472,
    "addr": "CARRER GREGAL, 10, NAQUERA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.318,
    "priceGasolina": null
  },
  {
    "id": 3934,
    "name": "ROS",
    "lat": 39.101361,
    "lon": -0.695528,
    "addr": "CARRETERA V-580 KM. 13, NAVARRES, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.469,
    "priceGasolina": 1.529
  },
  {
    "id": 15981,
    "name": "ESTACION SERVICIO",
    "lat": 38.977667,
    "lon": -0.552639,
    "addr": "CARRETERA CV645 KM. 1,625, NOVELE-NOVETLE, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.377,
    "priceGasolina": 1.477
  },
  {
    "id": 3843,
    "name": "REPSOL",
    "lat": 38.895194,
    "lon": -0.072722,
    "addr": "CARRETERA N-332 KM. 182,1, OLIVA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.589
  },
  {
    "id": 3968,
    "name": "GALP",
    "lat": 38.913111,
    "lon": -0.111806,
    "addr": "CARRETERA N-332 KM. 193, OLIVA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.589
  },
  {
    "id": 12432,
    "name": "COSOTRANS",
    "lat": 38.911389,
    "lon": -0.109528,
    "addr": "CARRETERA N-332 KM. 213, OLIVA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.398,
    "priceGasolina": 1.475
  },
  {
    "id": 3967,
    "name": "GALP",
    "lat": 38.922778,
    "lon": -0.124667,
    "addr": "CARRETERA N-332 KM. 191, OLIVA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.589
  },
  {
    "id": 3844,
    "name": "REPSOL",
    "lat": 38.895194,
    "lon": -0.072694,
    "addr": "CARRETERA N-332 KM. 182,1, OLIVA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.589
  },
  {
    "id": 3763,
    "name": "REPSOL",
    "lat": 38.885250,
    "lon": -0.576583,
    "addr": "CARRETERA V-40 KM. 14, OLLERIA (L'), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.489,
    "priceGasolina": 1.549
  },
  {
    "id": 4062,
    "name": "REPSOL",
    "lat": 38.915667,
    "lon": -0.556944,
    "addr": "AVENIDA DIPUTACION, 2, OLLERIA (L'), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.549
  },
  {
    "id": 9101,
    "name": "MAS DEL PI",
    "lat": 38.905778,
    "lon": -0.530222,
    "addr": "POLIGONO EL CARRASCOT, S/N, OLLERIA (L'), VALENCIA / VALÈNCIA",
    "priceDiesel": null,
    "priceGasolina": 1.433
  },
  {
    "id": 9124,
    "name": "LILA ENERGY",
    "lat": 38.909222,
    "lon": -0.542833,
    "addr": "CALLE RAVALET-CHAFLAN AV.DIPUTACION, , OLLERIA (L'), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.359,
    "priceGasolina": 1.439
  },
  {
    "id": 1903,
    "name": "   ES J NUÑEZ ",
    "lat": 39.659861,
    "lon": -0.516833,
    "addr": "CARRETERA BETERA A OLOCAU KM. 8400, OLOCAU, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.329,
    "priceGasolina": 1.399
  },
  {
    "id": 4066,
    "name": "REPSOL",
    "lat": 38.820861,
    "lon": -0.617083,
    "addr": "AVENIDA ALMANSA, 25, ONTINYENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.579
  },
  {
    "id": 3842,
    "name": "REPSOL",
    "lat": 38.828000,
    "lon": -0.605667,
    "addr": "AVENIDA VALENCIA, 3, ONTINYENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.579
  },
  {
    "id": 8265,
    "name": "MOEVE",
    "lat": 38.827194,
    "lon": -0.607000,
    "addr": "AVENIDA DEL TEXTIL, S/N, ONTINYENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.539,
    "priceGasolina": 1.599
  },
  {
    "id": 3783,
    "name": "FAMILY ENERGY, S.L",
    "lat": 38.829111,
    "lon": -0.582028,
    "addr": "AVENIDA TEXTIL DEL, 58, ONTINYENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.259,
    "priceGasolina": 1.369
  },
  {
    "id": 3893,
    "name": "REPSOL",
    "lat": 38.827194,
    "lon": -0.588056,
    "addr": "AVENIDA TEXTIL, 42, ONTINYENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.579
  },
  {
    "id": 3950,
    "name": "BP GRUPO MAICAS PEIRO S.L.U.",
    "lat": 38.825778,
    "lon": -0.595500,
    "addr": "AVENIDA RAMON Y CAJAL, 88, ONTINYENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.469,
    "priceGasolina": 1.559
  },
  {
    "id": 3876,
    "name": "REPSOL",
    "lat": 38.818500,
    "lon": -0.605306,
    "addr": "AVENIDA GENERALITAT DE LA, 2, ONTINYENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.579
  },
  {
    "id": 14810,
    "name": "VCC ONTINYENT",
    "lat": 38.831194,
    "lon": -0.573444,
    "addr": "AVENIDA DEL TEXTIL, 79, ONTINYENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.257,
    "priceGasolina": 1.477
  },
  {
    "id": 13559,
    "name": "GASOLWIN",
    "lat": 38.809306,
    "lon": -0.609278,
    "addr": "POLIGONO SECTOR CASA BALONES 1, 3, ONTINYENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.269,
    "priceGasolina": 1.369
  },
  {
    "id": 12781,
    "name": "GASOLWIN",
    "lat": 38.830250,
    "lon": -0.575694,
    "addr": "AVENIDA TEXTIL DEL, 78, ONTINYENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.269,
    "priceGasolina": 1.369
  },
  {
    "id": 11824,
    "name": "COOP. LLUTXENT-OTOS",
    "lat": 38.855583,
    "lon": -0.445667,
    "addr": "CALLE SAN ROQUE, 29, OTOS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.324,
    "priceGasolina": 1.422
  },
  {
    "id": 12077,
    "name": "SMILE OIL",
    "lat": 39.430722,
    "lon": -0.403000,
    "addr": "CALLE ACEQUIA DE QUART, 40, PAIPORTA, VALENCIA / VALÈNCIA",
    "priceDiesel": null,
    "priceGasolina": 1.319
  },
  {
    "id": 3833,
    "name": "CEPSA",
    "lat": 39.422583,
    "lon": -0.421111,
    "addr": "CAMINO SANTA ANA, PARCELA 19, POLIGONO, 9, PAIPORTA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.549
  },
  {
    "id": 4013,
    "name": "AUTOIL PAIPORTA",
    "lat": 39.428417,
    "lon": -0.404306,
    "addr": "CALLE ACEQUIA DE ROBELLA, 11, PAIPORTA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.249,
    "priceGasolina": 1.299
  },
  {
    "id": 11182,
    "name": "REPSOL",
    "lat": 39.427194,
    "lon": -0.410556,
    "addr": "CARRETERA BENETUSER  S/N KM. , PAIPORTA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.529,
    "priceGasolina": 1.599
  },
  {
    "id": 13179,
    "name": "BALLENOIL",
    "lat": 39.434750,
    "lon": -0.406139,
    "addr": "CALLE ACEQUIA FAVARA, 5, PAIPORTA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.269,
    "priceGasolina": 1.389
  },
  {
    "id": 12970,
    "name": "CAMPSA EXPRESS",
    "lat": 39.426361,
    "lon": -0.404806,
    "addr": "CARRETERA BENETUSSER KM. 80, PAIPORTA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.269,
    "priceGasolina": 1.389
  },
  {
    "id": 12631,
    "name": "BALLENOIL",
    "lat": 39.426694,
    "lon": -0.404889,
    "addr": "CARRETERA BENETÚSSER KM. 57, PAIPORTA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.269,
    "priceGasolina": 1.389
  },
  {
    "id": 11127,
    "name": "BP ALFAFAR COTELES",
    "lat": 39.418556,
    "lon": -0.403861,
    "addr": "VÍA PARTIDA DEL DE OŽCOTELES PLG.5, 5, PAIPORTA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.539,
    "priceGasolina": 1.589
  },
  {
    "id": 12209,
    "name": "E.S. FAVARA",
    "lat": 39.434667,
    "lon": -0.407417,
    "addr": "CALLE ACEQUIA FAVARA, 2, PAIPORTA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.539,
    "priceGasolina": 1.599
  },
  {
    "id": 3807,
    "name": "REPSOL",
    "lat": 38.934278,
    "lon": -0.211583,
    "addr": "CARRETERA ALBAIDA KM. 3,1, PALMA DE GANDIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.599
  },
  {
    "id": 8549,
    "name": "SHELL",
    "lat": 39.501528,
    "lon": -0.446361,
    "addr": "CALLE CRISTO DE LA FE, 43, PATERNA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.399,
    "priceGasolina": 1.489
  },
  {
    "id": 4098,
    "name": "REPSOL",
    "lat": 39.531389,
    "lon": -0.442306,
    "addr": "CL CRTA.VIEJA DE BURJASOT-CENTRO CO, PATERNA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.619
  },
  {
    "id": 12691,
    "name": "BP PARQUE TECNOLÓGICO",
    "lat": 39.549917,
    "lon": -0.459694,
    "addr": "CALLE CHARLES ROBERT DARWIN, 2, PATERNA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.579
  },
  {
    "id": 15786,
    "name": "BDMED",
    "lat": 39.509194,
    "lon": -0.459806,
    "addr": "CALLE VILLA DE MADRID, 3, PATERNA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.309,
    "priceGasolina": 1.369
  },
  {
    "id": 3977,
    "name": "BDMED",
    "lat": 39.518306,
    "lon": -0.460306,
    "addr": "CARRETERA PATERNA - LA CAÑADA KM. 2,2, PATERNA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.359
  },
  {
    "id": 14816,
    "name": "VCC PATERNA ",
    "lat": 39.512694,
    "lon": -0.443944,
    "addr": "CALLE ALGESPER, 2, PATERNA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.297,
    "priceGasolina": 1.497
  },
  {
    "id": 3863,
    "name": "GALP-3 CAMINOS",
    "lat": 39.503722,
    "lon": -0.444278,
    "addr": "CL MAYOR  57, PATERNA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.399
  },
  {
    "id": 3921,
    "name": "TRES CAMINOS SL-DIV.LA CAÑADA",
    "lat": 39.531556,
    "lon": -0.472944,
    "addr": "CR PATERNA-LIRIA km 3,9, PATERNA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.579
  },
  {
    "id": 13871,
    "name": "ELDISSER",
    "lat": 39.520194,
    "lon": -0.456583,
    "addr": "CALLE ALGEPSER, 68, PATERNA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.270,
    "priceGasolina": null
  },
  {
    "id": 3775,
    "name": "CARREFOUR",
    "lat": 39.513722,
    "lon": -0.440694,
    "addr": "PARQUE TÁCTICA URBANIZACIÓN NORTE, S/N, PATERNA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.399,
    "priceGasolina": 1.469
  },
  {
    "id": 10323,
    "name": "MIGUEL PI",
    "lat": 39.541750,
    "lon": -0.462056,
    "addr": "CARRETERA VALENCIA-ADEMUZ KM. 9700, PATERNA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.265,
    "priceGasolina": 1.353
  },
  {
    "id": 3981,
    "name": "CEPSA",
    "lat": 39.530861,
    "lon": -0.445278,
    "addr": "AUTOVIA CV-35 KM. 7,7, PATERNA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.519
  },
  {
    "id": 4034,
    "name": "REPSOL",
    "lat": 39.541361,
    "lon": -0.462583,
    "addr": "CARRETERA C-234 KM. 9,7, PATERNA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.599
  },
  {
    "id": 12316,
    "name": "BZ ESTACION DE SERVICIO",
    "lat": 39.539472,
    "lon": -0.455583,
    "addr": "POLIGONO P.IND L'ANDANA; C/ NUEVAS TECNOLOGIAS, 4, PATERNA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.269,
    "priceGasolina": 1.329
  },
  {
    "id": 12515,
    "name": "E.S. METROARTE",
    "lat": 39.543361,
    "lon": -0.466667,
    "addr": "CARRETERA VALENCIA-ADEMUZ-PEIXADOR KM. 10,200, PATERNA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.298,
    "priceGasolina": 1.369
  },
  {
    "id": 7965,
    "name": "PLENERGY",
    "lat": 39.530694,
    "lon": -0.474306,
    "addr": "CALLE 29, 90, CAÑADA (LA), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.285,
    "priceGasolina": 1.373
  },
  {
    "id": 15706,
    "name": "MAS GASOIL",
    "lat": 39.510083,
    "lon": -0.460694,
    "addr": "CALLE VILA DE MADRID, 9, PATERNA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.289,
    "priceGasolina": 1.349
  },
  {
    "id": 12031,
    "name": "ESTACION INTER PATTY",
    "lat": 39.518028,
    "lon": -0.454667,
    "addr": "CALLE OLLER, 5, PATERNA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.350,
    "priceGasolina": null
  },
  {
    "id": 3796,
    "name": "REPSOL",
    "lat": 39.514528,
    "lon": -0.457167,
    "addr": "CALLE CIUDAD DE LIRIA, 13, POLIGONO FUENTE DEL JARRO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.589
  },
  {
    "id": 12565,
    "name": "TC CAMPILLO",
    "lat": 39.520028,
    "lon": -0.468278,
    "addr": "CALLE VILLA DE MADRID, 61, POLIGONO FUENTE DEL JARRO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.263,
    "priceGasolina": null
  },
  {
    "id": 3823,
    "name": "REPSOL",
    "lat": 39.515417,
    "lon": -0.456722,
    "addr": "CALLE OLLER, 1, POLIGONO FUENTE DEL JARRO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.589
  },
  {
    "id": 12896,
    "name": "ANYMORE TRANSPORT, SL",
    "lat": 39.511250,
    "lon": -0.472722,
    "addr": "CALLE VILLA DE BILBAO, 64, POLIGONO FUENTE DEL JARRO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.289,
    "priceGasolina": null
  },
  {
    "id": 4027,
    "name": "PETRONOR",
    "lat": 39.601583,
    "lon": -0.725278,
    "addr": "CARRETERA QUART A DOMEÑO KM. 29,400, PEDRALBA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.579
  },
  {
    "id": 3862,
    "name": "REPSOL",
    "lat": 39.440806,
    "lon": -0.427250,
    "addr": "CR CV-36  VALENCIA -TORRENTE ,P.K., PICANYA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.529,
    "priceGasolina": 1.619
  },
  {
    "id": 8368,
    "name": "BP E.S. FAITANAR",
    "lat": 39.435944,
    "lon": -0.427444,
    "addr": "PICANYA- LA TORRE km 1, PICANYA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.539,
    "priceGasolina": 1.599
  },
  {
    "id": 13154,
    "name": "DIESELF",
    "lat": 39.441972,
    "lon": -0.429333,
    "addr": "CALLE CAMI FAITANAR, 6, PICANYA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.259,
    "priceGasolina": 1.409
  },
  {
    "id": 4059,
    "name": "REPSOL",
    "lat": 39.364167,
    "lon": -0.466278,
    "addr": "CALLE PALLETER, 10, PICASSENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.549,
    "priceGasolina": 1.629
  },
  {
    "id": 4116,
    "name": "TAMOIL",
    "lat": 39.368778,
    "lon": -0.505639,
    "addr": "CARRETERA VP-3065 KM. 18,4, PICASSENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.274,
    "priceGasolina": 1.344
  },
  {
    "id": 3955,
    "name": "REPSOL",
    "lat": 39.361833,
    "lon": -0.456472,
    "addr": "PLAZA ABADIA, 13, PICASSENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.599
  },
  {
    "id": 13629,
    "name": "AUTOIL PICASSENT",
    "lat": 39.364333,
    "lon": -0.471972,
    "addr": "AVINGUDA PEÑES MALES, 12, PICASSENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.417,
    "priceGasolina": 1.467
  },
  {
    "id": 1899,
    "name": "BP PICASSENT",
    "lat": 39.360556,
    "lon": -0.455556,
    "addr": "CALLE PARIDERA, 2, PICASSENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.539,
    "priceGasolina": 1.579
  },
  {
    "id": 1889,
    "name": "COOPIC",
    "lat": 39.354417,
    "lon": -0.466861,
    "addr": "CV-4140 km 1, PICASSENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.330,
    "priceGasolina": 1.400
  },
  {
    "id": 10197,
    "name": "FACE PETROLEUM",
    "lat": 39.584389,
    "lon": -0.321861,
    "addr": "AVENIDA ARAGON, 3, POBLA DE FARNALS (LA), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.319,
    "priceGasolina": 1.379
  },
  {
    "id": 10021,
    "name": "GASEXPRESS LA POBLA DE FARNALS",
    "lat": 39.585083,
    "lon": -0.320778,
    "addr": "AVENIDA \"ARAGON\", 19, POBLA DE FARNALS (LA), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.309,
    "priceGasolina": 1.369
  },
  {
    "id": 9002,
    "name": "GASOLEOS LA ELIANA",
    "lat": 39.591556,
    "lon": -0.538056,
    "addr": "CALLE BRUSELAS, 13, POBLA DE VALLBONA (LA), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.269,
    "priceGasolina": 1.339
  },
  {
    "id": 3995,
    "name": "ENI",
    "lat": 39.585611,
    "lon": -0.551639,
    "addr": "CARRETERA CRTA ELIANA-BENAGUACILL KM6 KM. 6, POBLA DE VALLBONA (LA), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.359,
    "priceGasolina": 1.439
  },
  {
    "id": 13000,
    "name": "RED OIL TEC",
    "lat": 39.588528,
    "lon": -0.542417,
    "addr": "CALLE POETA LLORENTE, 202, POBLA DE VALLBONA (LA), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.255,
    "priceGasolina": 1.325
  },
  {
    "id": 3395,
    "name": "COOPERATIVA AGRICOLA LA POBLA S.C.V.",
    "lat": 39.598750,
    "lon": -0.545944,
    "addr": "CAMINO CASABLANCA, S/N, POBLA DE VALLBONA (LA), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.329,
    "priceGasolina": 1.369
  },
  {
    "id": 16028,
    "name": "BALLENOIL",
    "lat": 39.603056,
    "lon": -0.564000,
    "addr": "CARRER MERCADERIA, 31, POBLA DE VALLBONA (LA), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.245,
    "priceGasolina": 1.315
  },
  {
    "id": 9329,
    "name": "PLENERGY",
    "lat": 39.589389,
    "lon": -0.543222,
    "addr": "CALLE AUGUSTO DANVILA, 181, POBLA DE VALLBONA (LA), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.245,
    "priceGasolina": 1.315
  },
  {
    "id": 11085,
    "name": "GASOLEOS LA ELIANA",
    "lat": 39.600500,
    "lon": -0.561611,
    "addr": "CARRETERA VALENCIA-ADEMUZ KM. 23600, POBLA DE VALLBONA (LA), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.269,
    "priceGasolina": 1.339
  },
  {
    "id": 12890,
    "name": "PETROPASS",
    "lat": 39.589306,
    "lon": -0.544528,
    "addr": "CALLE POETA LLORENTE, 172, POBLA DE VALLBONA (LA), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.315,
    "priceGasolina": 1.415
  },
  {
    "id": 11687,
    "name": "MOEVE",
    "lat": 39.583167,
    "lon": -0.532028,
    "addr": "AUTOVIA CV-35 KM. 17, POBLA DE VALLBONA (LA), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.519
  },
  {
    "id": 3788,
    "name": "REPSOL",
    "lat": 39.597417,
    "lon": -0.558361,
    "addr": "CL GUILLERMO ROIG, 40, POBLA DE VALLBONA (LA), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.539
  },
  {
    "id": 3802,
    "name": "CEPSA-MOEVE",
    "lat": 38.902250,
    "lon": -0.419972,
    "addr": "CARRETERA VV-1022 KM. 9,2, POBLA DEL DUC (LA), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.479,
    "priceGasolina": 1.559
  },
  {
    "id": 13719,
    "name": "REPOSTA EXPRESS",
    "lat": 39.093306,
    "lon": -0.476083,
    "addr": "CALLE ARTESANS, 1, POBLA LLARGA (LA), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.295,
    "priceGasolina": 1.375
  },
  {
    "id": 10747,
    "name": "GASEXPRESS",
    "lat": 39.197833,
    "lon": -0.374444,
    "addr": "POLIGONO RONDA NOU DŽOCTUBRE, S/N, POLINYA DE XUQUER, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.319,
    "priceGasolina": 1.379
  },
  {
    "id": 8172,
    "name": "COPUZOL",
    "lat": 39.620333,
    "lon": -0.305139,
    "addr": "POLIGONO SPI-1 PARCELA 2, 2, PUÇOL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.419,
    "priceGasolina": 1.459
  },
  {
    "id": 13544,
    "name": "AUTOIL PUZOL",
    "lat": 39.625972,
    "lon": -0.303028,
    "addr": "CALLE TARONGERS, 1, PUÇOL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.335,
    "priceGasolina": 1.375
  },
  {
    "id": 4008,
    "name": "BP ",
    "lat": 39.612972,
    "lon": -0.285722,
    "addr": "CAMI DEL MAR, S/N, PUÇOL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.479,
    "priceGasolina": 1.549
  },
  {
    "id": 3874,
    "name": "PUZOL",
    "lat": 39.622417,
    "lon": -0.305000,
    "addr": "CARRETERA N-340 KM. 18, PUÇOL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.449,
    "priceGasolina": 1.509
  },
  {
    "id": 16200,
    "name": "PLENERGY",
    "lat": 39.624361,
    "lon": -0.304250,
    "addr": "CARRER LA CREU, 1, PUÇOL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.335,
    "priceGasolina": 1.375
  },
  {
    "id": 3881,
    "name": "MOEVE",
    "lat": 39.610389,
    "lon": -0.314278,
    "addr": "CALLE CORTES VALENCIANAS, 1, PUÇOL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.529
  },
  {
    "id": 13003,
    "name": "PUÇOIL",
    "lat": 39.626389,
    "lon": -0.305250,
    "addr": "CALLE SALZES, ESQUINA A CALLE LLIMERES, 1, PUÇOL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.369,
    "priceGasolina": 1.399
  },
  {
    "id": 15931,
    "name": "GASEXPRESS PUZOL",
    "lat": 39.625389,
    "lon": -0.333278,
    "addr": "CAMI MAGRANERS, S/N, ALFINACH, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.335,
    "priceGasolina": 1.375
  },
  {
    "id": 14058,
    "name": "BDMED",
    "lat": 39.583583,
    "lon": -0.286389,
    "addr": "CAMI DEL MAR, S/N, PUIG, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.309,
    "priceGasolina": 1.369
  },
  {
    "id": 3913,
    "name": "BP EL PUIG",
    "lat": 39.587389,
    "lon": -0.299083,
    "addr": "AVENIDA VIRGEN DEL PUIG, 1, PUIG, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.479,
    "priceGasolina": 1.549
  },
  {
    "id": 3854,
    "name": "GASPUIG",
    "lat": 39.585194,
    "lon": -0.286944,
    "addr": "CALLE CAMINO DEL MAR, SN, PUIG, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.499
  },
  {
    "id": 13134,
    "name": "GALP",
    "lat": 39.607444,
    "lon": -0.343944,
    "addr": "AUTOVIA A7 KM 311 KM. 311, PUIG, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.514,
    "priceGasolina": 1.564
  },
  {
    "id": 3978,
    "name": "PLENERGY",
    "lat": 39.480194,
    "lon": -0.447194,
    "addr": "CALLE CONDE DE RODEZNO, 13, QUART DE POBLET, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.379
  },
  {
    "id": 3966,
    "name": "REPSOL",
    "lat": 39.479083,
    "lon": -0.444306,
    "addr": "CALLE MARQUES DEL TURIA, 9, QUART DE POBLET, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.529,
    "priceGasolina": 1.599
  },
  {
    "id": 4070,
    "name": "AUTOIL QUART",
    "lat": 39.473472,
    "lon": -0.433833,
    "addr": "AVENIDA REAL MONASTERIO, 6, , QUART DE POBLET, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.477,
    "priceGasolina": 1.497
  },
  {
    "id": 3887,
    "name": "REPSOL",
    "lat": 39.481167,
    "lon": -0.459611,
    "addr": "AUTOVIA A-3 KM. 348, QUART DE POBLET, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.529,
    "priceGasolina": 1.599
  },
  {
    "id": 3924,
    "name": "MOEVE",
    "lat": 39.473778,
    "lon": -0.491083,
    "addr": "AUTOVIA A-3 MADRID-VALENCIA KM. 345, QUART DE POBLET, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.569
  },
  {
    "id": 10034,
    "name": "GALP - AMERICAN PETROL ",
    "lat": 39.471861,
    "lon": -0.505333,
    "addr": "AVINGUDA COMARQUES DEL PAIS VALENCIA, 103, QUART DE POBLET, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.329
  },
  {
    "id": 13084,
    "name": "VCC QUART ",
    "lat": 39.474833,
    "lon": -0.482583,
    "addr": "AVENIDA DE LA SALETA S/N, 1, QUART DE POBLET, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.267,
    "priceGasolina": 1.497
  },
  {
    "id": 4103,
    "name": "MOEVE",
    "lat": 39.481028,
    "lon": -0.448361,
    "addr": "AVENIDA NOU D'OCTUBRE, 18, QUART DE POBLET, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.569
  },
  {
    "id": 3860,
    "name": "BP AMAYVI I",
    "lat": 39.473444,
    "lon": -0.514889,
    "addr": "AVENIDA COMARQUES DEL PAIS VALENCIA, 156, BARRI DE PORTA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.569
  },
  {
    "id": 3811,
    "name": "BP RIU TURIA",
    "lat": 39.478917,
    "lon": -0.426833,
    "addr": "CALLE ALITRA, 2, BARRI DE PORTA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.589
  },
  {
    "id": 4014,
    "name": "BP AMAYVI II",
    "lat": 39.472500,
    "lon": -0.515250,
    "addr": "AVENIDA COMARQUES DEL PAIS VALENCIA, 241, BARRI DE PORTA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.569
  },
  {
    "id": 13017,
    "name": "SEL",
    "lat": 39.726556,
    "lon": -0.235444,
    "addr": "CALLE PROYECTO 11 (IND LA FOIA), 6, QUARTELL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.345,
    "priceGasolina": 1.415
  },
  {
    "id": 4060,
    "name": "REPSOL",
    "lat": 38.947778,
    "lon": -0.404528,
    "addr": "CARRETERA C-322 AYORA-C-320 KM. 81,2, QUATRETONDA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.549
  },
  {
    "id": 13541,
    "name": "YENO",
    "lat": 39.586583,
    "lon": -0.323694,
    "addr": "CAMINO CEBOLLA, 58, RAFELBUÑOL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.329,
    "priceGasolina": 1.399
  },
  {
    "id": 4072,
    "name": "PETRONOR",
    "lat": 39.585111,
    "lon": -0.324111,
    "addr": "CALLE CTRA. ANTIGUA DE BARCELONA, 4, RAFELBUÑOL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.479,
    "priceGasolina": 1.559
  },
  {
    "id": 3942,
    "name": "BP RAFELBUNYOL GRUPO MAICAS",
    "lat": 39.588778,
    "lon": -0.328778,
    "addr": "CM DE LA CEBOLLA  S/N, RAFELBUÑOL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.549
  },
  {
    "id": 4127,
    "name": "REPSOL",
    "lat": 39.587417,
    "lon": -0.323722,
    "addr": "CAMINO CEBOLLA, 45, RAFELBUÑOL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.479,
    "priceGasolina": 1.569
  },
  {
    "id": 4068,
    "name": "BP",
    "lat": 38.953389,
    "lon": -0.193139,
    "addr": "CALLE TRAVESERA DE ALBAIDA, 14, REAL DE GANDIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.469,
    "priceGasolina": 1.569
  },
  {
    "id": 13679,
    "name": "AUTOIL",
    "lat": 38.954111,
    "lon": -0.192500,
    "addr": "TRAVESÍA TRAVESIA DE ALBAIDA, 10, REAL DE GANDIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.297,
    "priceGasolina": 1.397
  },
  {
    "id": 12297,
    "name": "EXOIL EXPRESS",
    "lat": 38.944583,
    "lon": -0.199250,
    "addr": "CALLE TRAVESSERA D'ALBAIDA, 62, REAL DE GANDIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.279,
    "priceGasolina": 1.379
  },
  {
    "id": 12901,
    "name": "EXOIL REAL DE GANDIA",
    "lat": 38.944750,
    "lon": -0.199861,
    "addr": "TRAVESSERA ALBAIDA, 62, REAL DE GANDIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.439,
    "priceGasolina": 1.479
  },
  {
    "id": 3839,
    "name": "REPSOL",
    "lat": 39.471694,
    "lon": -1.010944,
    "addr": "AUTOVIA A- 3 KM. 297, REQUENA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.529,
    "priceGasolina": 1.599
  },
  {
    "id": 1885,
    "name": "REPSOL",
    "lat": 39.484028,
    "lon": -1.106194,
    "addr": "CARRETERA MADRID-VALENCIA KM. 275,5, REQUENA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.529,
    "priceGasolina": 1.629
  },
  {
    "id": 15679,
    "name": "BALLENOIL",
    "lat": 39.484333,
    "lon": -1.087639,
    "addr": "CARRETERA NACIONAL III KM. 277, REQUENA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.349,
    "priceGasolina": 1.419
  },
  {
    "id": 4101,
    "name": "CEPSA",
    "lat": 39.526500,
    "lon": -1.143250,
    "addr": "AUTOVIA A-3 (MRG.IZDO.) KM. 283, REQUENA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.569,
    "priceGasolina": 1.597
  },
  {
    "id": 4020,
    "name": "BP",
    "lat": 39.483861,
    "lon": -1.095056,
    "addr": "CARRETERA MADRID VALENCIA KM 276 KM. , REQUENA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.529,
    "priceGasolina": 1.569
  },
  {
    "id": 11950,
    "name": "GASEXPRESS",
    "lat": 39.486306,
    "lon": -1.093361,
    "addr": "CALLE CONSTITUCIÓN, 77, REQUENA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.349,
    "priceGasolina": 1.419
  },
  {
    "id": 4100,
    "name": "CEPSA",
    "lat": 39.523722,
    "lon": -1.145222,
    "addr": "AUTOVIA A-3 (MRG.DCHO.) KM. 283, REQUENA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.569,
    "priceGasolina": 1.597
  },
  {
    "id": 11827,
    "name": "GALP - AMERICAN PETROL ",
    "lat": 39.505417,
    "lon": -1.124583,
    "addr": "CALLE TRANSPORTE, 9, REQUENA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.599
  },
  {
    "id": 4081,
    "name": "BP ",
    "lat": 39.530556,
    "lon": -1.165306,
    "addr": "AT A-3, 281, REQUENA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.569
  },
  {
    "id": 3861,
    "name": "CEPSA",
    "lat": 39.483639,
    "lon": -1.102611,
    "addr": "N-IIIA km 186, REQUENA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.539,
    "priceGasolina": null
  },
  {
    "id": 3894,
    "name": "REPSOL",
    "lat": 39.474639,
    "lon": -1.124500,
    "addr": "CARRETERA N-322 KM. 454,100, EL PONTON, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.539,
    "priceGasolina": 1.609
  },
  {
    "id": 11605,
    "name": "COOP. EL PROGRESO",
    "lat": 39.522750,
    "lon": -1.151778,
    "addr": "CALLE SAN JAIME, 111, REQUENA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.319,
    "priceGasolina": 1.369
  },
  {
    "id": 15508,
    "name": "NINGUNO",
    "lat": 39.433611,
    "lon": -1.164083,
    "addr": "PARAJE LA CEJILLA, S/N, CAMPO ARCIS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.270,
    "priceGasolina": null
  },
  {
    "id": 3976,
    "name": "CEPSA",
    "lat": 39.421056,
    "lon": -1.294167,
    "addr": "AVENIDA ALBACETE, 52, LOS ISIDROS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.529,
    "priceGasolina": 1.585
  },
  {
    "id": 14424,
    "name": "U.S. ASG SL",
    "lat": 39.478833,
    "lon": -0.570250,
    "addr": "POLIGONO POYO DE REVA S12, S/N, RIBA-ROJA DE TURIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": null
  },
  {
    "id": 12431,
    "name": "CHEMABALLESTER",
    "lat": 39.520833,
    "lon": -0.529611,
    "addr": "PARTIDA VALENCIA LA VELLA PARCELA 7 POLIGONO 40, 7, RIBA-ROJA DE TURIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.309,
    "priceGasolina": 1.389
  },
  {
    "id": 9676,
    "name": "E.S. OLIVERAL A3,SL",
    "lat": 39.472750,
    "lon": -0.535583,
    "addr": "P.INDUSTRIAL EL OLIVERAL SUBPOLIGONO 2 (C-NIII km 341), RIBA-ROJA DE TURIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.539,
    "priceGasolina": null
  },
  {
    "id": 11262,
    "name": "GALP",
    "lat": 39.478722,
    "lon": -0.569667,
    "addr": "CALLE MALLORCA, S,N, RIBA-ROJA DE TURIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.349,
    "priceGasolina": 1.399
  },
  {
    "id": 4009,
    "name": "GALP",
    "lat": 39.542333,
    "lon": -0.556083,
    "addr": "POLG.IND.ENTREVIAS PARC.3 km 11, RIBA-ROJA DE TURIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.474,
    "priceGasolina": 1.564
  },
  {
    "id": 12434,
    "name": "SERVITRANSPORT LA VALL",
    "lat": 39.483972,
    "lon": -0.562222,
    "addr": "AVENIDA DEL TRANSPORT, 8, RIBA-ROJA DE TURIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.379,
    "priceGasolina": null
  },
  {
    "id": 1924,
    "name": "EXOIL RIBA-ROJA",
    "lat": 39.479806,
    "lon": -0.537083,
    "addr": "POLIGONO C/ U Nº 4, 4, RIBA-ROJA DE TURIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.419,
    "priceGasolina": 1.459
  },
  {
    "id": 11130,
    "name": "IDS",
    "lat": 39.476389,
    "lon": -0.534444,
    "addr": "CALLE PICAPEDRERS, DELS, S/N, RIBA-ROJA DE TURIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.476,
    "priceGasolina": null
  },
  {
    "id": 13426,
    "name": "NATURGY",
    "lat": 39.475861,
    "lon": -0.548250,
    "addr": "CARRETERA DELS PEDRAPIQUERS KM. S/N, RIBA-ROJA DE TURIA, VALENCIA / VALÈNCIA",
    "priceDiesel": null,
    "priceGasolina": null
  },
  {
    "id": 4044,
    "name": "REPSOL",
    "lat": 39.472111,
    "lon": -0.534667,
    "addr": "POLIGONO EL OLIVERAL, 2, RIBA-ROJA DE TURIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.529,
    "priceGasolina": 1.599
  },
  {
    "id": 15775,
    "name": "MOLGAS ALZ",
    "lat": 39.472639,
    "lon": -0.535722,
    "addr": "POLIGONO SUBPOLIGONO 2 (CTRA. N3 KM 341)., 341, RIBA-ROJA DE TURIA, VALENCIA / VALÈNCIA",
    "priceDiesel": null,
    "priceGasolina": null
  },
  {
    "id": 14744,
    "name": "SINERLOGIS",
    "lat": 39.483500,
    "lon": -0.582500,
    "addr": "CALLE MAS DEL PENYOT, 5, RIBA-ROJA DE TURIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.439,
    "priceGasolina": null
  },
  {
    "id": 11717,
    "name": "CONFORT AUTO",
    "lat": 39.478778,
    "lon": -0.578583,
    "addr": "CALLE MALLORCA ESQUINA CALLE MENORCA, S/N, RIBA-ROJA DE TURIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.439,
    "priceGasolina": 1.507
  },
  {
    "id": 15794,
    "name": "NIEVES",
    "lat": 39.471444,
    "lon": -0.547639,
    "addr": "CALLE POUET DEL VALENCIANO, 1, RIBA-ROJA DE TURIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.449,
    "priceGasolina": 1.389
  },
  {
    "id": 3880,
    "name": "BP OLIVERAL GRUPO MAICAS",
    "lat": 39.473611,
    "lon": -0.531861,
    "addr": "POLIGONO EL OLIVERAL, CALLE A, PARCELA, 8, RIBA-ROJA DE TURIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.569
  },
  {
    "id": 15451,
    "name": "STAROIL",
    "lat": 39.476000,
    "lon": -0.552028,
    "addr": "POLIGONO CALLE POLIGONO OLIVERAL, 50, RIBA-ROJA DE TURIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.389,
    "priceGasolina": 1.469
  },
  {
    "id": 4017,
    "name": "CEPSA",
    "lat": 39.545167,
    "lon": -0.562972,
    "addr": "CALLE VALENCIA, 75, RIBA-ROJA DE TURIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.609
  },
  {
    "id": 12344,
    "name": "VIROSQUE",
    "lat": 39.486278,
    "lon": -0.532722,
    "addr": "AVENIDA PUERTO DE ALICANTE, 6, RIBA-ROJA DE TURIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.240,
    "priceGasolina": 1.310
  },
  {
    "id": 15353,
    "name": "XPO TRANSPORT SOLUTIONS SPAIN SL",
    "lat": 39.487889,
    "lon": -0.534500,
    "addr": "AVENIDA AVENIDA PUERTO DE SAGUNTO, 5, GALLIPONT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.325,
    "priceGasolina": null
  },
  {
    "id": 15675,
    "name": "REPSOL",
    "lat": 39.549056,
    "lon": -0.425750,
    "addr": "CALLE PRINCIPE FELIPE, 3, ROCAFORT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.619
  },
  {
    "id": 14540,
    "name": "OPTYME",
    "lat": 39.672806,
    "lon": -0.275639,
    "addr": "CALLE VALENCIA, 110, SAGUNTO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.339,
    "priceGasolina": 1.379
  },
  {
    "id": 4012,
    "name": "BP PUERTO DE SAGUNTO",
    "lat": 39.668250,
    "lon": -0.224972,
    "addr": "AVENIDA PERIODISTA AZZATI, , SAGUNTO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.489,
    "priceGasolina": 1.549
  },
  {
    "id": 8171,
    "name": " OCTAPLUS",
    "lat": 39.678333,
    "lon": -0.265361,
    "addr": "AVENIDA DE LA VILA, SN, SAGUNTO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.335,
    "priceGasolina": 1.375
  },
  {
    "id": 15218,
    "name": "HAM",
    "lat": 39.648944,
    "lon": -0.301806,
    "addr": "AUTOPISTA AP-7 KM. 478, SAGUNTO, VALENCIA / VALÈNCIA",
    "priceDiesel": null,
    "priceGasolina": null
  },
  {
    "id": 10986,
    "name": "REPSOL",
    "lat": 39.662306,
    "lon": -0.239333,
    "addr": "POLIGONO PARCELA 37 POLIGONO 69, 37, SAGUNTO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.478,
    "priceGasolina": 1.538
  },
  {
    "id": 3875,
    "name": "REPSOL CARBURANTES SAGUNTO",
    "lat": 39.655500,
    "lon": -0.282833,
    "addr": "CARRETERA V-23 KM. 3,700, SAGUNTO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.489,
    "priceGasolina": 1.579
  },
  {
    "id": 4104,
    "name": "ENI",
    "lat": 39.651444,
    "lon": -0.301389,
    "addr": "AUTOPISTA AP-7 (MRG. IZDO.) KM. 479,5, SAGUNTO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.539,
    "priceGasolina": 1.619
  },
  {
    "id": 3856,
    "name": "MOEVE-CEPSA",
    "lat": 39.676306,
    "lon": -0.271833,
    "addr": "AVENIDA PAIS VALENCIANO, 27, SAGUNTO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.549
  },
  {
    "id": 4086,
    "name": "REPSOL",
    "lat": 39.632944,
    "lon": -0.296750,
    "addr": "CARRETERA V-23 KM. 0,5, SAGUNTO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.479,
    "priceGasolina": 1.559
  },
  {
    "id": 13774,
    "name": "PETROPRIX",
    "lat": 39.672306,
    "lon": -0.253000,
    "addr": "AVENIDA FAUSTO CARUANA, 59, SAGUNTO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.335,
    "priceGasolina": 1.375
  },
  {
    "id": 3800,
    "name": "PLENERGY",
    "lat": 39.672972,
    "lon": -0.255694,
    "addr": "CARRETERA 237 KM. , SAGUNTO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.335,
    "priceGasolina": 1.375
  },
  {
    "id": 4053,
    "name": "CEPSA",
    "lat": 39.684167,
    "lon": -0.266861,
    "addr": "CARRETERA N-340 KM. 935, SAGUNTO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.529,
    "priceGasolina": 1.569
  },
  {
    "id": 4111,
    "name": "ENI",
    "lat": 39.649528,
    "lon": -0.302250,
    "addr": "AUTOPISTA AP-7 (MRG.DCHO.) KM. 479,5, SAGUNTO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.539,
    "priceGasolina": 1.619
  },
  {
    "id": 3941,
    "name": "CEPSA",
    "lat": 39.672194,
    "lon": -0.310278,
    "addr": "CARRETERA N-234A KM. 3,2, SAGUNTO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.569
  },
  {
    "id": 9247,
    "name": "CARBURANTES SAGUNTO",
    "lat": 39.656694,
    "lon": -0.281972,
    "addr": "CTRA V-23 km 3,700, SAGUNTO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.359,
    "priceGasolina": 1.399
  },
  {
    "id": 3779,
    "name": "CARREFOUR",
    "lat": 39.672611,
    "lon": -0.249056,
    "addr": "CARRETERA SAGUNTO-PUERTO SAGUNTO KM. 2, SAGUNTO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.439,
    "priceGasolina": 1.489
  },
  {
    "id": 13359,
    "name": "RAPIDFUEL",
    "lat": 39.654861,
    "lon": -0.226056,
    "addr": "AVENIDA DEL PUERTO, 36, SAGUNTO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.339,
    "priceGasolina": 1.379
  },
  {
    "id": 11310,
    "name": "CEPSA",
    "lat": 39.721000,
    "lon": -0.245194,
    "addr": "CARRETERA FAURA-CANET S/N KM. S/N, SAGUNTO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.559
  },
  {
    "id": 14984,
    "name": "MOEVE-CEPSA",
    "lat": 39.673194,
    "lon": -0.275333,
    "addr": "CALLE VALENCIA, 106, SAGUNTO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.549
  },
  {
    "id": 14328,
    "name": "FACE PETROLEUM SAGUNTO",
    "lat": 39.671556,
    "lon": -0.264583,
    "addr": "AVENIDA DE LES MORERES, S/N, SAGUNTO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.339,
    "priceGasolina": 1.389
  },
  {
    "id": 16014,
    "name": "PLENERGY",
    "lat": 39.669389,
    "lon": -0.223611,
    "addr": "CALLE SERRA DE CORBERA, 1, PUERTO (EL), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.335,
    "priceGasolina": 1.375
  },
  {
    "id": 15525,
    "name": "MOLGAS",
    "lat": 39.643000,
    "lon": -0.260167,
    "addr": "AVENIDA SEQUIA DE LA TORRE, 13, PUERTO (EL), VALENCIA / VALÈNCIA",
    "priceDiesel": null,
    "priceGasolina": null
  },
  {
    "id": 15844,
    "name": "IDS",
    "lat": 39.642861,
    "lon": -0.260111,
    "addr": "AVENIDA SEQUIA DE LA TORRE, 13, PUERTO (EL), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": null
  },
  {
    "id": 12791,
    "name": "GASOPRIX",
    "lat": 39.662417,
    "lon": -0.240167,
    "addr": "CALLE PADRE CLARET, 97, PUERTO (EL), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.335,
    "priceGasolina": 1.375
  },
  {
    "id": 14380,
    "name": "BENZINA CARBURANTES",
    "lat": 39.667528,
    "lon": -0.238028,
    "addr": "AVENIDA JAUME ROIG, 8, PUERTO (EL), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.335,
    "priceGasolina": 1.375
  },
  {
    "id": 3956,
    "name": "REPSOL",
    "lat": 39.668056,
    "lon": -0.236472,
    "addr": "AVENIDA HISPANIDAD, SN, PUERTO (EL), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.469,
    "priceGasolina": 1.559
  },
  {
    "id": 15936,
    "name": "RAPIDFUEL",
    "lat": 39.683583,
    "lon": -0.268389,
    "addr": "CALLE PINTOR XIMO MICHAVILA, 2, ALMARDA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.339,
    "priceGasolina": 1.379
  },
  {
    "id": 3769,
    "name": "GALP",
    "lat": 39.555611,
    "lon": -0.486917,
    "addr": "POLIGONO POLIGONO 4, SN, SAN ANTONIO DE BENAGEBER, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.434,
    "priceGasolina": 1.544
  },
  {
    "id": 16138,
    "name": "PLENERGY",
    "lat": 39.552556,
    "lon": -0.487111,
    "addr": "CALLE PAPUT, 51, SAN ANTONIO DE BENAGEBER, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.265,
    "priceGasolina": 1.329
  },
  {
    "id": 12978,
    "name": "SAN ANTONIO OIL",
    "lat": 39.551139,
    "lon": -0.482556,
    "addr": "POLIGONO ISAAC PERAL, 2, SAN ANTONIO DE BENAGEBER, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.265,
    "priceGasolina": 1.329
  },
  {
    "id": 4092,
    "name": "PETROMAX",
    "lat": 39.567028,
    "lon": -0.493333,
    "addr": "CARRETERA VV-6042 KM. 0,6, SAN ANTONIO DE BENAGEBER, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.359,
    "priceGasolina": 1.459
  },
  {
    "id": 4019,
    "name": "BP  MARIOLA",
    "lat": 39.559972,
    "lon": -0.495917,
    "addr": "CARRETERA VALENCIA ADEMUZ KM. 13,1, SAN ANTONIO DE BENAGEBER, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.579
  },
  {
    "id": 15314,
    "name": "TEXAKO TRUCKS",
    "lat": 39.422278,
    "lon": -0.368361,
    "addr": "SENDA DE LES VAQUES,34, 34, SEDAVI, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.359
  },
  {
    "id": 8169,
    "name": "REPSOL ",
    "lat": 39.424333,
    "lon": -0.374000,
    "addr": "AUTOVIA V-31 (PISTA DE SILLA) km 11,275, SEDAVI, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.529,
    "priceGasolina": 1.599
  },
  {
    "id": 1874,
    "name": "EXOIL PISTA DE SILLA",
    "lat": 39.420778,
    "lon": -0.373750,
    "addr": "CAMI PONT DE PEDRA, 3, SEDAVI, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.419,
    "priceGasolina": 1.459
  },
  {
    "id": 11942,
    "name": "CEPSA",
    "lat": 39.424778,
    "lon": -0.373833,
    "addr": "AVENIDA DEL MEDITERRANEO, 10, SEDAVI, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.529,
    "priceGasolina": 1.579
  },
  {
    "id": 3865,
    "name": "A2OIL",
    "lat": 39.672889,
    "lon": -0.425306,
    "addr": "CARRETERA CV-310 KM. 21,700, SERRA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.389,
    "priceGasolina": 1.489
  },
  {
    "id": 4095,
    "name": "REPSOL",
    "lat": 39.456000,
    "lon": -0.904528,
    "addr": "AUTOVIA AUTOVIA A-3 KM. 306,5, SIETE AGUAS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.529,
    "priceGasolina": 1.599
  },
  {
    "id": 11189,
    "name": "REPSOL",
    "lat": 39.450333,
    "lon": -0.930250,
    "addr": "AUTOVIA AUTOVIA A-3 KM. 304, SIETE AGUAS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.539,
    "priceGasolina": 1.609
  },
  {
    "id": 11559,
    "name": "GLOBAL TANK SILLA",
    "lat": 39.355306,
    "lon": -0.420667,
    "addr": "AVENIDA L'AMET, 32, SILLA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.429
  },
  {
    "id": 11957,
    "name": "CEPSA",
    "lat": 39.372583,
    "lon": -0.426139,
    "addr": "CARRETERA CRTA.N.332 KM. 275,80, SILLA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.469,
    "priceGasolina": 1.539
  },
  {
    "id": 13599,
    "name": "COOP SILLA",
    "lat": 39.371250,
    "lon": -0.408306,
    "addr": "AVENIDA ALICANTE, 26, SILLA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.280,
    "priceGasolina": 1.370
  },
  {
    "id": 4077,
    "name": "REPSOL",
    "lat": 39.362944,
    "lon": -0.421250,
    "addr": "CL POLIGONO VII-C PARCELA 29 S.N., SILLA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.528,
    "priceGasolina": 1.548
  },
  {
    "id": 12552,
    "name": "MASOIL",
    "lat": 39.363694,
    "lon": -0.418472,
    "addr": "AVENIDA PICASSENT, 17, SILLA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.529
  },
  {
    "id": 3960,
    "name": "REPSOL",
    "lat": 39.364167,
    "lon": -0.407611,
    "addr": "CL AVENIDA ALICANTE, 70, SILLA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.489,
    "priceGasolina": 1.589
  },
  {
    "id": 3398,
    "name": "GASOPOTENZ",
    "lat": 39.045972,
    "lon": -0.310944,
    "addr": "CTRA. BARX KM-20,9 km 20.9, SIMAT DE LA VALLDIGNA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.329,
    "priceGasolina": 1.369
  },
  {
    "id": 1925,
    "name": "E.S. MIDES, S.L.",
    "lat": 39.273778,
    "lon": -0.374694,
    "addr": "CARRETERA NACIONAL 332 KM. 264,86, SOLLANA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.419,
    "priceGasolina": 1.494
  },
  {
    "id": 10542,
    "name": "E.S.VISA",
    "lat": 39.280861,
    "lon": -0.383417,
    "addr": "PLAZA CALVARIO, 13, SOLLANA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.399,
    "priceGasolina": 1.449
  },
  {
    "id": 3929,
    "name": "BP SUECA",
    "lat": 39.198750,
    "lon": -0.312306,
    "addr": "RONDA CABANYAL, 6, SUECA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.489,
    "priceGasolina": 1.619
  },
  {
    "id": 10841,
    "name": "ECONOMY CASH 24H",
    "lat": 39.207250,
    "lon": -0.319250,
    "addr": "CAMI VELL VALENCIA, S/N, SUECA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.449,
    "priceGasolina": 1.529
  },
  {
    "id": 14776,
    "name": "FUTURGASOIL",
    "lat": 39.214056,
    "lon": -0.306361,
    "addr": "AVENIDA DEL MAR, 44, SUECA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.349,
    "priceGasolina": 1.429
  },
  {
    "id": 3886,
    "name": "BP EL SEQUIAL",
    "lat": 39.209056,
    "lon": -0.309500,
    "addr": "AVENIDA DEL MAR, 5, , SUECA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.449,
    "priceGasolina": 1.529
  },
  {
    "id": 4031,
    "name": "GASEXPRESS SUECA",
    "lat": 39.197583,
    "lon": -0.302528,
    "addr": "CARRETERA N-332 KM. 254,5, SUECA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.399
  },
  {
    "id": 3958,
    "name": "REPSOL",
    "lat": 39.204722,
    "lon": -0.317694,
    "addr": "CR N-332, 256,1, SUECA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.619
  },
  {
    "id": 13358,
    "name": "BALLENOIL",
    "lat": 39.200472,
    "lon": -0.302139,
    "addr": "CALLE CIUTAT DE PAMPLONA, 40, SUECA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.399
  },
  {
    "id": 3907,
    "name": "REPSOL",
    "lat": 39.276389,
    "lon": -0.278889,
    "addr": "CARRETERA NAZARET-OLIVA KM. 21, PERELLO (EL), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.549
  },
  {
    "id": 3906,
    "name": "REPSOL",
    "lat": 39.275972,
    "lon": -0.278194,
    "addr": "CARRETERA NAZARET-OLIVA KM. 21, PERELLO (EL), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.549
  },
  {
    "id": 16179,
    "name": "GASEXPRESS TAVERNES",
    "lat": 39.069111,
    "lon": -0.273472,
    "addr": "AVINGUDA TAVERNES DE LA VALLDIGNA, 80, TAVERNES DE LA VALLDIGNA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.289,
    "priceGasolina": 1.319
  },
  {
    "id": 10276,
    "name": "UNITAT 2000",
    "lat": 39.068444,
    "lon": -0.271944,
    "addr": "CALLE FAROLA LA, 4, TAVERNES DE LA VALLDIGNA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.429,
    "priceGasolina": null
  },
  {
    "id": 10470,
    "name": "BP VALLDIGNA",
    "lat": 39.078028,
    "lon": -0.242667,
    "addr": "CARRETERA CTRA N 332 KM. 236, TAVERNES DE LA VALLDIGNA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.529,
    "priceGasolina": 1.599
  },
  {
    "id": 3888,
    "name": "LANDETE GIMENO",
    "lat": 39.068556,
    "lon": -0.273361,
    "addr": "AVENIDA DE LA VALLDGNA, 69, TAVERNES DE LA VALLDIGNA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.379,
    "priceGasolina": 1.449
  },
  {
    "id": 13654,
    "name": "GALP",
    "lat": 39.067028,
    "lon": -0.274583,
    "addr": "CALLE COSTERA DE LA, 19, TAVERNES DE LA VALLDIGNA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.289,
    "priceGasolina": 1.319
  },
  {
    "id": 14095,
    "name": "PETROENERGY",
    "lat": 39.077250,
    "lon": -0.251472,
    "addr": "CARRETERA CV-50, Nº 3 KM. 3, TAVERNES DE LA VALLDIGNA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.329
  },
  {
    "id": 3853,
    "name": "REPSOL",
    "lat": 39.086750,
    "lon": -0.247778,
    "addr": "CARRETERA NACIONAL 332 KM. 238, TAVERNES DE LA VALLDIGNA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.549,
    "priceGasolina": 1.649
  },
  {
    "id": 10009,
    "name": "E.S.TITAGUAS S.L",
    "lat": 39.862028,
    "lon": -1.083528,
    "addr": "CARRETERA VALENCIA ADEMUZ KM. 87, TITAGUAS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.549
  },
  {
    "id": 11597,
    "name": "GALP",
    "lat": 39.399722,
    "lon": -0.492361,
    "addr": "AUTOVIA A-7 KM. 519,3, TORRENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.564,
    "priceGasolina": 1.604
  },
  {
    "id": 3899,
    "name": "REPSOL",
    "lat": 39.439028,
    "lon": -0.456389,
    "addr": "CARRETERA CARRETERA DE PICANYA KM. 24, TORRENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.619
  },
  {
    "id": 11609,
    "name": "REPSOL",
    "lat": 39.421500,
    "lon": -0.504583,
    "addr": "PARTIDA TOLL L'ALBERCA, 19, TORRENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.599
  },
  {
    "id": 3936,
    "name": "CEPSA",
    "lat": 39.436917,
    "lon": -0.472389,
    "addr": "CALLE CAMI REIAL, 4, TORRENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.569
  },
  {
    "id": 12723,
    "name": "CERTECSION SL",
    "lat": 39.439028,
    "lon": -0.502861,
    "addr": "CALLE MAS DEL JUTGE, 149, TORRENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.329,
    "priceGasolina": 1.409
  },
  {
    "id": 12908,
    "name": "FENIX GESTION",
    "lat": 39.438167,
    "lon": -0.474639,
    "addr": "CARRETERA MAS DEL JUTGE KM. 21, TORRENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.219,
    "priceGasolina": 1.359
  },
  {
    "id": 13692,
    "name": "BALLENOIL",
    "lat": 39.440694,
    "lon": -0.457028,
    "addr": "CALLE PICANYA, 49, TORRENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.265,
    "priceGasolina": 1.335
  },
  {
    "id": 12707,
    "name": "BALLENOIL",
    "lat": 39.436306,
    "lon": -0.487028,
    "addr": "CALLE MAS DEL JUTGE, 2, TORRENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.219,
    "priceGasolina": 1.359
  },
  {
    "id": 12884,
    "name": "BENZINA",
    "lat": 39.441167,
    "lon": -0.456028,
    "addr": "CALLE MAUROS, 20, TORRENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.285,
    "priceGasolina": 1.355
  },
  {
    "id": 3870,
    "name": "GALP",
    "lat": 39.436806,
    "lon": -0.446528,
    "addr": "CR VV-3014, 1,2, TORRENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.449,
    "priceGasolina": 1.529
  },
  {
    "id": 3914,
    "name": "BP BERNABE MARI",
    "lat": 39.416417,
    "lon": -0.509778,
    "addr": "CARRETERA CV-405 KM. 3, TORRENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.549,
    "priceGasolina": 1.599
  },
  {
    "id": 11598,
    "name": "GALP",
    "lat": 39.400278,
    "lon": -0.491417,
    "addr": "AUTOVIA A-7 KM. 519,3, TORRENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.559,
    "priceGasolina": 1.599
  },
  {
    "id": 14583,
    "name": "SHELL",
    "lat": 39.420667,
    "lon": -0.502972,
    "addr": "CARRER TOLL L'ALBERCA (CV405), S/N, TORRENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.369,
    "priceGasolina": 1.439
  },
  {
    "id": 3809,
    "name": "REPSOL",
    "lat": 39.426944,
    "lon": -0.483444,
    "addr": "CALLE FERNANDO FURIO R, 4, TORRENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.609
  },
  {
    "id": 10270,
    "name": "BP TORRENTE",
    "lat": 39.438694,
    "lon": -0.479806,
    "addr": "CALLE MASIA DEL JUEZ, 12, TORRENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.589
  },
  {
    "id": 8901,
    "name": "GAS DEL MAS",
    "lat": 39.442778,
    "lon": -0.498667,
    "addr": "CALLE DELS LLIBRERS, 7, TORRENT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.329,
    "priceGasolina": 1.409
  },
  {
    "id": 12876,
    "name": "TAMOIL",
    "lat": 39.442111,
    "lon": -0.457917,
    "addr": "CALLE MAUROS, 8, MASIA DEL JUEZ, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.267,
    "priceGasolina": 1.337
  },
  {
    "id": 4037,
    "name": "CEPSA",
    "lat": 39.773694,
    "lon": -1.039528,
    "addr": "CARRETERA VALENCIA-ADEMUZ KM. 73,5, TUEJAR, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.449,
    "priceGasolina": 1.497
  },
  {
    "id": 3868,
    "name": "AS TURÍS",
    "lat": 39.389250,
    "lon": -0.696694,
    "addr": "CARRETERA ALBORACHE-SILLA KM. 9,4, TURIS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.349,
    "priceGasolina": 1.399
  },
  {
    "id": 3397,
    "name": "LA BARONIA DE TURIS COOP V",
    "lat": 39.390528,
    "lon": -0.698972,
    "addr": "POLIGONO PROYECTO, 1, TURIS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.304,
    "priceGasolina": 1.379
  },
  {
    "id": 15851,
    "name": "GALP-3CAMINOS UTIEL",
    "lat": 39.563000,
    "lon": -1.227361,
    "addr": "CALLE LAGAR, 5, UTIEL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.349,
    "priceGasolina": 1.419
  },
  {
    "id": 3909,
    "name": "REPSOL",
    "lat": 39.563583,
    "lon": -1.212861,
    "addr": "CARRETERA N-3 KM. 262, UTIEL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.599
  },
  {
    "id": 3882,
    "name": "CAMPSA",
    "lat": 39.563306,
    "lon": -1.197333,
    "addr": "CARRETERA N-III KM. 263,1, UTIEL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.599
  },
  {
    "id": 3910,
    "name": "REPSOL",
    "lat": 39.563000,
    "lon": -1.213667,
    "addr": "CARRETERA N-3 KM. 262, UTIEL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.599
  },
  {
    "id": 11482,
    "name": "COOP. VIRGEN DE LORETO",
    "lat": 39.619194,
    "lon": -1.282306,
    "addr": "CALLE SANTISIMO CRISTO ESQ. C/ LOS ALMACENES, S/N, CUEVAS (LAS), VALENCIA / VALÈNCIA",
    "priceDiesel": 1.254,
    "priceGasolina": null
  },
  {
    "id": 3836,
    "name": "REPSOL",
    "lat": 39.474333,
    "lon": -0.383944,
    "addr": "CALLE GUILLEM DE CASTRO, 68, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.589
  },
  {
    "id": 13071,
    "name": "GASEXPRESS PUERTO",
    "lat": 39.461194,
    "lon": -0.336222,
    "addr": "AVENIDA PUERTO DEL, 263, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.259,
    "priceGasolina": 1.339
  },
  {
    "id": 4130,
    "name": "GALP",
    "lat": 39.464528,
    "lon": -0.335667,
    "addr": "C/SERRERÍA, 14, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.369,
    "priceGasolina": 1.464
  },
  {
    "id": 14757,
    "name": "BALLENOIL",
    "lat": 39.474917,
    "lon": -0.333389,
    "addr": "CALLE LLUIS PEIXO, 50, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.259,
    "priceGasolina": 1.339
  },
  {
    "id": 3904,
    "name": "REPSOL",
    "lat": 39.458917,
    "lon": -0.371722,
    "addr": "CALLE CADIZ, 98, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.619
  },
  {
    "id": 3945,
    "name": "BALLENOIL",
    "lat": 39.462778,
    "lon": -0.362417,
    "addr": "AVENIDA REINO DE VALENCIA, 83, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.259,
    "priceGasolina": 1.339
  },
  {
    "id": 10327,
    "name": " E.S. SUR",
    "lat": 39.452639,
    "lon": -0.373222,
    "addr": "AVENIDA AUSIAS MARCH, 44, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.469,
    "priceGasolina": 1.499
  },
  {
    "id": 15141,
    "name": "NATURGY VALENCIA SUR",
    "lat": 39.452639,
    "lon": -0.373250,
    "addr": "AVENIDA AUSIAS MARCH, 44, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": null,
    "priceGasolina": null
  },
  {
    "id": 3767,
    "name": "REPSOL",
    "lat": 39.445111,
    "lon": -0.369806,
    "addr": "AVENIDA AUSIAS MARCH, 118, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.508,
    "priceGasolina": 1.609
  },
  {
    "id": 4093,
    "name": "REPSOL",
    "lat": 39.487694,
    "lon": -0.404472,
    "addr": "CL MAESTRO RODRIGO, S.N., VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.619
  },
  {
    "id": 3959,
    "name": "BP CAMPANAR",
    "lat": 39.481278,
    "lon": -0.399972,
    "addr": "AVENIDA MAESTRO RODRIGO, 31, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.589
  },
  {
    "id": 3772,
    "name": "CARREFOUR",
    "lat": 39.475611,
    "lon": -0.403806,
    "addr": "AVENIDA MANUEL DE FALLA, 13, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.399,
    "priceGasolina": 1.469
  },
  {
    "id": 3855,
    "name": "REPSOL",
    "lat": 39.478611,
    "lon": -0.401167,
    "addr": "CALLE VALLE DE LA BALLESTERA, 44, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.599
  },
  {
    "id": 4004,
    "name": "BP ARNAU",
    "lat": 39.488500,
    "lon": -0.405139,
    "addr": "AVENIDA MAESTRO RODRIGO, 76, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.589
  },
  {
    "id": 3768,
    "name": "GALP",
    "lat": 39.481722,
    "lon": -0.406417,
    "addr": "AVENIDA AVDA. GENERAL AVILES, ESQ. AVDA. 9 OCT., SN, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.474,
    "priceGasolina": 1.534
  },
  {
    "id": 13388,
    "name": "LION ENERGY",
    "lat": 39.478417,
    "lon": -0.404833,
    "addr": "CALLE VALLE DE LA BALLESTERA, 73, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.399,
    "priceGasolina": 1.509
  },
  {
    "id": 3819,
    "name": "GALP",
    "lat": 39.490306,
    "lon": -0.372028,
    "addr": "AVENIDA PRIMADO REIG, 10, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.474,
    "priceGasolina": 1.524
  },
  {
    "id": 3810,
    "name": "GALP/3CAMINOS-VALENCIA",
    "lat": 39.484722,
    "lon": -0.373778,
    "addr": "CALLE MILAGROSA, 15, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.339,
    "priceGasolina": 1.399
  },
  {
    "id": 10326,
    "name": " E.S. LA TORRETA",
    "lat": 39.483056,
    "lon": -0.378500,
    "addr": "CALLE LLANO DE LA ZAIDIA, 6, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.469,
    "priceGasolina": 1.499
  },
  {
    "id": 3857,
    "name": "REPSOL",
    "lat": 39.481417,
    "lon": -0.392083,
    "addr": "AVENIDA PIO XII, S/N, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.589
  },
  {
    "id": 15624,
    "name": "ALSA",
    "lat": 39.481333,
    "lon": -0.385417,
    "addr": "AVENIDA MENENDEZ PIDAL, 13, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.400,
    "priceGasolina": null
  },
  {
    "id": 3884,
    "name": "REPSOL ",
    "lat": 39.492694,
    "lon": -0.373833,
    "addr": "AVENIDA CONSTITUCION, 137, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.589
  },
  {
    "id": 4120,
    "name": "GALP",
    "lat": 39.489278,
    "lon": -0.360389,
    "addr": "CALLE EMILIO BARO, 69, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.589
  },
  {
    "id": 4080,
    "name": "REPSOL",
    "lat": 39.489583,
    "lon": -0.361194,
    "addr": "CALLE DOLORES MARQUES, 50, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.589
  },
  {
    "id": 15217,
    "name": "REPSOL",
    "lat": 39.493750,
    "lon": -0.357444,
    "addr": "CALLE EMILIO BARO, 85, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.589
  },
  {
    "id": 3963,
    "name": "REPSOL",
    "lat": 39.483306,
    "lon": -0.362472,
    "addr": "AVENIDA PRIMADO REIG, 76, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.579
  },
  {
    "id": 4036,
    "name": "REPSOL",
    "lat": 39.476250,
    "lon": -0.352306,
    "addr": "CALLE CLARIANO, 3, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.599
  },
  {
    "id": 3917,
    "name": "BP",
    "lat": 39.468722,
    "lon": -0.359417,
    "addr": "AV DE ARAGON, 6, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.599
  },
  {
    "id": 4073,
    "name": "REPSOL",
    "lat": 39.462944,
    "lon": -0.354472,
    "addr": "CL BALEARES, 20, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.599
  },
  {
    "id": 4088,
    "name": "REPSOL",
    "lat": 39.460972,
    "lon": -0.399417,
    "addr": "CL ARCHIDUQUE CARLOS, 70, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.609
  },
  {
    "id": 4011,
    "name": "CEPSA",
    "lat": 39.467000,
    "lon": -0.390806,
    "addr": "AVENIDA DEL CID, 5, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.469,
    "priceGasolina": 1.539
  },
  {
    "id": 1908,
    "name": "TAXCO",
    "lat": 39.457833,
    "lon": -0.409278,
    "addr": "CL DELS GREMITS, 10 (POLIG.VARA DE QUART), VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.359,
    "priceGasolina": 1.429
  },
  {
    "id": 10851,
    "name": "AYAFUEL",
    "lat": 39.457750,
    "lon": -0.409306,
    "addr": "CALLE DELS GREMIS, 8, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.305,
    "priceGasolina": 1.375
  },
  {
    "id": 4129,
    "name": "GALP",
    "lat": 39.456361,
    "lon": -0.405417,
    "addr": "C/ Pedrapriquers, 9 (Esq. Archiduque Carlos), VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.464,
    "priceGasolina": 1.524
  },
  {
    "id": 12866,
    "name": "CEPSA",
    "lat": 39.457056,
    "lon": -0.401361,
    "addr": "AVENIDA TRES CRUCES, 109, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.479,
    "priceGasolina": 1.589
  },
  {
    "id": 14701,
    "name": "PLENERGY",
    "lat": 39.455778,
    "lon": -0.397194,
    "addr": "CALLE CAMPO CRESPO, 40, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.309,
    "priceGasolina": 1.379
  },
  {
    "id": 3971,
    "name": "BP",
    "lat": 39.459083,
    "lon": -0.406111,
    "addr": "CALLE FOGAINERS DELS, S/N, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.579
  },
  {
    "id": 16216,
    "name": "GASEXPRESS TRES CRUCES",
    "lat": 39.459333,
    "lon": -0.403806,
    "addr": "AVENIDA TRES CRUCES, 48, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.369
  },
  {
    "id": 13739,
    "name": "NATURGY",
    "lat": 39.458028,
    "lon": -0.409417,
    "addr": "CALLE GREMIS DELS, 10, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": null,
    "priceGasolina": null
  },
  {
    "id": 3996,
    "name": "BP CASTILVIEJO",
    "lat": 39.457000,
    "lon": -0.404306,
    "addr": "CALLE DELS COETERS, 14, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.589
  },
  {
    "id": 3832,
    "name": "REPSOL",
    "lat": 39.462639,
    "lon": -0.406444,
    "addr": "CALLE TRAGINERS DELS, 2, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.529,
    "priceGasolina": 1.619
  },
  {
    "id": 3780,
    "name": "CARREFOUR",
    "lat": 39.464750,
    "lon": -0.416444,
    "addr": "PLAZA DE EUROPA, 1, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.399,
    "priceGasolina": 1.469
  },
  {
    "id": 3399,
    "name": "GALP",
    "lat": 39.441167,
    "lon": -0.402694,
    "addr": "PARTIDA ZAFRANAR CTRA. P,8, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.519
  },
  {
    "id": 15035,
    "name": "Q8",
    "lat": 39.451306,
    "lon": -0.394194,
    "addr": "AVENIDA GASPAR AGUILAR, 96, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.449,
    "priceGasolina": 1.499
  },
  {
    "id": 3885,
    "name": "BP LA CRUZ",
    "lat": 39.448556,
    "lon": -0.385306,
    "addr": "CALLE SAN VICENTE MARTIR, 297, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.589
  },
  {
    "id": 15343,
    "name": "TEXAKO TRUCKS",
    "lat": 39.440056,
    "lon": -0.404583,
    "addr": "CAMINO TRES CRUCES, CV-404, 5, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.500,
    "priceGasolina": 1.490
  },
  {
    "id": 14747,
    "name": "GASEXPRESS",
    "lat": 39.457194,
    "lon": -0.394944,
    "addr": "CALLE PIO XI, 41, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.309,
    "priceGasolina": 1.379
  },
  {
    "id": 3847,
    "name": "REPSOL",
    "lat": 39.435944,
    "lon": -0.350611,
    "addr": "CAMI DE ENCORTS, 231, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.459,
    "priceGasolina": 1.549
  },
  {
    "id": 13956,
    "name": "CARRREFOUR",
    "lat": 39.452472,
    "lon": -0.357750,
    "addr": "AVENIDA PROFESOR LÓPEZ PIÑERO, 16, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.399,
    "priceGasolina": 1.469
  },
  {
    "id": 3991,
    "name": "MOEVE",
    "lat": 39.449278,
    "lon": -0.348639,
    "addr": "CARRETERA V-15 KM. 1,9, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.539,
    "priceGasolina": 1.579
  },
  {
    "id": 4074,
    "name": "REPSOL",
    "lat": 39.458944,
    "lon": -0.340306,
    "addr": "CALLE IBIZA, 31, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.499,
    "priceGasolina": 1.589
  },
  {
    "id": 3889,
    "name": "REPSOL",
    "lat": 39.452417,
    "lon": -0.334139,
    "addr": "CAMINO MORERAS, 58, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.489,
    "priceGasolina": 1.589
  },
  {
    "id": 15705,
    "name": "TRANSPORTES GENERALES ORTEGA SL",
    "lat": 39.447833,
    "lon": -0.340750,
    "addr": "CARRETERA DEL RIU KM. 39, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.294,
    "priceGasolina": null
  },
  {
    "id": 4075,
    "name": "REPSOL",
    "lat": 39.473694,
    "lon": -0.336528,
    "addr": "CAMINO CABAÑAL, 25, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.489,
    "priceGasolina": 1.589
  },
  {
    "id": 8551,
    "name": "SHELL",
    "lat": 39.463556,
    "lon": -0.337222,
    "addr": "CALLE SERRERIA, 19, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.369,
    "priceGasolina": 1.469
  },
  {
    "id": 4028,
    "name": "FULL & GO",
    "lat": 39.464194,
    "lon": -0.347778,
    "addr": "AVENIDA AV AL PUERTO, 150, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.379
  },
  {
    "id": 8340,
    "name": "FULL & GO",
    "lat": 39.464000,
    "lon": -0.345722,
    "addr": "AVENIDA PUERTO DEL, 147, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.379
  },
  {
    "id": 12259,
    "name": "MOEVE",
    "lat": 39.497833,
    "lon": -0.383278,
    "addr": "AVENIDA HERMANOS MACHADO, 139, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.499
  },
  {
    "id": 4076,
    "name": "REPSOL",
    "lat": 39.458972,
    "lon": -0.372000,
    "addr": "AVENIDA JUAN XXIII, 64, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.589
  },
  {
    "id": 13758,
    "name": "PLENERGY",
    "lat": 39.497083,
    "lon": -0.381444,
    "addr": "CALLE CAMINO DE MONCADA, 127, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.359,
    "priceGasolina": 1.409
  },
  {
    "id": 3984,
    "name": "REPSOL",
    "lat": 39.516778,
    "lon": -0.360083,
    "addr": "LUGAR CASAS BARCENA, 2, CASAS DE BARCENA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.486,
    "priceGasolina": 1.587
  },
  {
    "id": 3891,
    "name": "CEPSA",
    "lat": 39.561306,
    "lon": -0.431972,
    "addr": "CARRETERA V-6044 KM. 6,3, MASARROCHOS, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.569,
    "priceGasolina": 1.579
  },
  {
    "id": 13202,
    "name": "REPSOL",
    "lat": 39.494611,
    "lon": -0.403278,
    "addr": "AVENIDA CORTS VALENCIANES DE LES, 57, BENIMAMET-BENIFERRI, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.509,
    "priceGasolina": 1.609
  },
  {
    "id": 8364,
    "name": "LB ENERGIA",
    "lat": 39.487917,
    "lon": -0.398528,
    "addr": "AVENIDA CORTES VALENCIANAS, 3, BENIMAMET-BENIFERRI, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.329,
    "priceGasolina": 1.389
  },
  {
    "id": 3943,
    "name": "BP LA DEHESA",
    "lat": 39.392972,
    "lon": -0.330806,
    "addr": "CALLE CARRER DEL RIU, 513, CASTELLAR-OLIVERAL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.589
  },
  {
    "id": 4041,
    "name": "BP PINEDO",
    "lat": 39.420722,
    "lon": -0.339917,
    "addr": "CARRERA DEL RIU, 317, CASTELLAR-OLIVERAL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.589
  },
  {
    "id": 1887,
    "name": "ESTACION DE SERVICIO SORIANO S.L.",
    "lat": 39.513194,
    "lon": -0.386861,
    "addr": "CAMINO MONCADA, 343, VALENCIA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.409,
    "priceGasolina": 1.459
  },
  {
    "id": 3827,
    "name": "PETRONOR",
    "lat": 38.900611,
    "lon": -0.688111,
    "addr": "CARRETERA ESTACION KM. S/N, VALLADA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.489,
    "priceGasolina": 1.549
  },
  {
    "id": 10937,
    "name": "MLC",
    "lat": 38.894556,
    "lon": -0.724833,
    "addr": "AUTOVIA A-35 KM. 26, VALLADA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.561,
    "priceGasolina": 1.599
  },
  {
    "id": 12715,
    "name": "BENZINERA VILAMARXANT",
    "lat": 39.562694,
    "lon": -0.635000,
    "addr": "POLIGONO ENCHILAGAR DEL RULLO, CALLE 12,, 9, VILAMARXANT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.379
  },
  {
    "id": 3790,
    "name": "REPSOL",
    "lat": 39.572167,
    "lon": -0.624333,
    "addr": "CARRETERA CV-50 KM. 89,9, VILAMARXANT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.539,
    "priceGasolina": 1.625
  },
  {
    "id": 11906,
    "name": "RURAL SAN VICENTE FERRER",
    "lat": 39.561667,
    "lon": -0.633306,
    "addr": "POLIGONO ENCHIGALAN DEL RULLO PARCELA 72, 72, VILAMARXANT, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.289,
    "priceGasolina": 1.359
  },
  {
    "id": 3792,
    "name": "E.S. VILLALONGA",
    "lat": 38.889333,
    "lon": -0.208750,
    "addr": "CARRETERA CR VL-1012 A GANDIA 1VL-1012 KM. 1 MARGEN I KM. 1, VILLALONGA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.479,
    "priceGasolina": 1.569
  },
  {
    "id": 10121,
    "name": "TOSCANA LOW COST",
    "lat": 39.069167,
    "lon": -0.522056,
    "addr": "CARRETERA CV 560 KM. 1,61, CASTELLÓ DE LA RIBERA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.319,
    "priceGasolina": 1.389
  },
  {
    "id": 9081,
    "name": "MASIP",
    "lat": 39.076806,
    "lon": -0.507083,
    "addr": "CALLE DIPUTACION, 22, CASTELLÓ DE LA RIBERA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.319,
    "priceGasolina": 1.389
  },
  {
    "id": 12000,
    "name": "CEPSA CANONCHE",
    "lat": 39.061444,
    "lon": -0.543000,
    "addr": "AUTOVIA A7 KM. 855,600, CASTELLÓ DE LA RIBERA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.449,
    "priceGasolina": 1.517
  },
  {
    "id": 13117,
    "name": "GASEXPRESS",
    "lat": 39.064694,
    "lon": -0.538222,
    "addr": "AREA, ARRABAL EL PLA, 2, CASTELLÓ DE LA RIBERA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.309,
    "priceGasolina": 1.379
  },
  {
    "id": 12989,
    "name": "JEISER OIL",
    "lat": 39.736167,
    "lon": -0.818750,
    "addr": "POLIGONO LA LOMA PARCELA 10, 10, VILLAR DEL ARZOBISPO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.309,
    "priceGasolina": 1.409
  },
  {
    "id": 1872,
    "name": "(SIN RÓTULO)",
    "lat": 39.726000,
    "lon": -0.833944,
    "addr": "PTDA. DE LAS SUERTES (SAN VICENTE ), VILLAR DEL ARZOBISPO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.309,
    "priceGasolina": null
  },
  {
    "id": 4029,
    "name": "ESTACION DE SERVICIO PORTER, S.L.",
    "lat": 39.732722,
    "lon": -0.821778,
    "addr": "CL AVENIDA JORGE DE AUSTRIA, 7, VILLAR DEL ARZOBISPO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.439,
    "priceGasolina": 1.499
  },
  {
    "id": 3776,
    "name": "GALP",
    "lat": 39.525889,
    "lon": -1.437167,
    "addr": "CARRETERA N III KM. 255,08, VILLARGORDO DEL CABRIEL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.534,
    "priceGasolina": 1.604
  },
  {
    "id": 4005,
    "name": "GALP",
    "lat": 39.528806,
    "lon": -1.433389,
    "addr": "CARRETERA N III KM. 0, VILLARGORDO DEL CABRIEL, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.534,
    "priceGasolina": 1.604
  },
  {
    "id": 4125,
    "name": "GALP",
    "lat": 39.532389,
    "lon": -0.366778,
    "addr": "CARRETERA 304 KM. 2,8, VINALESA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.496,
    "priceGasolina": 1.566
  },
  {
    "id": 10309,
    "name": "REPSOL",
    "lat": 38.994389,
    "lon": -0.524472,
    "addr": "CAMINO CM DEL CEMENTERI, S/N, XATIVA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.559,
    "priceGasolina": 1.649
  },
  {
    "id": 15367,
    "name": "SIN ROTULO",
    "lat": 39.001722,
    "lon": -0.526861,
    "addr": "CARRETERA N-340 XATIVA-LLOSA DE RANES KM. SN, XATIVA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.267,
    "priceGasolina": null
  },
  {
    "id": 12933,
    "name": "BALLENOIL",
    "lat": 38.996222,
    "lon": -0.513389,
    "addr": "CARRETERA ALZIRA KM. 13, XATIVA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.247,
    "priceGasolina": 1.347
  },
  {
    "id": 4024,
    "name": "CEPSA",
    "lat": 38.990583,
    "lon": -0.513389,
    "addr": "PLAZA ESPAÑA, 1, XATIVA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.511,
    "priceGasolina": 1.565
  },
  {
    "id": 12797,
    "name": "LOW COST CIRUGEDA",
    "lat": 38.998500,
    "lon": -0.526889,
    "addr": "CAMI CEMENTERI, 5, XATIVA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.279,
    "priceGasolina": 1.379
  },
  {
    "id": 9672,
    "name": "PLENERGY",
    "lat": 38.996361,
    "lon": -0.521528,
    "addr": "CALLE VIA SERVICIO POLIGONO IND. F, 18, XATIVA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.247,
    "priceGasolina": 1.347
  },
  {
    "id": 14472,
    "name": "+B ENERGIAS",
    "lat": 38.997250,
    "lon": -0.512611,
    "addr": "CALLE PROYECTO MOLA 3, 6, XATIVA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.257,
    "priceGasolina": 1.347
  },
  {
    "id": 4109,
    "name": "BP AP7 LA SAFOR VALENCIA",
    "lat": 39.039056,
    "lon": -0.226417,
    "addr": "AUTOPISTA AP-7 (MRG.IZDO.) KM. 570, XERACO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.589
  },
  {
    "id": 8170,
    "name": "MEROIL",
    "lat": 39.040556,
    "lon": -0.215528,
    "addr": "CARRETERA LA PLAYA KM. 1,5, XERACO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.469,
    "priceGasolina": 1.569
  },
  {
    "id": 4102,
    "name": "CEPSA",
    "lat": 39.046917,
    "lon": -0.225639,
    "addr": "CARRETERA N-332 KM. 204,6, XERACO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.469,
    "priceGasolina": 1.585
  },
  {
    "id": 4110,
    "name": "BP AP7 LA SAFOR ALICANTE",
    "lat": 39.040833,
    "lon": -0.228139,
    "addr": "AUTOPISTA AP-7 (MRG.DCHO.) KM. 570, XERACO, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.519,
    "priceGasolina": 1.589
  },
  {
    "id": 3828,
    "name": "GAX",
    "lat": 39.459944,
    "lon": -0.435333,
    "addr": "CALLE LES MORERES, 39, XIRIVELLA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.375
  },
  {
    "id": 15148,
    "name": "PLENERGY",
    "lat": 39.463722,
    "lon": -0.439833,
    "addr": "CALLE RAJOLAR, EL, 4, XIRIVELLA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.295,
    "priceGasolina": 1.359
  },
  {
    "id": 3965,
    "name": "FULL & GO",
    "lat": 39.464250,
    "lon": -0.434750,
    "addr": "AV  CAMI NOU, 180, XIRIVELLA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.299,
    "priceGasolina": 1.379
  },
  {
    "id": 14252,
    "name": "SCVA VIRGEN DESAMPARADOS",
    "lat": 39.385444,
    "lon": -0.814667,
    "addr": "AVENIDA DIPUTACIÓN, 74, YATOVA, VALENCIA / VALÈNCIA",
    "priceDiesel": 1.389,
    "priceGasolina": 1.479
  }
]
