"use strict";
// THE CITIES
const cities = {
  AG: [{ name: "Saint John's", lat: 17.1274, lon: -61.8468 }],
  AI: [{ name: "The Valley", lat: 18.217, lon: -63.0578 }],
  AL: [
    { name: "Tirana", lat: 41.3275, lon: 19.8187 },
    { name: "Durres", lat: 41.3246, lon: 19.442 },
    { name: "Vlore", lat: 40.4667, lon: 19.4833 },
  ],
  AM: [
    { name: "Yerevan", lat: 40.1872, lon: 44.5152 },
    { name: "Gyumri", lat: 40.7942, lon: 43.8453 },
  ],
  AO: [
    { name: "Luanda", lat: -8.8368, lon: 13.2343 },
    { name: "Huambo", lat: -12.7761, lon: 15.7396 },
  ],
  AW: [{ name: "Oranjestad", lat: 12.5246, lon: -70.0265 }],
  AX: [{ name: "Mariehamn", lat: 60.0969, lon: 19.9348 }],
  BA: [
    { name: "Sarajevo", lat: 43.8563, lon: 18.4131 },
    { name: "Banja Luka", lat: 44.7722, lon: 17.191 },
    { name: "Mostar", lat: 43.3438, lon: 17.8078 },
  ],
  BB: [{ name: "Bridgetown", lat: 13.0975, lon: -59.6167 }],
  BD: [
    { name: "Dhaka", lat: 23.8103, lon: 90.4125 },
    { name: "Chittagong", lat: 22.3569, lon: 91.7832 },
    { name: "Sylhet", lat: 24.8949, lon: 91.8687 },
  ],
  BG: [
    { name: "Sofia", lat: 42.6977, lon: 23.3219 },
    { name: "Plovdiv", lat: 42.1354, lon: 24.7453 },
    { name: "Varna", lat: 43.2141, lon: 27.9147 },
  ],
  BJ: [
    { name: "Cotonou", lat: 6.3654, lon: 2.4183 },
    { name: "Porto-Novo", lat: 6.4969, lon: 2.6289 },
  ],
  BL: [{ name: "Gustavia", lat: 17.8958, lon: -62.8508 }],
  BM: [{ name: "Hamilton", lat: 32.2942, lon: -64.7839 }],
  BO: [
    { name: "La Paz", lat: -16.5, lon: -68.15 },
    { name: "Santa Cruz", lat: -17.7833, lon: -63.1833 },
    { name: "Cochabamba", lat: -17.3895, lon: -66.1568 },
  ],
  BQ: [{ name: "Kralendijk", lat: 12.1433, lon: -68.2683 }],
  BS: [
    { name: "Nassau", lat: 25.048, lon: -77.3554 },
    { name: "Freeport", lat: 26.5333, lon: -78.7 },
  ],
  BW: [
    { name: "Gaborone", lat: -24.6541, lon: 25.9087 },
    { name: "Francistown", lat: -21.1667, lon: 27.5 },
  ],
  BY: [
    { name: "Minsk", lat: 53.9045, lon: 27.5615 },
    { name: "Grodno", lat: 53.6884, lon: 23.8258 },
  ],
  BZ: [
    { name: "Belmopan", lat: 17.2514, lon: -88.759 },
    { name: "Belize City", lat: 17.251, lon: -88.759 },
  ],
  CD: [
    { name: "Kinshasa", lat: -4.3217, lon: 15.3222 },
    { name: "Lubumbashi", lat: -11.6609, lon: 27.4794 },
    { name: "Goma", lat: -1.6796, lon: 29.2285 },
  ],
  CG: [
    { name: "Brazzaville", lat: -4.2694, lon: 15.2716 },
    { name: "Pointe-Noire", lat: -4.7761, lon: 11.8635 },
  ],
  CO: [
    { name: "Bogota", lat: 4.711, lon: -74.0721 },
    { name: "Medellin", lat: 6.2442, lon: -75.5812 },
    { name: "Cali", lat: 3.4516, lon: -76.532 },
  ],
  CR: [
    { name: "San Jose", lat: 9.9281, lon: -84.0907 },
    { name: "Liberia", lat: 10.633, lon: -85.438 },
  ],
  CU: [
    { name: "Havana", lat: 23.1136, lon: -82.3666 },
    { name: "Santiago de Cuba", lat: 20.0247, lon: -75.8219 },
  ],
  CW: [{ name: "Willemstad", lat: 12.1224, lon: -68.8824 }],
  CY: [
    { name: "Nicosia", lat: 35.1856, lon: 33.3823 },
    { name: "Limassol", lat: 34.6786, lon: 33.0413 },
  ],
  DM: [{ name: "Roseau", lat: 15.3017, lon: -61.3881 }],
  DO: [
    { name: "Santo Domingo", lat: 18.4861, lon: -69.9312 },
    { name: "Santiago", lat: 19.4517, lon: -70.697 },
    { name: "Punta Cana", lat: 18.582, lon: -68.4055 },
  ],
  EC: [
    { name: "Quito", lat: -0.1807, lon: -78.4678 },
    { name: "Guayaquil", lat: -2.17, lon: -79.9224 },
  ],
  EE: [
    { name: "Tallinn", lat: 59.437, lon: 24.7536 },
    { name: "Tartu", lat: 58.378, lon: 26.729 },
  ],
  FK: [{ name: "Stanley", lat: -51.6938, lon: -57.8597 }],
  FO: [
    { name: "Torshavn", lat: 62.0107, lon: -6.7741 },
    { name: "Klaksvik", lat: 62.2266, lon: -6.589 },
  ],
  GA: [
    { name: "Libreville", lat: 0.3901, lon: 9.4544 },
    { name: "Port-Gentil", lat: -0.7193, lon: 8.7815 },
  ],
  GD: [{ name: "Saint George's", lat: 12.0527, lon: -61.7517 }],
  GE: [
    { name: "Tbilisi", lat: 41.6938, lon: 44.8015 },
    { name: "Batumi", lat: 41.6167, lon: 41.6367 },
    { name: "Kutaisi", lat: 42.2679, lon: 42.6878 },
  ],
  GF: [{ name: "Cayenne", lat: 4.9224, lon: -52.3135 }],
  GG: [{ name: "Saint Peter Port", lat: 49.466, lon: -2.5522 }],
  GH: [
    { name: "Accra", lat: 5.56, lon: -0.2057 },
    { name: "Kumasi", lat: 6.6885, lon: -1.6244 },
  ],
  GI: [{ name: "Gibraltar", lat: 36.1408, lon: -5.3536 }],
  GL: [
    { name: "Nuuk", lat: 64.1814, lon: -51.6941 },
    { name: "Sisimiut", lat: 66.9395, lon: -53.6735 },
  ],
  GM: [{ name: "Banjul", lat: 13.4531, lon: -16.5775 }],
  GP: [{ name: "Basse-Terre", lat: 15.9985, lon: -61.729 }],
  GT: [
    { name: "Guatemala City", lat: 14.6349, lon: -90.5069 },
    { name: "Antigua", lat: 14.5586, lon: -90.7295 },
  ],
  GY: [{ name: "Georgetown", lat: 6.8013, lon: -58.1551 }],
  HK: [{ name: "Hong Kong", lat: 22.3193, lon: 114.1694 }],
  HN: [
    { name: "Tegucigalpa", lat: 14.0723, lon: -87.2062 },
    { name: "San Pedro Sula", lat: 15.5, lon: -88.0333 },
  ],
  HR: [
    { name: "Zagreb", lat: 45.815, lon: 15.9819 },
    { name: "Split", lat: 43.5081, lon: 16.4402 },
    { name: "Dubrovnik", lat: 42.6507, lon: 18.0944 },
  ],
  HT: [{ name: "Port-au-Prince", lat: 18.5944, lon: -72.3074 }],
  HU: [
    { name: "Budapest", lat: 47.4979, lon: 19.0402 },
    { name: "Debrecen", lat: 47.5316, lon: 21.6273 },
  ],
  ID: [
    { name: "Jakarta", lat: -6.2088, lon: 106.8456 },
    { name: "Bali", lat: -8.3405, lon: 115.092 },
    { name: "Surabaya", lat: -7.2575, lon: 112.7521 },
  ],
  IM: [{ name: "Douglas", lat: 54.1524, lon: -4.4861 }],
  IS: [
    { name: "Reykjavik", lat: 64.1355, lon: -21.8954 },
    { name: "Akureyri", lat: 65.6835, lon: -18.0878 },
  ],
  JE: [{ name: "Saint Helier", lat: 49.1858, lon: -2.1086 }],
  JM: [
    { name: "Kingston", lat: 17.997, lon: -76.7936 },
    { name: "Montego Bay", lat: 18.4762, lon: -77.8939 },
  ],
  KE: [
    { name: "Nairobi", lat: -1.2921, lon: 36.8219 },
    { name: "Mombasa", lat: -4.0435, lon: 39.6682 },
  ],
  KH: [
    { name: "Phnom Penh", lat: 11.5564, lon: 104.9282 },
    { name: "Siem Reap", lat: 13.3671, lon: 103.8448 },
  ],
  KN: [{ name: "Basseterre", lat: 17.2948, lon: -62.7261 }],
  KY: [{ name: "George Town", lat: 19.2866, lon: -81.3744 }],
  KZ: [
    { name: "Astana", lat: 51.1801, lon: 71.446 },
    { name: "Almaty", lat: 43.222, lon: 76.8512 },
    { name: "Shymkent", lat: 42.3, lon: 69.6 },
  ],
  LC: [{ name: "Castries", lat: 14.0101, lon: -60.9875 }],
  LI: [{ name: "Vaduz", lat: 47.141, lon: 9.5209 }],
  LS: [{ name: "Maseru", lat: -29.3167, lon: 27.4833 }],
  LT: [
    { name: "Vilnius", lat: 54.6872, lon: 25.2797 },
    { name: "Kaunas", lat: 54.8985, lon: 23.9036 },
  ],
  LU: [{ name: "Luxembourg City", lat: 49.6116, lon: 6.1319 }],
  LV: [
    { name: "Riga", lat: 56.946, lon: 24.1059 },
    { name: "Jurmala", lat: 56.9681, lon: 23.7703 },
  ],
  MA: [
    { name: "Rabat", lat: 34.0209, lon: -6.8416 },
    { name: "Casablanca", lat: 33.5731, lon: -7.5898 },
    { name: "Marrakech", lat: 31.6295, lon: -7.9811 },
  ],
  MC: [{ name: "Monaco", lat: 43.7384, lon: 7.4246 }],
  MD: [
    { name: "Chisinau", lat: 47.0105, lon: 28.8638 },
    { name: "Balti", lat: 47.7617, lon: 27.9289 },
  ],
  ME: [
    { name: "Podgorica", lat: 42.4304, lon: 19.2594 },
    { name: "Kotor", lat: 42.4247, lon: 18.7712 },
  ],
  MF: [{ name: "Marigot", lat: 18.0731, lon: -63.0822 }],
  MG: [
    { name: "Antananarivo", lat: -18.8792, lon: 47.5079 },
    { name: "Toamasina", lat: -18.1492, lon: 49.4023 },
  ],
  MK: [
    { name: "Skopje", lat: 41.9981, lon: 21.4254 },
    { name: "Ohrid", lat: 41.1231, lon: 20.8016 },
  ],
  MN: [{ name: "Ulaanbaatar", lat: 47.8864, lon: 106.9057 }],
  MQ: [{ name: "Fort-de-France", lat: 14.6037, lon: -61.0686 }],
  MS: [{ name: "Brades", lat: 16.7931, lon: -62.2148 }],
  MT: [
    { name: "Valletta", lat: 35.8997, lon: 14.5147 },
    { name: "Sliema", lat: 35.9122, lon: 14.5017 },
  ],
  MZ: [
    { name: "Maputo", lat: -25.9692, lon: 32.5732 },
    { name: "Beira", lat: -19.8436, lon: 34.8389 },
  ],
  NA: [
    { name: "Windhoek", lat: -22.5609, lon: 17.0658 },
    { name: "Swakopmund", lat: -22.6784, lon: 14.5264 },
  ],
  NE: [{ name: "Niamey", lat: 13.5137, lon: 2.1098 }],
  NG: [
    { name: "Lagos", lat: 6.5244, lon: 3.3792 },
    { name: "Abuja", lat: 9.0579, lon: 7.4951 },
    { name: "Kano", lat: 12.0, lon: 8.5167 },
  ],
  NI: [
    { name: "Managua", lat: 12.1364, lon: -86.2966 },
    { name: "Leon", lat: 12.4379, lon: -86.8782 },
  ],
  NU: [{ name: "Alofi", lat: -19.055, lon: -169.9186 }],
  PA: [
    { name: "Panama City", lat: 8.9936, lon: -79.5197 },
    { name: "Colon", lat: 9.359, lon: -79.9005 },
  ],
  PE: [
    { name: "Lima", lat: -12.0464, lon: -77.0428 },
    { name: "Cusco", lat: -13.5319, lon: -71.9675 },
    { name: "Arequipa", lat: -16.409, lon: -71.5375 },
  ],
  PG: [{ name: "Port Moresby", lat: -9.4438, lon: 147.1803 }],
  PH: [
    { name: "Manila", lat: 14.5995, lon: 120.9842 },
    { name: "Cebu", lat: 10.3157, lon: 123.8854 },
    { name: "Davao", lat: 7.1907, lon: 125.4553 },
  ],
  PM: [{ name: "Saint-Pierre", lat: 46.7761, lon: -56.1781 }],
  PN: [{ name: "Adamstown", lat: -25.066, lon: -130.101 }],
  PR: [
    { name: "San Juan", lat: 18.4655, lon: -66.1057 },
    { name: "Ponce", lat: 18.0111, lon: -66.6141 },
  ],
  PW: [{ name: "Ngerulmud", lat: 7.5006, lon: 134.6242 }],
  PY: [
    { name: "Asuncion", lat: -25.2867, lon: -57.647 },
    { name: "Ciudad del Este", lat: -25.5097, lon: -54.6119 },
  ],
  RO: [
    { name: "Bucharest", lat: 44.4268, lon: 26.1025 },
    { name: "Cluj-Napoca", lat: 46.7712, lon: 23.6236 },
    { name: "Timisoara", lat: 45.7489, lon: 21.2087 },
  ],
  RS: [
    { name: "Belgrade", lat: 44.7866, lon: 20.4489 },
    { name: "Novi Sad", lat: 45.2671, lon: 19.8335 },
  ],
  RU: [
    { name: "Moscow", lat: 55.7558, lon: 37.6173 },
    { name: "Saint Petersburg", lat: 59.9311, lon: 30.3609 },
    { name: "Novosibirsk", lat: 55.0084, lon: 82.9357 },
  ],
  SC: [{ name: "Victoria", lat: -4.6191, lon: 55.4513 }],
  SI: [
    { name: "Ljubljana", lat: 46.0569, lon: 14.5058 },
    { name: "Maribor", lat: 46.5547, lon: 15.6459 },
  ],
  SJ: [{ name: "Longyearbyen", lat: 78.2232, lon: 15.6267 }],
  SK: [
    { name: "Bratislava", lat: 48.1486, lon: 17.1077 },
    { name: "Kosice", lat: 48.7164, lon: 21.2611 },
  ],
  SM: [{ name: "San Marino", lat: 43.9424, lon: 12.4578 }],
  SR: [{ name: "Paramaribo", lat: 5.852, lon: -55.2038 }],
  SV: [
    { name: "San Salvador", lat: 13.6929, lon: -89.2182 },
    { name: "Santa Ana", lat: 13.9944, lon: -89.5597 },
  ],
  SX: [{ name: "Philipsburg", lat: 18.0237, lon: -63.0458 }],
  TC: [{ name: "Cockburn Town", lat: 21.4612, lon: -71.1419 }],
  TN: [
    { name: "Tunis", lat: 36.8065, lon: 10.1815 },
    { name: "Sfax", lat: 34.7406, lon: 10.7603 },
    { name: "Sousse", lat: 35.8245, lon: 10.6346 },
  ],
  TT: [
    { name: "Port of Spain", lat: 10.6596, lon: -61.5086 },
    { name: "San Fernando", lat: 10.2796, lon: -61.4681 },
  ],
  TV: [{ name: "Funafuti", lat: -8.5211, lon: 179.1983 }],
  UA: [
    { name: "Kyiv", lat: 50.4501, lon: 30.5234 },
    { name: "Lviv", lat: 49.8397, lon: 24.0297 },
    { name: "Odessa", lat: 46.4825, lon: 30.7233 },
  ],
  UG: [
    { name: "Kampala", lat: 0.3476, lon: 32.5825 },
    { name: "Entebbe", lat: 0.0512, lon: 32.4637 },
  ],
  UY: [
    { name: "Montevideo", lat: -34.9011, lon: -56.1645 },
    { name: "Punta del Este", lat: -34.9667, lon: -54.95 },
  ],
  VA: [{ name: "Vatican City", lat: 41.9029, lon: 12.4534 }],
  VC: [{ name: "Kingstown", lat: 13.16, lon: -61.2248 }],
  VE: [
    { name: "Caracas", lat: 10.4806, lon: -66.9036 },
    { name: "Maracaibo", lat: 10.6544, lon: -71.602 },
    { name: "Valencia", lat: 10.162, lon: -67.994 },
  ],
  VG: [{ name: "Road Town", lat: 18.4274, lon: -64.6243 }],
  VN: [
    { name: "Hanoi", lat: 21.0285, lon: 105.8542 },
    { name: "Ho Chi Minh City", lat: 10.8231, lon: 106.6297 },
    { name: "Da Nang", lat: 16.0544, lon: 108.2022 },
  ],
  WS: [{ name: "Apia", lat: -13.8314, lon: -171.7518 }],
  ZW: [
    { name: "Harare", lat: -17.8252, lon: 31.0335 },
    { name: "Bulawayo", lat: -20.15, lon: 28.5833 },
  ],
  AE: [
    {
      name: "Dubai",
      lat: 25.2048,
      lon: 55.2708,
    },
    {
      name: "Abu Dhabi",
      lat: 24.4539,
      lon: 54.3773,
    },
    {
      name: "Sharjah",
      lat: 25.3463,
      lon: 55.4209,
    },
  ],

  SA: [
    {
      name: "Riyadh",
      lat: 24.7136,
      lon: 46.6753,
    },
    {
      name: "Jeddah",
      lat: 21.5433,
      lon: 39.1728,
    },
    {
      name: "Dammam",
      lat: 26.4207,
      lon: 50.0888,
    },
  ],

  TR: [
    {
      name: "Istanbul",
      lat: 41.0082,
      lon: 28.9784,
    },
    {
      name: "Ankara",
      lat: 39.9334,
      lon: 32.8597,
    },
    {
      name: "Antalya",
      lat: 36.8969,
      lon: 30.7133,
    },
  ],

  IN: [
    {
      name: "Mumbai",
      lat: 19.076,
      lon: 72.8777,
    },
    {
      name: "Delhi",
      lat: 28.6139,
      lon: 77.209,
    },
    {
      name: "Bangalore",
      lat: 12.9716,
      lon: 77.5946,
    },
  ],

  CN: [
    {
      name: "Beijing",
      lat: 39.9042,
      lon: 116.4074,
    },
    {
      name: "Shanghai",
      lat: 31.2304,
      lon: 121.4737,
    },
    {
      name: "Guangzhou",
      lat: 23.1291,
      lon: 113.2644,
    },
  ],

  KR: [
    {
      name: "Seoul",
      lat: 37.5665,
      lon: 126.978,
    },
    {
      name: "Busan",
      lat: 35.1796,
      lon: 129.0756,
    },
    {
      name: "Incheon",
      lat: 37.4563,
      lon: 126.7052,
    },
  ],

  SG: [
    {
      name: "Singapore",
      lat: 1.3521,
      lon: 103.8198,
    },
  ],

  NZ: [
    {
      name: "Auckland",
      lat: -36.8509,
      lon: 174.7645,
    },
    {
      name: "Wellington",
      lat: -41.2866,
      lon: 174.7756,
    },
  ],

  ZA: [
    {
      name: "Cape Town",
      lat: -33.9249,
      lon: 18.4241,
    },
    {
      name: "Johannesburg",
      lat: -26.2041,
      lon: 28.0473,
    },
    {
      name: "Durban",
      lat: -29.8587,
      lon: 31.0218,
    },
  ],

  AR: [
    {
      name: "Buenos Aires",
      lat: -34.6037,
      lon: -58.3816,
    },
    {
      name: "Cordoba",
      lat: -31.4201,
      lon: -64.1888,
    },
  ],

  CL: [
    {
      name: "Santiago",
      lat: -33.4489,
      lon: -70.6693,
    },
    {
      name: "Valparaiso",
      lat: -33.0472,
      lon: -71.6127,
    },
  ],
  AD: [
    {
      name: "Andorra la Vella",
      lat: 42.5063,
      lon: 1.5218,
    },
    {
      name: "Escaldes-Engordany",
      lat: 42.5073,
      lon: 1.5341,
    },
    {
      name: "Encamp",
      lat: 42.5358,
      lon: 1.5835,
    },
    {
      name: "La Massana",
      lat: 42.5449,
      lon: 1.5148,
    },
    {
      name: "Sant Julià de Lòria",
      lat: 42.4637,
      lon: 1.4913,
    },
  ],
  US: [
    {
      name: "New York",
      lat: 40.7128,
      lon: -74.006,
    },
    {
      name: "Los Angeles",
      lat: 34.0522,
      lon: -118.2437,
    },
    {
      name: "Chicago",
      lat: 41.8781,
      lon: -87.6298,
    },
    {
      name: "Miami",
      lat: 25.7617,
      lon: -80.1918,
    },
    {
      name: "San Francisco",
      lat: 37.7749,
      lon: -122.4194,
    },
  ],
  GB: [
    {
      name: "London",
      lat: 51.5074,
      lon: -0.1278,
    },
    {
      name: "Manchester",
      lat: 53.4808,
      lon: -2.2426,
    },
    {
      name: "Edinburgh",
      lat: 55.9533,
      lon: -3.1883,
    },
    {
      name: "Birmingham",
      lat: 52.4862,
      lon: -1.8904,
    },
    {
      name: "Liverpool",
      lat: 53.4084,
      lon: -2.9916,
    },
  ],
  DE: [
    {
      name: "Berlin",
      lat: 52.52,
      lon: 13.405,
    },
    {
      name: "Munich",
      lat: 48.1351,
      lon: 11.582,
    },
    {
      name: "Frankfurt",
      lat: 50.1109,
      lon: 8.6821,
    },
    {
      name: "Hamburg",
      lat: 53.5511,
      lon: 9.9937,
    },
    {
      name: "Cologne",
      lat: 50.9375,
      lon: 6.9603,
    },
  ],
  FR: [
    {
      name: "Paris",
      lat: 48.8566,
      lon: 2.3522,
    },
    {
      name: "Lyon",
      lat: 45.764,
      lon: 4.8357,
    },
    {
      name: "Marseille",
      lat: 43.2965,
      lon: 5.3698,
    },
    {
      name: "Nice",
      lat: 43.7102,
      lon: 7.262,
    },
    {
      name: "Bordeaux",
      lat: 44.8378,
      lon: -0.5792,
    },
  ],
  IT: [
    {
      name: "Rome",
      lat: 41.9028,
      lon: 12.4964,
    },
    {
      name: "Milan",
      lat: 45.4642,
      lon: 9.19,
    },
    {
      name: "Florence",
      lat: 43.7696,
      lon: 11.2558,
    },
    {
      name: "Venice",
      lat: 45.4408,
      lon: 12.3155,
    },
    {
      name: "Naples",
      lat: 40.8518,
      lon: 14.2681,
    },
  ],
  ES: [
    {
      name: "Madrid",
      lat: 40.4168,
      lon: -3.7038,
    },
    {
      name: "Barcelona",
      lat: 41.3851,
      lon: 2.1734,
    },
    {
      name: "Seville",
      lat: 37.3891,
      lon: -5.9845,
    },
    {
      name: "Valencia",
      lat: 39.4699,
      lon: -0.3763,
    },
    {
      name: "Bilbao",
      lat: 43.263,
      lon: -2.935,
    },
  ],
  NL: [
    {
      name: "Amsterdam",
      lat: 52.3676,
      lon: 4.9041,
    },
    {
      name: "Rotterdam",
      lat: 51.9244,
      lon: 4.4777,
    },
    {
      name: "The Hague",
      lat: 52.0705,
      lon: 4.3007,
    },
    {
      name: "Utrecht",
      lat: 52.0907,
      lon: 5.1214,
    },
  ],
  PT: [
    {
      name: "Lisbon",
      lat: 38.7223,
      lon: -9.1393,
    },
    {
      name: "Porto",
      lat: 41.1579,
      lon: -8.6291,
    },
    {
      name: "Faro",
      lat: 37.0194,
      lon: -7.9322,
    },
  ],
  AT: [
    {
      name: "Vienna",
      lat: 48.2082,
      lon: 16.3738,
    },
    {
      name: "Salzburg",
      lat: 47.8095,
      lon: 13.055,
    },
    {
      name: "Innsbruck",
      lat: 47.2692,
      lon: 11.4041,
    },
  ],
  CH: [
    {
      name: "Zurich",
      lat: 47.3769,
      lon: 8.5417,
    },
    {
      name: "Geneva",
      lat: 46.2044,
      lon: 6.1432,
    },
    {
      name: "Bern",
      lat: 46.948,
      lon: 7.4474,
    },
  ],
  BE: [
    {
      name: "Brussels",
      lat: 50.8503,
      lon: 4.3517,
    },
    {
      name: "Antwerp",
      lat: 51.2194,
      lon: 4.4025,
    },
    {
      name: "Bruges",
      lat: 51.2093,
      lon: 3.2247,
    },
  ],
  SE: [
    {
      name: "Stockholm",
      lat: 59.3293,
      lon: 18.0686,
    },
    {
      name: "Gothenburg",
      lat: 57.7089,
      lon: 11.9746,
    },
    {
      name: "Malmo",
      lat: 55.6059,
      lon: 13.0007,
    },
  ],
  NO: [
    {
      name: "Oslo",
      lat: 59.9139,
      lon: 10.7522,
    },
    {
      name: "Bergen",
      lat: 60.3913,
      lon: 5.3221,
    },
  ],
  DK: [
    {
      name: "Copenhagen",
      lat: 55.6761,
      lon: 12.5683,
    },
    {
      name: "Aarhus",
      lat: 56.1629,
      lon: 10.2039,
    },
  ],
  PL: [
    {
      name: "Warsaw",
      lat: 52.2297,
      lon: 21.0122,
    },
    {
      name: "Krakow",
      lat: 50.0647,
      lon: 19.945,
    },
    {
      name: "Gdansk",
      lat: 54.352,
      lon: 18.6466,
    },
  ],
  CZ: [
    {
      name: "Prague",
      lat: 50.0755,
      lon: 14.4378,
    },
    {
      name: "Brno",
      lat: 49.1951,
      lon: 16.6068,
    },
  ],
  GR: [
    {
      name: "Athens",
      lat: 37.9838,
      lon: 23.7275,
    },
    {
      name: "Thessaloniki",
      lat: 40.6401,
      lon: 22.9444,
    },
  ],
  JP: [
    {
      name: "Tokyo",
      lat: 35.6762,
      lon: 139.6503,
    },
    {
      name: "Osaka",
      lat: 34.6937,
      lon: 135.5023,
    },
    {
      name: "Kyoto",
      lat: 35.0116,
      lon: 135.7681,
    },
  ],
  AU: [
    {
      name: "Sydney",
      lat: -33.8688,
      lon: 151.2093,
    },
    {
      name: "Melbourne",
      lat: -37.8136,
      lon: 144.9631,
    },
    {
      name: "Brisbane",
      lat: -27.4698,
      lon: 153.0251,
    },
  ],
  CA: [
    {
      name: "Toronto",
      lat: 43.6532,
      lon: -79.3832,
    },
    {
      name: "Vancouver",
      lat: 49.2827,
      lon: -123.1207,
    },
    {
      name: "Montreal",
      lat: 45.5017,
      lon: -73.5673,
    },
  ],
  BR: [
    {
      name: "São Paulo",
      lat: -23.5505,
      lon: -46.6333,
    },
    {
      name: "Rio de Janeiro",
      lat: -22.9068,
      lon: -43.1729,
    },
  ],
  MX: [
    {
      name: "Mexico City",
      lat: 19.4326,
      lon: -99.1332,
    },
    {
      name: "Cancun",
      lat: 21.1619,
      lon: -86.8515,
    },
  ],
  EG: [
    {
      name: "Cairo",
      lat: 30.0444,
      lon: 31.2357,
    },
    {
      name: "Alexandria",
      lat: 31.2001,
      lon: 29.9187,
    },
  ],
  IE: [
    {
      name: "Dublin",
      lat: 53.3498,
      lon: -6.2603,
    },
    {
      name: "Cork",
      lat: 51.8985,
      lon: -8.4756,
    },
  ],
  FI: [
    {
      name: "Helsinki",
      lat: 60.1699,
      lon: 24.9384,
    },
  ],
};
// GLOBAL ARRAYS
let countries = [];
let currentRates = [];
// GLOBAL VARIABLES
let countryName = "";
let countrySelectedCode = "";
let now = new Date();
let msToNextMinute = (60 - now.getSeconds()) * 1000;
// LOCAL STORAGE (SAVED FAVORITES)
let savedCalendarFavorites =
  JSON.parse(localStorage.getItem("userCalendarFavoritesData")) || [];
//& ====== START DOM ElEMENTS ======
// Global Selectors
const currentResult = document.getElementById("currency-result");
const globalCountries = document.querySelector(".custom-select-options");
const globalCity = document.getElementById("global-city");
const globalYear = document.getElementById("global-year");
const fromSelect = document.getElementById("currency-from");
const toSelect = document.getElementById("currency-to");
const fromFlag = document.getElementById("from-flag");
const amountInput = document.getElementById("currency-amount");
const UTC = document.querySelector(".local-time-zone");
const formGlobal = document.getElementById("global-country-custom");
const countrySelectWrapper = document.getElementById("global-country-custom");
const dashboardFavCount = document.getElementById("stat-saved");
const weatherContainer = document.getElementById("weather-content");
const popularCards = document.querySelectorAll(
  "#popular-currencies .popular-currency-card",
);
const countryTrigger = countrySelectWrapper.querySelector(
  ".custom-select-trigger",
);
const countryDropdown = countrySelectWrapper.querySelector(
  ".custom-select-dropdown",
);
const countrySearchInput = countrySelectWrapper.querySelector(
  ".country-search-input",
);
const plansContainer = document.getElementById("plans-content");
const eventsCard = document.getElementById("events-content");
const loadingOverlay = document.getElementById("loading-overlay");
const toaster = document.getElementById("toast-container");
const countryTriggerFlag = document.getElementById("trigger-country-flag");
const countryTriggerText = countryTrigger.querySelector(".selected-text");
const externalCountryFlag = document.getElementById("selected-country-flag");
const currentDateTime = document.getElementById("current-datetime");
const fromAmount = document.querySelector(".conversion-from .amount");
const fromCode = document.querySelector(".conversion-from .currency-code");
// Buttons
const exploreBtn = document.getElementById("global-search-btn");
const destinationName = document.getElementById("selected-country-name");
const destinationCityName = document.getElementById("selected-city-name");
const deleteBtn = document.getElementById("clear-selection-btn");
const convertBtn = document.getElementById("convert-btn");
const swapBtn = document.getElementById("swap-currencies-btn");
const clearAllPlans = document.getElementById("clear-all-plans-btn");
// Dashboard
const dashboardInformation = document.getElementById("dashboard-country-info");
// Selected Destination
const selectedDestination = document.getElementById("selected-destination");
const flagImg = document.getElementById("selected-country-flag");
//& ====== END DOM ElEMENTS ======
// ^ START lIVE DATE AND TIME
function currentDateAndTime() {
  let liveDte = new Date();
  let dateAndTime = liveDte.toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  currentDateTime.textContent = dateAndTime;
}
setTimeout(() => {
  currentDateAndTime();
  setInterval(currentDateAndTime, 60000);
}, msToNextMinute);
// ^ END lIVE DATE AND TIME
// ! START DASHBOARD PAGE
// GET ALL COUNTRIES API
async function getAllCountries() {
  showLoader();
  try {
    const response = await fetch(
      "https://date.nager.at/api/v3/AvailableCountries",
    );
    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }
    countries = await response.json();

    displayCountryInSelect(countries);
    widgets(countries);
  } catch (error) {
    console.error(error.message);
    dashboardInformation.innerHTML = `<div class="country-info-placeholder">
        <div class="placeholder-icon error">
          <i class="fa-solid fa-triangle-exclamation"></i>
        </div>
        <p>Failed to load country information. Please try again.</p>
      </div>`;
  } finally {
    hideLoader();
  }
}
// DISPLAY COUNTRIES IN SELECT
function displayCountryInSelect(list) {
  let options = ``;
  list.forEach((country) => {
    options += `
      <div class="custom-select-option" data-flag="https://flagcdn.com/w40/${country.countryCode.toLowerCase()}.png" data-value="${country.countryCode}" data-name="${country.name}">
        <img src="https://flagcdn.com/w40/${country.countryCode.toLowerCase()}.png" alt="${country.countryCode}" class="flag-img" onerror="this.style.display='none'">
        <span class="country-name">${country.name}</span>
        <span class="country-code">${country.countryCode}</span>
      </div>
    `;
  });

  globalCountries.innerHTML = options;
  attachOptionClickEvents();
}
// SELECT A COUNTRY WHEN CLICKED
function attachOptionClickEvents() {
  const options = countrySelectWrapper.querySelectorAll(
    ".custom-select-option",
  ); // EVERY SINGLE OPTION IN THE SELECT

  options.forEach((option) => {
    option.addEventListener("click", () => {
      const code = option.dataset.value;
      const name = option.dataset.name;
      const flag = option.dataset.flag;
      countrySelectedCode = code;
      countryTriggerFlag.src = flag;
      countryTriggerFlag.alt = code;
      countryTriggerText.textContent = name;
      countryTriggerFlag.style.display = "inline-block";
      closeCountryDropdown();
      countrySearchInput.value = "";
      displayCountryInSelect(countries);
      displayCitiesInSelect(code, name, flag);
    });
  });
}
// OPEN / CLOSE DROPDOWN
function openCountryDropdown() {
  countryTrigger.classList.add("open");
  countryDropdown.classList.add("open");
  countrySearchInput.focus(); // TO FOCUS IN THE SEARCH INPUT
}
// CLOSE COUNTRY DROPDOWN
function closeCountryDropdown() {
  countryTrigger.classList.remove("open");
  countryDropdown.classList.remove("open");
}
// * EVENTS ==> OPEN / CLOSE DROPDOWN WHEN CLICKING
countryTrigger.addEventListener("click", (e) => {
  e.stopPropagation();
  countryDropdown.classList.contains("open")
    ? closeCountryDropdown()
    : openCountryDropdown();
});
// * EVENTS ==> STOP PROPAGATION WHEN CLICKING INSIDE DROPDOWN
countryDropdown.addEventListener("click", (e) => e.stopPropagation());
//  SEARCH COUNTRIES IN THE SELECT
countrySearchInput.addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase();
  const filtered = countries.filter((c) =>
    c.name.toLowerCase().includes(query),
  );
  displayCountryInSelect(filtered);
});
// * EVENTS ==> CLOSE DROPDOWN ON OUTSIDE CLICK
document.addEventListener("click", closeCountryDropdown);
// DISPLAY CITIES IN SELECT
function displayCitiesInSelect(cityCode, name, flag) {
  countryName = name;
  let cityList = cities[cityCode];
  let opt = `<option value="">Select City</option>`;

  if (cityList) {
    for (let city of cityList) {
      opt += `<option value="${city.name}" data-lon="${city.lon}" data-lat="${city.lat}">${city.name}</option>`;
    }
  }
  globalCity.innerHTML = opt;
  destinationName.textContent = name;
  flagImg.src = flag;
  flagImg.alt = name + ` flag`;
  selectedDestination.classList.remove("hidden");
}
// * EVENTS ==> SELECT CITY CLICK
globalCity.addEventListener("change", (e) => {
  const selectedOptionCity = e.target.selectedOptions[0];
  const selectedCityName = selectedOptionCity.textContent;
  destinationCityName.innerHTML = "• " + selectedCityName;
});
// * EVENTS ==> EXPLORE BUTTON CLICK
exploreBtn.addEventListener("click", async () => {
  if (!countrySelectedCode || !globalCity.value) {
    toaster.innerHTML = `
    <div class="toast info ">
      <i data-fa-i2svg=""><svg class="svg-inline--fa fa-circle-info" aria-hidden="true" focusable="false" data-prefix="fas"
          data-icon="circle-info" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg="">
          <path fill="currentColor"
            d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM216 336h24V272H216c-13.3 0-24-10.7-24-24s10.7-24 24-24h48c13.3 0 24 10.7 24 24v88h8c13.3 0 24 10.7 24 24s-10.7 24-24 24H216c-13.3 0-24-10.7-24-24s10.7-24 24-24zm40-208a32 32 0 1 1 0 64 32 32 0 1 1 0-64z">
          </path>
        </svg></i>
      <span>Please select a country first</span>
      <button class="toast-close" onclick="this.parentElement.remove()">
        <i data-fa-i2svg=""><svg class="svg-inline--fa fa-xmark" aria-hidden="true" focusable="false" data-prefix="fas"
            data-icon="xmark" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" data-fa-i2svg="">
            <path fill="currentColor"
              d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z">
            </path>
          </svg></i>
      </button>
    </div>
    `;

    setTimeout(() => {
      toaster.innerHTML = "";
    }, 5000);
    return;
  }

  toaster.innerHTML = `
    <div class="toast success ">
      <i data-fa-i2svg=""><svg class="svg-inline--fa fa-circle-info" aria-hidden="true" focusable="false" data-prefix="fas"
          data-icon="circle-info" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg="">
          <path fill="currentColor"
            d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM216 336h24V272H216c-13.3 0-24-10.7-24-24s10.7-24 24-24h48c13.3 0 24 10.7 24 24v88h8c13.3 0 24 10.7 24 24s-10.7 24-24 24H216c-13.3 0-24-10.7-24-24s10.7-24 24-24zm40-208a32 32 0 1 1 0 64 32 32 0 1 1 0-64z">
          </path>
        </svg></i>
      <span>Exploring ${countryName}!</span>
      <button class="toast-close" onclick="this.parentElement.remove()">
        <i data-fa-i2svg=""><svg class="svg-inline--fa fa-xmark" aria-hidden="true" focusable="false" data-prefix="fas"
            data-icon="xmark" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" data-fa-i2svg="">
            <path fill="currentColor"
              d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z">
            </path>
          </svg></i>
      </button>
    </div>
    `;
  setTimeout(() => {
    toaster.innerHTML = "";
  }, 5000);
  showLoader();

  try {
    const countryCode = countrySelectedCode;
    const year = globalYear.value;
    const selectedOption = globalCity.selectedOptions[0];
    const selectedCity = selectedOption.textContent;
    const lat = selectedOption.dataset.lat;
    const lon = selectedOption.dataset.lon;
    await Promise.all([
      // THIS IS BEST FOR PERFORMANCE DUE TO IT'S CALLING ALL IN THE SAME TIME (REDUCE TIME)
      getCountryInformation(countryName),
      getWeatherApi(lat, lon),
      getEventsApi(countryCode, selectedCity),
      getHolidays(year, countryCode),
      getSunsetApi(lat, lon, selectedCity),
      getLongWeekendApi(year, countryCode),
    ]);

    showSunState();
    updateUIBadges(countryCode, countryName, year);
  } catch (error) {
    console.log(error);
  } finally {
    hideLoader();
  }
});
// UPDATE THE BADGES UI
function updateUIBadges(countryCode, countryName, year) {
  const badge = document.querySelectorAll(".current-selection-badge");
  const viewBadge = document.querySelectorAll(".view-header-selection");
  viewBadge.forEach((view) => {
    view.style.display = "flex";
  });
  badge.forEach((item) => {
    item.innerHTML = `
    <img src="https://flagcdn.com/w40/${countryCode.toLowerCase()}.png" alt="${countryName}" class="selection-flag">
                <span>${countryName}</span>
                <span class="selection-year">${year}</span>
`;
  });
}
// GET THE INFORMATION OF THE COUNTRY API
async function getCountryInformation(countryName) {
  try {
    const country = await fetch(
      `https://api.restcountries.com/countries/v5?q=${countryName}`,
      {
        headers: {
          Authorization: "Bearer rc_live_63926a36d142482daee4a1c6f5f4ef3a",
        },
      },
    );
    if (!country.ok) {
      throw new Error(`API request failed: ${country.status}`);
    }
    // localhost,127.0.0.1
    const information = await country.json();
    const finalData = information.data.objects;
    // ! THE API WILL RETURN EVERY COUNTRY CONTAINS THE COUNTRY NAME SO I MUST FILTER IT BY COUNTRY NAME
    const singleCountry = finalData.filter((country) => {
      return country.names.common.toLowerCase() === countryName.toLowerCase();
    });
    displayInformation(singleCountry);
  } catch (error) {
    hideLoader();
    console.log(error.message);
    toaster.innerHTML = `
    <div class="toast error ">
      <i data-fa-i2svg=""><svg class="svg-inline--fa fa-circle-info" aria-hidden="true" focusable="false" data-prefix="fas"
          data-icon="circle-info" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg="">
          <path fill="currentColor"
            d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM216 336h24V272H216c-13.3 0-24-10.7-24-24s10.7-24 24-24h48c13.3 0 24 10.7 24 24v88h8c13.3 0 24 10.7 24 24s-10.7 24-24 24H216c-13.3 0-24-10.7-24-24s10.7-24 24-24zm40-208a32 32 0 1 1 0 64 32 32 0 1 1 0-64z">
          </path>
        </svg></i>
      <span>Try Again</span>
      <button class="toast-close" onclick="this.parentElement.remove()">
        <i data-fa-i2svg=""><svg class="svg-inline--fa fa-xmark" aria-hidden="true" focusable="false" data-prefix="fas"
            data-icon="xmark" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" data-fa-i2svg="">
            <path fill="currentColor"
              d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z">
            </path>
          </svg></i>
      </button>
    </div>
    `;
    dashboardInformation.innerHTML = `
    <div class="country-info-placeholder">
        <div class="placeholder-icon error">
          <i data-fa-i2svg=""><svg class="svg-inline--fa fa-triangle-exclamation" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="triangle-exclamation" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M256 32c14.2 0 27.3 7.5 34.5 19.8l216 368c7.3 12.4 7.3 27.7 .2 40.1S486.3 480 472 480H40c-14.3 0-27.6-7.7-34.7-20.1s-7-27.8 .2-40.1l216-368C228.7 39.5 241.8 32 256 32zm0 128c-13.3 0-24 10.7-24 24V296c0 13.3 10.7 24 24 24s24-10.7 24-24V184c0-13.3-10.7-24-24-24zm32 224a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"></path></svg></i>
        </div>
        <p>Failed to load country information. Please try again.</p>
      </div>
    
    
    `;
  }
}
// DISPLAY THE INFORMATION OF THE COUNTRY
function displayInformation(singleCountry) {
  let enterData = singleCountry[0];
  let neighbors = "";
  // TO PROTECT THE CODE
  if (enterData.borders) {
    enterData.borders.forEach((border) => {
      neighbors += ` <span class="extra-tag border-tag">${border}</span>
`;
    });
  }

  let informationCarton = `

              <div class="dashboard-country-header">
                <img src="${enterData.flag.url_png}" alt="${enterData.names.common}" class="dashboard-country-flag">
                <div class="dashboard-country-title">
                  <h3>${enterData.names.common}</h3>
                  <p class="official-name">${enterData.names.official}</p>
                  <span class="region"><i class="fa-solid fa-location-dot"></i> ${enterData.continents[0]} • ${enterData.subregion}</span>
                </div>
              </div>

              <div class="dashboard-local-time">
                <div class="local-time-display">
                  <i class="fa-solid fa-clock"></i>
                  <span class="local-time-value" id="country-local-time">${now.toLocaleTimeString(
                    "en-US",
                    {
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit",
                      hour12: true,
                    },
                  )}</span>
                  <span class="local-time-zone">${enterData.timezones[0]}</span>
                </div>
              </div>

              <div class="dashboard-country-grid">
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-building-columns"></i>
                  <span class="label">Capital</span>
                  <span class="value">${enterData.capitals[0].name}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-users"></i>
                  <span class="label">Population</span>
                  <span class="value">${enterData.population.toLocaleString()}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-ruler-combined"></i>
                  <span class="label">Area</span>
                  <span class="value">${enterData.area.kilometers.toLocaleString()} km²</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-globe"></i>
                  <span class="label">Continent</span>
                  <span class="value">${enterData.region}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-phone"></i>
                  <span class="label">Calling Code</span>
                  <span class="value">+${enterData.calling_codes[0]}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-car"></i>
                  <span class="label">Driving Side</span>
                  <span class="value">${enterData.cars.driving_side}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-calendar-week"></i>
                  <span class="label">Week Starts</span>
                  <span class="value">${enterData.date.start_of_week}</span>
                </div>
              </div>

              <div class="dashboard-country-extras">
                <div class="dashboard-country-extra">
                  <h4><i class="fa-solid fa-coins"></i> Currency</h4>
                  <div class="extra-tags">
                    <span class="extra-tag"> ${enterData.currencies[0].name} (${enterData.currencies[0].code})</span>
                  </div>
                </div>
                <div class="dashboard-country-extra">
                  <h4><i class="fa-solid fa-language"></i> Languages</h4>
                  <div class="extra-tags">
                    <span class="extra-tag"> ${enterData.languages[0].name}</span>
                  </div>
                </div>
                <div class="dashboard-country-extra">
                  <h4><i class="fa-solid fa-map-location-dot"></i> Neighbors</h4>
                  <div class="extra-tags">
                    <span class="extra-tag border-tag">LBY</span>
                 ${neighbors}
                  </div>
                </div>
              </div>

              <div class="dashboard-country-actions">
                <a href="${enterData.links.google_maps}" target="_blank" class="btn-map-link">
                  <i class="fa-solid fa-map"></i> View on Google Maps
                </a>
              </div>

    `;

  dashboardInformation.innerHTML = informationCarton;
}
// ! REMOVE THE VALUES FROM THE SELECTS
function clearSelects() {
  const destinationCityName = document.getElementById("selected-city-name");

  selectedDestination.classList.add("hidden");
  globalCountries.value = "";
  globalCity.value = "";
  destinationCityName.textContent = "";
  dashboardInformation.innerHTML = `
   <div class="country-info-placeholder">
        <div class="placeholder-icon">
          <i data-fa-i2svg=""><svg class="svg-inline--fa fa-globe" aria-hidden="true" focusable="false" data-prefix="fas"
              data-icon="globe" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg="">
              <path fill="currentColor"
                d="M352 256c0 22.2-1.2 43.6-3.3 64H163.3c-2.2-20.4-3.3-41.8-3.3-64s1.2-43.6 3.3-64H348.7c2.2 20.4 3.3 41.8 3.3 64zm28.8-64H503.9c5.3 20.5 8.1 41.9 8.1 64s-2.8 43.5-8.1 64H380.8c2.1-20.6 3.2-42 3.2-64s-1.1-43.4-3.2-64zm112.6-32H376.7c-10-63.9-29.8-117.4-55.3-151.6c78.3 20.7 142 77.5 171.9 151.6zm-149.1 0H167.7c6.1-36.4 15.5-68.6 27-94.7c10.5-23.6 22.2-40.7 33.5-51.5C239.4 3.2 248.7 0 256 0s16.6 3.2 27.8 13.8c11.3 10.8 23 27.9 33.5 51.5c11.6 26 20.9 58.2 27 94.7zm-209 0H18.6C48.6 85.9 112.2 29.1 190.6 8.4C165.1 42.6 145.3 96.1 135.3 160zM8.1 192H131.2c-2.1 20.6-3.2 42-3.2 64s1.1 43.4 3.2 64H8.1C2.8 299.5 0 278.1 0 256s2.8-43.5 8.1-64zM194.7 446.6c-11.6-26-20.9-58.2-27-94.6H344.3c-6.1 36.4-15.5 68.6-27 94.6c-10.5 23.6-22.2 40.7-33.5 51.5C272.6 508.8 263.3 512 256 512s-16.6-3.2-27.8-13.8c-11.3-10.8-23-27.9-33.5-51.5zM135.3 352c10 63.9 29.8 117.4 55.3 151.6C112.2 482.9 48.6 426.1 18.6 352H135.3zm358.1 0c-30 74.1-93.6 130.9-171.9 151.6c25.5-34.2 45.2-87.7 55.3-151.6H493.4z">
              </path>
            </svg></i>
        </div>
        <p>Select a country to view detailed information</p>
      </div>
  
  
  `;
  countryTriggerFlag.style.display = "none";

  countryTriggerText.textContent = "Select Country";
  countryTriggerFlag.src = "";
  toaster.innerHTML = `
    <div class="toast info ">
      <i data-fa-i2svg=""><svg class="svg-inline--fa fa-circle-info" aria-hidden="true" focusable="false" data-prefix="fas"
          data-icon="circle-info" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg="">
          <path fill="currentColor"
            d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM216 336h24V272H216c-13.3 0-24-10.7-24-24s10.7-24 24-24h48c13.3 0 24 10.7 24 24v88h8c13.3 0 24 10.7 24 24s-10.7 24-24 24H216c-13.3 0-24-10.7-24-24s10.7-24 24-24zm40-208a32 32 0 1 1 0 64 32 32 0 1 1 0-64z">
          </path>
        </svg></i>
      <span>Selected Cleared</span>
      <button class="toast-close" onclick="this.parentElement.remove()">
        <i data-fa-i2svg=""><svg class="svg-inline--fa fa-xmark" aria-hidden="true" focusable="false" data-prefix="fas"
            data-icon="xmark" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" data-fa-i2svg="">
            <path fill="currentColor"
              d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z">
            </path>
          </svg></i>
      </button>
    </div>
    `;

  setTimeout(() => {
    toaster.innerHTML = "";
  }, 5000);
}
// * EVENTS ==> REMOVE THE VALUES FORM THE SELECTS WHEN USER CLICK THE X BUTTON
deleteBtn.addEventListener("click", clearSelects);
function widgets(countries) {
  // SELECTOR
  const countriesAvailable = document.getElementById("state-countries");
  // MAIN LOGIC
  countriesAvailable.textContent = "+" + countries.length;
}
// ! CHANGE ACTIVE CLASS ON THE NAVIGATION PAGES AND OPEN THE CLICKED PAGE
function changeActive() {
  // SELECTORS
  const navItems = document.querySelectorAll(".nav-item"); // ALL ITEM IN THE SIDEBAR
  const navSections = document.querySelectorAll(".view"); // ALL SECTIONS IN THE SIDEBAR
  const pageTitle = document.getElementById("page-title");
  const pageSubtitle = document.getElementById("page-subtitle");

  // FUNCTION TO ACTIVATE A PAGE BY INDEX
  function activatePage(index, updateUrl = true) {
    if (index < 0 || index >= navItems.length) return;

    const item = navItems[index];

    navSections.forEach((section) => section.classList.remove("active"));
    navItems.forEach((el) => el.classList.remove("active"));

    item.classList.add("active");
    navSections[index].classList.add("active");

    if (pageTitle) {
      pageTitle.textContent = item.querySelector("span").textContent;
      pageSubtitle.textContent = item.dataset.subtitle;
    }

    if (updateUrl) {
      window.location.hash = item.dataset.view;
    }

    showLoader();
    setTimeout(() => hideLoader(), 200);
  }

  // MAIN LOGIC - CLICK ON NAV ITEM
  navItems.forEach((item, index) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      activatePage(index);
    });
  });

  // HANDLE URL CHANGE (BACK/FORWARD BUTTONS OR DIRECT LINK)
  function handleHashChange() {
    const hash = window.location.hash.replace("#", "");
    let index = 0; // default page

    if (hash) {
      navItems.forEach((item, i) => {
        if (item.dataset.view === hash) index = i;
      });
    }

    activatePage(index, false); // FALSE = DON't REWRITE THE URL AGAIN
  }

  window.addEventListener("hashchange", handleHashChange);
  window.addEventListener("DOMContentLoaded", handleHashChange);
}

// NAVIGATE TO THE DASHBOARD PAGE
function navigateToDashboard() {
  document.addEventListener("click", (e) => {
    const button = e.target.closest("button");
    if (!button) return; // TO PROTECT THE CODE
    const text = button.textContent;
    if (text.includes("Dashboard") || text.includes("Start Exploring")) {
      document.querySelector('.nav-item[data-view="dashboard"]')?.click();
    }
  });
}
// ! START HOLIDAY PAGE
// GET HOLIDAYS API
async function getHolidays(year, countryCode) {
  try {
    const holiday = await fetch(
      `https://date.nager.at/api/v3/PublicHolidays/${year}/${countryCode}`,
    );
    if (!holiday.ok) {
      throw new Error(`API request failed: ${holiday.status}`);
    }
    const holidayOfYear = await holiday.json();
    displayHoliday(holidayOfYear);
  } catch (error) {
    console.log(error.message);
  }
}
// DISPLAY HOLIDAYS CARD
function displayHoliday(holidayOfYear) {
  const holidayCard = document.getElementById("holidays-content");
  let holidayCarton = "";

  for (let i = 0; i < holidayOfYear.length; i++) {
    let month = new Date(holidayOfYear[i].date).toLocaleDateString("en-US", {
      month: "short",
    });
    let day = new Date(holidayOfYear[i].date).getDate();
    let week = new Date(holidayOfYear[i].date).toLocaleDateString("en-US", {
      weekday: "long",
    });
    let year = new Date(holidayOfYear[i].date).toLocaleDateString("en-US", {
      year: "numeric",
    });

    const holidayId = `${holidayOfYear[i].date}-${i}`;
    const isFav = savedCalendarFavorites.some((item) => item.id === holidayId);
    holidayCarton += `
    <div class="holiday-card">
              <div class="holiday-card-header">
                <div class="holiday-date-box"><span class="day">${day}</span><span class="month">${month}</span></div>
                <button class="holiday-action-btn ${isFav ? "active" : ""}" data-id="${holidayId}" data-name="${holidayOfYear[i].name}" data-local="${holidayOfYear[i].localName}" data-date="${month} ${day}, ${year}" data-week="${week}"><i class="fa-regular fa-heart"></i></button>
              </div>
              <h3>${holidayOfYear[i].localName}</h3>
              <p class="holiday-name">${holidayOfYear[i].name}</p>
              <div class="holiday-card-footer">
                <span class="holiday-day-badge"><i class="fa-regular fa-calendar"></i> ${week}</span>
                <span class="holiday-type-badge">Public</span>
              </div>
            </div>
   `;
  }
  holidayCard.innerHTML = holidayCarton;
}
// ! START EVENTS PAGE
// GET EVENTS API
async function getEventsApi(countryCode, selectedCity) {
  const apiKey = "O26BBaJQNT27RG3GujHUmjGXgBSKvtAE";
  try {
    const eventsApi = await fetch(
      `https://app.ticketmaster.com/discovery/v2/events.json?apikey=${apiKey}&city=${selectedCity}&countryCode=${countryCode}&size=20
`,
    );
    if (!eventsApi.ok) {
      throw new Error(`API request failed: ${eventsApi.status}`);
    }
    const finalEvents = await eventsApi.json();
    displayEvents(finalEvents);
  } catch (error) {
    console.log(error.message);
  }
}
// ! START WEATHER PAGE
// GET WEATHER API
async function getWeatherApi(lat, lon) {
  try {
    const weather = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,uv_index&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant&timezone=auto`,
    );

    if (!weather.ok) {
      throw new Error(`API request failed: ${weather.status}`);
    }
    const weatherData = await weather.json();
    displayWeather(weatherData);
  } catch (error) {
    console.log(error.message);
  }
}
// GET THE UV RATIO (HELPER FUN)
function getUVratio(UVratio) {
  if (UVratio < 3) return { state: "low" };
  if (UVratio < 5)
    return {
      state: "moderate",
    };
  if (UVratio < 7) return { state: "high" };
  if (UVratio < 10) return { state: "extreme" };
}
// GET THE WEATHER CLASS (HELPER FUN)
function getWeatherClass(code) {
  if ([0].includes(code))
    return {
      weatherState: "weather-sunny",
      description: "Clear sky",
      icon: "fa-sun",
    };
  if ([1, 2, 3].includes(code))
    return {
      weatherState: "weather-cloudy",
      description: "Overcast",
      icon: "fa-cloud",
    };
  if ([45, 48].includes(code))
    return {
      weatherState: "weather-foggy",
      description: "Foggy",
      icon: "fa-smog",
    };
  if ([51, 53, 55].includes(code))
    return {
      weatherState: "weather-rainy",
      description: "Drizzle",
      icon: "fa-cloud-rain",
    };
  if ([61, 63, 65].includes(code))
    return {
      weatherState: "weather-rainy",
      description: "Rain",
      icon: "fa-cloud-showers-heavy",
    };
  if ([71, 73, 75].includes(code))
    return {
      weatherState: "weather-snowy",
      description: "Snow fall",
      icon: "fa-snowflake",
    };
  if ([80, 81, 82].includes(code))
    return {
      weatherState: "weather-rainy",
      description: "Rain showers",
      icon: "fa-cloud-showers-heavy",
    };
  if ([95, 96, 99].includes(code))
    return {
      weatherState: "weather-stormy",
      description: "Thunderstorm",
      icon: "fa-bolt",
    };
  return {
    weatherState: "weather-default",
    description: "Unknown",
    icon: "fa-cloud",
  };
}
// GET WIND DIRECTION (CHARACTERS)
function getWindDirection(degrees) {
  const directions = [
    "N",
    "NNE",
    "NE",
    "ENE",
    "E",
    "ESE",
    "SE",
    "SSE",
    "S",
    "SSW",
    "SW",
    "WSW",
    "W",
    "WNW",
    "NW",
    "NNW",
  ];
  const index = Math.round(degrees / 22.5) % 16;
  return directions[index];
}
// DISPLAY THE WEATHER PART
function displayWeather(weatherData) {
  if (!weatherData) {
    weatherContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">
          <i class="fa-solid fa-cloud-question"></i>
        </div>
        <h3>No City Selected</h3>
        <p>Select a country and city from the dashboard to see the weather forecast</p>
        <button class="btn btn-primary">
          <i class="fa-solid fa-globe"></i>
          Go to Dashboard
        </button>
      </div>
    `;
    return;
  }
  weatherContainer.innerHTML = `
      <!-- Current Weather Hero -->
            <div class="weather-hero-card weather-sunny">
              <div class="weather-location">
                <i class="fa-solid fa-location-dot"></i>
                <span id="cityName">Cairo</span>
                <span class="weather-time" id="dayDate"></span>
              </div>
              <div class="weather-hero-main">
                <div class="weather-hero-left">
                  <div class="weather-hero-icon"><i class="fa-solid fa-sun"></i></div>
                  <div class="weather-hero-temp">
                    <span class="temp-value" id="temp"> </span>
                    <span class="temp-unit" id="temp-unit"> </span>
                  </div>
                </div>
                <div class="weather-hero-right">
                  <div class="weather-condition" id="weatherCondition">Clear sky</div>
                  <div class="weather-feels" id="feelsLike">Feels like 21°C</div>
                  <div class="weather-high-low">
                    <span class="high"><i class="fa-solid fa-arrow-up"></i> <span class="high-value"> </span>   °</span>
                    <span class="low"><i class="fa-solid fa-arrow-down"></i><span class="low-value">  </span>   °</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Weather Details Grid -->
            <div class="weather-details-grid">
              <div class="weather-detail-card">
                <div class="detail-icon humidity"><i class="fa-solid fa-droplet"></i></div>
                <div class="detail-info">
                  <span class="detail-label">Humidity</span>
                  <span class="detail-value" id="humidity">45%</span>
                </div>
                <div class="detail-bar">
                  <div class="detail-bar-fill" id="humidityBar" style="width: 36%"></div>
                </div>
              </div>
              <div class="weather-detail-card">
                <div class="detail-icon wind"><i class="fa-solid fa-wind"></i></div>
                <div class="detail-info">
                  <span class="detail-label">Wind</span>
                  <span class="detail-value" id="windRatio"></span>
                </div>
         <div class="detail-extra" id="windDirection">N</div>

              </div>
              <div class="weather-detail-card">
                <div class="detail-icon uv"><i class="fa-solid fa-sun"></i></div>
                <div class="detail-info">
                  <span class="detail-label">UV Index</span>
                  <span class="detail-value" id="Uv">6</span>
                </div>
                <div class="detail-extra uv-level" id="UVbar">Very High</div>
              </div>
              <div class="weather-detail-card">
                <div class="detail-icon precip"><i class="fa-solid fa-cloud-rain"></i></div>
                <div class="detail-info">
                  <span class="detail-label">Precipitation</span>
                  <span class="detail-value" id="precipitation">0%</span>
                </div>
                <span id="precipitation-amount">0mm expected</span>
              </div>
              <div class="weather-detail-card sunrise-sunset">
        <div class="sun-times-visual">
          <div class="sun-time sunrise">
            <i data-fa-i2svg=""><svg class="svg-inline--fa fa-sunrise" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="sunrise" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><g class="missing"><path fill="currentColor" d="M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"></path><circle fill="currentColor" cx="256" cy="364" r="28"><animate attributeType="XML" repeatCount="indefinite" dur="2s" attributeName="r" values="28;14;28;28;14;28;"></animate><animate attributeType="XML" repeatCount="indefinite" dur="2s" attributeName="opacity" values="1;0;1;1;0;1;"></animate></circle><path fill="currentColor" opacity="1" d="M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"><animate attributeType="XML" repeatCount="indefinite" dur="2s" attributeName="opacity" values="1;0;0;0;0;1;"></animate></path><path fill="currentColor" opacity="0" d="M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"><animate attributeType="XML" repeatCount="indefinite" dur="2s" attributeName="opacity" values="0;0;1;1;0;0;"></animate></path></g></svg></i>
            <span class="sun-label">Sunrise</span>
            <span class="sun-value" id="sunriseValue">05:32 AM</span>
          </div>
          <div class="sun-arc">
            <div class="sun-arc-path"></div>
            <div class="sun-position" id="sunPosition" style="--sun-progress: 0%"></div>
          </div>
          <div class="sun-time sunset">
            <i data-fa-i2svg=""><svg class="svg-inline--fa fa-sunset" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="sunset" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><g class="missing"><path fill="currentColor" d="M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"></path><circle fill="currentColor" cx="256" cy="364" r="28"><animate attributeType="XML" repeatCount="indefinite" dur="2s" attributeName="r" values="28;14;28;28;14;28;"></animate><animate attributeType="XML" repeatCount="indefinite" dur="2s" attributeName="opacity" values="1;0;1;1;0;1;"></animate></circle><path fill="currentColor" opacity="1" d="M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"><animate attributeType="XML" repeatCount="indefinite" dur="2s" attributeName="opacity" values="1;0;0;0;0;1;"></animate></path><path fill="currentColor" opacity="0" d="M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"><animate attributeType="XML" repeatCount="indefinite" dur="2s" attributeName="opacity" values="0;0;1;1;0;0;"></animate></path></g></svg></i>
            <span class="sun-label">Sunset</span>
            <span class="sun-value" id="sunsetValue">10:00 PM</span>
          </div>
        </div>
      </div>
            </div>

            <!-- Hourly Forecast -->
            <div class="weather-section">
              <h3 class="weather-section-title"><i class="fa-solid fa-clock"></i> Hourly Forecast</h3>
              <div class="hourly-scroll" id="hourly">

              </div>
            </div>

            <!-- 7-Day Forecast -->
            <div class="weather-section">
              <h3 class="weather-section-title"><i class="fa-solid fa-calendar-week"></i> 7-Day Forecast</h3>
              <div class="forecast-list" id="dailyForecast">


              </div>
            </div>
  `;
  const heroCard = document.querySelector(".weather-hero-card");
  const weatherCondition = document.querySelector(".weather-condition");
  const weatherIcon = document.querySelector(".weather-hero-icon i");
  const weatherCode = weatherData.current.weather_code;
  const { weatherState, description, icon } = getWeatherClass(weatherCode);
  weatherCondition.textContent = description;
  heroCard.classList.add(weatherState);
  weatherIcon.className = `fa-solid ${icon}`;

  // & ==== START SUN PART ====
  // SUN PART Selectors
  const temp = document.getElementById("temp");
  const cityName = document.getElementById("cityName");
  const dayDate = document.getElementById("dayDate");
  const tempUnit = document.getElementById("temp-unit");
  const high = document.querySelector(".high-value");
  const low = document.querySelector(".low-value");
  const feelsLikeElement = document.getElementById("feelsLike");
  const weatherPrecipitation = document.getElementById("precipitation");
  const precipMmElement = document.getElementById("precipitation-amount");

  // SUN PART VARIABLES
  let apiTime = weatherData.current.time;
  let sunTemp = weatherData.current.temperature_2m;
  let sunTempUnit = weatherData.current_units.temperature_2m;
  const selectedOption = globalCity.selectedOptions[0];
  const feelsLike = weatherData.current.apparent_temperature;
  const precipProb = weatherData.daily.precipitation_probability_max[0] || 0;
  const precipAmount = weatherData.daily.precipitation_sum[0] || 0;

  // SUN PART MAIN LOGIC
  cityName.innerText = selectedOption.value;
  high.innerText = `${weatherData.daily.temperature_2m_max[0]}`;
  low.innerText = `${weatherData.daily.temperature_2m_min[0]}`;
  feelsLikeElement.innerText = `Feels like ${feelsLike}°`;

  weatherPrecipitation.innerHTML = `${precipProb}%`;
  precipMmElement.innerHTML = `${precipAmount}mm expected`;

  dayDate.innerHTML = new Date(apiTime).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  temp.innerHTML = Math.ceil(sunTemp);
  tempUnit.innerHTML = sunTempUnit;
  // & ==== SUN POSITION PART ====
  const sunrise = weatherData.daily.sunrise[0];
  const sunset = weatherData.daily.sunset[0];

  const sunriseValueEl = document.getElementById("sunriseValue");
  const sunsetValueEl = document.getElementById("sunsetValue");
  const sunPositionEl = document.getElementById("sunPosition");

  sunriseValueEl.textContent = new Date(sunrise).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  sunsetValueEl.textContent = new Date(sunset).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  const now = new Date();
  const sunriseTime = new Date(sunrise);
  const sunsetTime = new Date(sunset);

  let progress;
  if (now < sunriseTime) progress = 0;
  else if (now > sunsetTime) progress = 100;
  else
    progress = Math.round(
      ((now - sunriseTime) / (sunsetTime - sunriseTime)) * 100,
    );

  sunPositionEl.style.setProperty("--sun-progress", `${progress}%`);
  // & ==== START HUMIDITY PART ====
  // HUMIDITY PART Selector
  const humidityNumber = document.getElementById("humidity");
  const humidityBar = document.getElementById("humidityBar");
  const humidityLabel = document.getElementById("humidityLabel");
  // HUMIDITY PART VARIABLES
  const humidityRatio = weatherData.current.relative_humidity_2m;
  // HUMIDITY PART MAIN LOGIC
  humidityNumber.innerHTML = `${humidityRatio}%`;
  humidityBar.style.width = `${humidityRatio}%`;
  // & ==== START WIND PART ====
  // WIND PART SELECTORS
  const wind = document.getElementById("windRatio");
  const windD = document.querySelector(".detail-extra");
  // WIND PART VARIABLES
  let speedWind = weatherData.current.wind_speed_10m;
  let windDegrees = weatherData.current.wind_direction_10m;
  const windDirection = getWindDirection(windDegrees);

  let windUnit = weatherData.current_units.wind_speed_10m;
  // WIND PART MAIN LOGIC
  wind.innerHTML = speedWind + windUnit;
  windD.innerHTML = windDirection;
  // & ==== START UV PART ====
  // UV PART Selector
  const UV = document.getElementById("Uv");
  const UVbar = document.getElementById("UVbar");
  // UV PART VARIABLES
  const UVratio = weatherData.current.uv_index;
  // UV PART MAIN LOGIC
  UV.innerHTML = UVratio;
  const { state } = getUVratio(UVratio); // DESTRUCTING
  UVbar.innerHTML = state;
  UVbar.classList.remove("state");
  UVbar.classList.add(state);
  // & ==== START 7-Day Forecast PART ====
  // FORECAST PART Selector
  const dailyContainer = document.getElementById("dailyForecast");
  const hourlyContainer = document.getElementById("hourly");
  // FORECAST PART VARIABLES
  let htmlForecast = weatherData.daily.time
    // FORECAST PART MAIN LOGIC
    .map((day, index) => {
      const date = new Date(day);
      const dayName = date.toLocaleDateString("en-US", { weekday: "short" }); // "Sat"
      const dayDate = date.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
      }); // "27 Jun"
      const maxTemp = weatherData.daily.temperature_2m_max[index];
      const minTemp = weatherData.daily.temperature_2m_min[index];
      const precipProb =
        weatherData.daily.precipitation_probability_max[index] || 0; // ← جديد

      return `
    <div class="forecast-day ${index === 0 ? "today" : ""}">
                  <div class="forecast-day-name"><span class="day-label">${index === 0 ? "Today" : dayName}</span><span class="day-date">${dayDate}</span></div>
                  <div class="forecast-icon"><i class="fa-solid fa-sun"></i></div>
                  <div class="forecast-temps"><span class="temp-max">${maxTemp}°</span><span class="temp-min">${minTemp}°</span></div>
                  <div class="forecast-precip">
                  ${
                    precipProb > 0
                      ? `<i class="fa-solid fa-droplet"></i><span>${precipProb}%</span>`
                      : ``
                  }
              </div>
                </div>
      
      
      
      
      `;
    })
    .join("");

  dailyContainer.innerHTML = htmlForecast;
  // & ==== START HOURLY FORECAST PART ====
  const currentHour = new Date(weatherData.current.time).getHours();

  let arrayHour = weatherData.hourly.time.slice(currentHour, currentHour + 24); // BECAUSE THE API RETURNS OVER THAN 24h AND WE NEED ONLY FIRST 24h
  hourlyContainer.innerHTML = arrayHour
    .map((hour, theIndex) => {
      const hourTime = new Date(hour).toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
      const hourPrecip =
        weatherData.hourly.precipitation_probability[currentHour + theIndex] ||
        0;

      const hourTemp =
        weatherData.hourly.temperature_2m[currentHour + theIndex];
      return `
       <div class="hourly-item ${theIndex === 0 ? "now" : ""}">
                  <span class="hourly-time">${theIndex === 0 ? "  Now" : hourTime}</span>
                  <div class="hourly-icon"><i class="fa-solid fa-sun"></i></div>
                  <span class="hourly-temp">${hourTemp}°</span>
    ${hourPrecip > 0 ? `<span class="hourly-precip"><i class="fa-solid fa-droplet"></i> ${hourPrecip}%</span>` : ""}

                </div>
       
`;
    })
    .join("");
}
// ! START SUN TIMES PAGE
// GET SUN TIMES API
async function getSunsetApi(lat, lon, selectedCity) {
  const sunTimesContainer = document.getElementById("sun-times-content");

  let nowDate = new Date();
  let formattedDate = nowDate.toISOString().split("T")[0];
  try {
    const sunsetApi = await fetch(
      `https://api.sunrise-sunset.org/json?lat=${lat}&lng=${lon}&date=${formattedDate}&formatted=0`,
    );
    if (!sunsetApi.ok) {
      throw new Error(`API error: ${sunsetApi.status}`);
    }
    let sun = await sunsetApi.json();
    showSunsetTime(sun, selectedCity);
  } catch (error) {
    console.error(error.message);
  }
}
// GET THE SUN TIMES (HELPER FUN)
function formatTime(theTime) {
  return theTime.toLocaleTimeString("en-US", {
    timeZone: "Africa/Cairo",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}
// GET THE DAY LENGTH (HELPER FUN)
function formatDayLength(totalSeconds) {
  let hours = Math.floor(totalSeconds / 3600);
  let minutes = Math.floor((totalSeconds % 3600) / 60);
  return `${hours}h ${minutes}m`;
}
// DISPLAY THE SUN TIMES
function showSunsetTime(sun, selectedCity) {
  // SUN TIME SELECTORS
  const dawnElement = document.getElementById("dawn");
  const SunriseElement = document.getElementById("sunrise-time");
  const sunsetElement = document.getElementById("sunset-time");
  const solarElement = document.getElementById("solar-time");
  const duskElement = document.getElementById("dusk");
  const dayLengthElement = document.getElementById("dayLength");
  const dayDarknessElement = document.getElementById("dayDarkness");
  const dayProgress = document.querySelector(".day-progress-fill");
  const selectedCityElement = document.getElementById("selectedCity");
  const dayLightElement = document.getElementById("dayLight");
  const progressValue = document.getElementById("progressValue");
  let sunGrid = document.getElementById("sunPartGrid");
  // SUN TIME DATE
  let SunriseDate = new Date(sun.results.sunrise);
  let sunsetDate = new Date(sun.results.sunset);
  let solarDate = new Date(sun.results.solar_noon);
  let dawnDate = new Date(sun.results.civil_twilight_begin);
  let duskDate = new Date(sun.results.civil_twilight_end);
  // SUN TIME FORMATTED DATE
  let formattedSunRise = formatTime(SunriseDate);
  let formattedSunSet = formatTime(sunsetDate);
  let formattedSolar = formatTime(solarDate);
  let formattedDawn = formatTime(dawnDate);
  let formattedDusk = formatTime(duskDate);
  let formattedDayLength = formatDayLength(sun.results.day_length);
  // SUN TIME MAIN LOGIC

  let carton = `<div class="sun-time-card dawn">
                  <div class="icon"><i class="fa-solid fa-moon"></i></div>
                  <div class="label">Dawn</div>
                  <div class="time">${formattedDawn}</div>
                  <div class="sub-label">Civil Twilight</div>
                </div>
                <div class="sun-time-card sunrise">
                  <div class="icon"><i class="fa-solid fa-sun"></i></div>
                  <div class="label">Sunrise</div>
                  <div class="time">${formattedSunRise}</div>
                  <div class="sub-label">Golden Hour Start</div>
                </div>
                <div class="sun-time-card noon">
                  <div class="icon"><i class="fa-solid fa-sun"></i></div>
                  <div class="label">Solar Noon</div>
                  <div class="time">${formattedSolar}</div>
                  <div class="sub-label">Sun at Highest</div>
                </div>
                <div class="sun-time-card sunset">
                  <div class="icon"><i class="fa-solid fa-sun"></i></div>
                  <div class="label">Sunset</div>
                  <div class="time">${formattedSunSet}</div>
                  <div class="sub-label">Golden Hour End</div>
                </div>
                <div class="sun-time-card dusk">
                  <div class="icon"><i class="fa-solid fa-moon"></i></div>
                  <div class="label">Dusk</div>
                  <div class="time">${formattedDusk}</div>
                  <div class="sub-label">Civil Twilight</div>
                </div>
                <div class="sun-time-card daylight">
                  <div class="icon"><i class="fa-solid fa-hourglass-half"></i></div>
                  <div class="label">Day Length</div>
                  <div class="time">${formattedDayLength}</div>
                  <div class="sub-label">Total Daylight</div>
                </div>
`;

  sunGrid.innerHTML = carton;
  const date = now.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const day = now.toLocaleDateString("en-US", {
    weekday: "long",
  });

  document.querySelector(".date").textContent = date;
  document.querySelector("#sun-times-content .day").textContent = day;

  // DAYLIGHT DISTRIBUTION PART
  let daySeconds = sun.results.day_length;
  let totalDaySeconds = 24 * 60 * 60; // ~ NUMBER OF HOURS IN DAY BY SECONDES
  let dayLightMs = sunsetDate - SunriseDate;
  let daylightPercent = (daySeconds / totalDaySeconds) * 100;
  let dayLightSeconds = dayLightMs / 1000;
  let darknessSeconds = totalDaySeconds - dayLightSeconds;
  let lightHours = Math.floor(dayLightSeconds / 3600);
  let lightMinutes = Math.floor((dayLightSeconds % 3600) / 60);
  let darknessHours = Math.floor(darknessSeconds / 3600);
  let darknessMinutes = Math.floor((darknessSeconds % 3600) / 60);
  // DAYLIGHT DISTRIBUTION MAIN LOGIC
  dayLightElement.textContent = `${lightHours}h ${lightMinutes}m`;
  dayDarknessElement.textContent = `${darknessHours}h ${darknessMinutes}m`;
  let finalPercent = daylightPercent.toFixed(1);
  dayProgress.style.width = finalPercent + "%";
  progressValue.textContent = finalPercent + "%";
  selectedCityElement.textContent = selectedCity;
}
// SHOW EMPTY STATE IN THE SUN PAGE
function showEmptySunState() {
  document.getElementById("emptySunState").style.display = "block";
  document.getElementById("sun-times-content").style.display = "none";
}
// SHOW SUN STATE
function showSunState() {
  document.getElementById("emptySunState").style.display = "none";
  document.getElementById("sun-times-content").style.display = "block";
}
// ! START LONG WEEKEND PAGE
// GET LONG WEEKEND API
async function getLongWeekendApi(year, countryCode) {
  try {
    const weekendApi = await fetch(
      `https://date.nager.at/api/v3/LongWeekend/${year}/${countryCode}`,
    );
    if (!weekendApi.ok) {
      throw new Error(`API request failed: ${weekendApi.status}`);
    }
    const weekend = await weekendApi.json();
    displayLongWeekend(weekend);
  } catch (error) {
    console.log(error.message);
  }
}
// SHOW THE LOADERS
function showLoader() {
  loadingOverlay.classList.remove("hidden");
}
// HIDE THE LOADERS
function hideLoader() {
  loadingOverlay.classList.add("hidden");
}
// ! START CURRENCY PAGE
// GET CURRENCY API
async function getCurrencyApi() {
  const apiKey = `cfd1f0d46eaec5cc52f76a68`;
  const from = fromSelect.value || "USD";
  if (!from) {
    console.log("No currency selected");
    return;
  }
  try {
    const res = await fetch(
      `https://v6.exchangerate-api.com/v6/${apiKey}/latest/${from}`,
    );
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    currentRates = await res.json();
  } catch (error) {
    console.log(error.message);
  }
}
// DISPLAY THE CURRENCY CHANGING
function displayResult() {
  if (!currentRates) return; //~ TO PROTECT THE CODE ===> IF THE API CALLING FAILED DON'T RUN THE FUN (EARLY RETURN OR GUARD CLAUSES)
  // SELECTORS
  const resultCode = document.getElementById("currencyCode");
  const rateInfo = document.querySelector(".exchange-rate-info p");
  const resultAmount = document.getElementById("rightConvert");
  const lastUpdated = document.querySelector(".exchange-rate-info small");
  //MAIN LOGIC
  const amount = parseFloat(amountInput.value) || 100; // TO CONVERT THE STR INTO NUMBER
  const to = toSelect.value;
  const from = fromSelect.value;
  const rate = currentRates.conversion_rates[to]; // GET THE EXCHANGE PRICE
  const result = amount * rate;
  // THE LEFT SIDE (from)
  fromAmount.textContent = amount;
  fromCode.textContent = from;

  // THE RIGHT SIDE (to)
  resultAmount.textContent = Number(result).toLocaleString(); // TO PUT COMMA BETWEEN NUMBERS
  resultCode.textContent = to;

  // PRICE INFORMATION
  const lastUpdate = new Date(
    currentRates.time_last_update_utc,
  ).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  rateInfo.textContent = `1 ${from} = ${rate.toFixed(4)} ${to}`;
  lastUpdated.textContent = `Last updated: ${lastUpdate}`;
  updatePopularRates();
}
//* EVENTS ==> CONVERT BUTTON
convertBtn.addEventListener("click", async () => {
  showLoader();
  await getCurrencyApi(); // DUE TO THE FUN RETURN PROMISE AND I NEED TO WAIT UNTIL FINISH THE CALLING AND THEN EXECUTE THE DISPLAY FUN
  currentResult.classList.remove("hidden");
  hideLoader();
  displayResult();
});
//* EVENTS ==> SWAP BUTTON
swapBtn.addEventListener("click", async () => {
  let temp = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = temp;

  await getCurrencyApi(); // DUE TO THE FUN RETURN PROMISE AND I NEED TO WAIT UNTIL FINISH THE CALLING AND THEN EXECUTE THE DISPLAY FUN
  displayResult();
});

function updatePopularRates() {
  // If API DATA HASN'T LOADED SUCCESSFULLY, EXIT THE FUN (EARLY RETURN)
  if (!currentRates) return;
  popularCards.forEach((card) => {
    const currencyCode = card.querySelector(".code").textContent.trim();
    const rateElement = card.querySelector(".rate");
    // GET THE UPDATED PRICE
    const liveRate = currentRates.conversion_rates[currencyCode];
    if (liveRate) {
      rateElement.textContent = liveRate.toFixed(4);
    }
  });
}
function setupPopularCardsEvents() {
  popularCards.forEach((card) => {
    card.addEventListener("click", () => {
      const currencyCode = card.querySelector(".code").textContent.trim();
      toSelect.value = currencyCode;
      displayResult();
    });
  });
}
// DISPLAY THE EVENTS SECTION
function displayEvents(finalEvents) {
  let eventsData = finalEvents._embedded;
  if (!finalEvents._embedded) {
    eventsCard.innerHTML = `
<div class="empty-state">
        <div class="empty-icon"><i data-fa-i2svg=""><svg class="svg-inline--fa fa-ticket" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="ticket" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" data-fa-i2svg=""><path fill="currentColor" d="M64 64C28.7 64 0 92.7 0 128v64c0 8.8 7.4 15.7 15.7 18.6C34.5 217.1 48 235 48 256s-13.5 38.9-32.3 45.4C7.4 304.3 0 311.2 0 320v64c0 35.3 28.7 64 64 64H512c35.3 0 64-28.7 64-64V320c0-8.8-7.4-15.7-15.7-18.6C541.5 294.9 528 277 528 256s13.5-38.9 32.3-45.4c8.3-2.9 15.7-9.8 15.7-18.6V128c0-35.3-28.7-64-64-64H64zm64 112l0 160c0 8.8 7.2 16 16 16H432c8.8 0 16-7.2 16-16V176c0-8.8-7.2-16-16-16H144c-8.8 0-16 7.2-16 16zM96 160c0-17.7 14.3-32 32-32H448c17.7 0 32 14.3 32 32V352c0 17.7-14.3 32-32 32H128c-17.7 0-32-14.3-32-32V160z"></path></svg></i></div>
        <h3>No Events Found</h3>
        <p>No events found for this location</p>
      </div>
    `;
    return;
  }

  const FALLBACK_IMAGE = "https://via.placeholder.com/400x250?text=No+Image";

  let eventsCarton = eventsData.events
    .map((event, i) => {
      const date = event.dates?.start?.localDate || "TBA";
      const time = event.dates?.start?.localTime?.slice(0, 5) || "TBA";
      const venue = event._embedded?.venues?.[0]?.name || "TBA";
      const city = event._embedded?.venues?.[0]?.city?.name || "";
      const category = event.classifications?.[0]?.segment?.name || "Event";
      const eventName = event.name || "Untitled Event";
      const eventId = event.id || `event-${i}`;
      const imageUrl =
        Array.isArray(event.images) && event.images.length > 0
          ? event.images[0]?.url || FALLBACK_IMAGE
          : FALLBACK_IMAGE;

      const ticketUrl = event.url || "#";

      const isFav = savedCalendarFavorites.some((item) => item.id === eventId);

      return ` <div class="event-card">
              <div class="event-card-image">
                <img src="${imageUrl}" alt="${eventName}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';">
                <span class="event-card-category">${category}</span>
                <button class="event-card-save event-action-btn ${isFav ? "active" : ""}"
  data-id="${eventId}"
  data-name="${eventName}"
  data-local="${venue}"
  data-date="${date}"><i class="fa-regular fa-heart"></i></button>
              </div>
              <div class="event-card-body">
                <h3>${eventName}</h3>
                <div class="event-card-info">
                  <div><i class="fa-regular fa-calendar"></i>${date} at ${time}</div>
                  <div><i class="fa-solid fa-location-dot"></i>${venue}, ${city}</div>
                </div>
                <div class="event-card-footer">
                  <button class="btn-event event-action-btn ${isFav ? "active" : ""}"
  data-id="${eventId}"
  data-name="${eventName}"
  data-local="${venue}${city ? ", " + city : ""}"
  data-date="${date}"><i class="fa-regular fa-heart "></i> Save</button>
                  <a href="${ticketUrl}" target="_blank" class="btn-buy-ticket"><i class="fa-solid fa-ticket"></i> Buy Tickets</a>
                </div>
              </div>
            </div>`;
    })
    .join("");
  eventsCard.innerHTML = eventsCarton;
}
// HELPER FUN
function formatDate(date) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
// DISPLAY THE WEEKEND SECTION
function displayLongWeekend(weekend) {
  const weekendCard = document.getElementById("lw-content");
  let weekendCarton = ``;

  for (let i = 0; i < weekend.length; i++) {
    let start = new Date(weekend[i].startDate);
    let end = new Date(weekend[i].endDate);

    let startDate = start.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    let endDate = end.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    let daysHTML = "";
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const currentDate = d.getDay();
      const isBridgeDay = currentDate === 0 || currentDate === 6;
      let weekendOnly = d.toLocaleDateString("en-US", { weekday: "short" });
      let dayOnly = d.getDate();

      daysHTML += `
      <div class="lw-day ${isBridgeDay ? "weekend" : ""}">
        <span class="name">${weekendOnly}</span>
        <span class="num">${dayOnly}</span>
      </div>
    `;
    }

    const infoBox = weekend[i].needBridgeDay
      ? `<div class="lw-info-box warning">
         <i class="fa-solid fa-triangle-exclamation"></i>
         Requires taking a bridge day off
       </div>`
      : `<div class="lw-info-box success">
         <i class="fa-solid fa-check-circle"></i>
         No extra days off needed!
       </div>`;

    const weekendId = `weekend-${i}`;
    const isFav = savedCalendarFavorites.some((item) => item.id === weekendId);

    weekendCarton += `
    <div class="lw-card">
      <div class="lw-card-header">
        <span class="lw-badge">
          <i class="fa-solid fa-calendar-days"></i>
          ${weekend[i].dayCount} Days
        </span>
        <button class="weekend-action-btn ${isFav ? "active" : ""}" data-id="${weekendId}" data-name="${weekend[i].dayCount + " Day Long Weekend"}"
  data-local="${weekend[i].needBridgeDay ? "Bridge day needed" : "No Bridge day need"}" data-date="${formatDate(weekend[i].startDate)} - ${formatDate(weekend[i].endDate)}">
          <i class="fa-regular fa-heart"></i>
        </button>
      </div>

      <h3>Long Weekend # ${i + 1}</h3>

      <div class="lw-dates">
        <i class="fa-regular fa-calendar"></i>
        ${startDate} - ${endDate}
      </div>

      ${infoBox}

      <div class="lw-days-visual">
        ${daysHTML}
      </div>
    </div>
  `;
  }
  weekendCard.innerHTML = weekendCarton;
}
//* EVENTS ===> TO FAV PART
document.addEventListener("click", (e) => {
  // GET THE OBJECT FROM HOLIDAY SECTION THAT WILL PUSH IN THE ARRAY
  const holidayBtn = e.target.closest(".holiday-action-btn");
  if (holidayBtn) {
    const holidayData = {
      id: holidayBtn.dataset.id,
      name: holidayBtn.dataset.name,
      localName: holidayBtn.dataset.local,
      date: holidayBtn.dataset.date,
      type: "holiday",
    };
    handleToggleFavorite(holidayData);
    return;
  }
  // GET THE OBJECT FROM EVENTS SECTION THAT WILL PUSH IN THE ARRAY
  const eventBtn = e.target.closest(".event-action-btn");
  if (eventBtn) {
    const eventData = {
      id: eventBtn.dataset.id,
      name: eventBtn.dataset.name,
      localName: eventBtn.dataset.local,
      date: eventBtn.dataset.date,
      type: "event",
    };
    handleToggleFavorite(eventData);
    return;
  }
  // GET THE OBJECT FROM WEEKEND SECTION THAT WILL PUSH IN THE ARRAY
  const weekendBtn = e.target.closest(".weekend-action-btn");
  if (weekendBtn) {
    const weekendData = {
      id: weekendBtn.dataset.id,
      name: weekendBtn.dataset.name,
      localName: weekendBtn.dataset.local,
      date: weekendBtn.dataset.date,
      type: "longweekend",
    };
    handleToggleFavorite(weekendData);
    return;
  }
});

function handleToggleFavorite(itemData) {
  // TO MAKE THE ICON "TOGGLE" ==> ADD WHEN CLICK AND DELETE WHEN CLICK AGAIN
  const index = savedCalendarFavorites.findIndex(
    (item) => item.id === itemData.id,
  );

  const allMatchingBtns = document.querySelectorAll(
    `[data-id="${CSS.escape(itemData.id)}"]`,
  );

  if (index === -1) {
    savedCalendarFavorites.push(itemData);
    allMatchingBtns.forEach((btn) => btn.classList.add("active"));
    updateSavedCount();
    showToast(`"${itemData.name}" added to favorites`, "success");
  } else {
    savedCalendarFavorites.splice(index, 1);
    allMatchingBtns.forEach((btn) => btn.classList.remove("active"));
    updateSavedCount();
    showToast(`"${itemData.name}" removed from favorites`, "info");
  }

  localStorage.setItem(
    "userCalendarFavoritesData",
    JSON.stringify(savedCalendarFavorites),
  );
  displayFavorites();
}
// TO WAIT UNTIL THE HTML LOAD
document.addEventListener("DOMContentLoaded", () => {
  displayFavorites();
  favBar();
});
// DISPLAY FAV CARD ==>
function displayFavorites(itemsToShow = savedCalendarFavorites) {
  if (!plansContainer) return;

  if (itemsToShow.length === 0) {
    plansContainer.innerHTML = `<div class="empty-state">
        <div class="empty-icon"><i data-fa-i2svg=""><svg class="svg-inline--fa fa-heart-crack" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="heart-crack" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M119.4 44.1c23.3-3.9 46.8-1.9 68.6 5.3l49.8 77.5-75.4 75.4c-1.5 1.5-2.4 3.6-2.3 5.8s1 4.2 2.6 5.7l112 104c2.9 2.7 7.4 2.9 10.5 .3s3.8-7 1.7-10.4l-60.4-98.1 90.7-75.6c2.6-2.1 3.5-5.7 2.4-8.8L296.8 61.8c28.5-16.7 62.4-23.2 95.7-17.6C461.5 55.6 512 115.2 512 185.1v5.8c0 41.5-17.2 81.2-47.6 109.5L283.7 469.1c-7.5 7-17.4 10.9-27.7 10.9s-20.2-3.9-27.7-10.9L47.6 300.4C17.2 272.1 0 232.4 0 190.9v-5.8c0-69.9 50.5-129.5 119.4-141z"></path></svg></i></div>
        <h3>No Saved Plans Yet</h3>
        <p>Start exploring and save holidays, events, or long weekends you like!</p>
        <button class="btn-primary">
          <i data-fa-i2svg=""><svg class="svg-inline--fa fa-compass" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="compass" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zm50.7-186.9L162.4 380.6c-19.4 7.5-38.5-11.6-31-31l55.5-144.3c3.3-8.5 9.9-15.1 18.4-18.4l144.3-55.5c19.4-7.5 38.5 11.6 31 31L325.1 306.7c-3.2 8.5-9.9 15.1-18.4 18.4zM288 256a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"></path></svg></i>
          Start Exploring
        </button>
      </div>`;
    return;
  }

  let carton = "";
  itemsToShow.forEach((item) => {
    carton += `
      <div class="plan-card">
        <span class="plan-card-type ${item.type}">${item.type.toUpperCase()}</span>
        <div class="plan-card-content">
          <h4>${item.name}</h4>
          <div class="plan-card-details">
            <div><i class="fa-regular fa-calendar"></i> ${item.date}</div>
            <div><i class="fa-solid fa-circle-info"></i> ${item.localName}</div>
          </div>
          <div class="plan-card-actions">
            <button class="btn-plan-remove" onclick="removePlan('${item.id}')">Remove</button>
          </div>
        </div>
      </div>
    `;
  });
  plansContainer.innerHTML = carton;
}
// FAVORITE BAR AND FILTERED BY TYPE
function favBar() {
  const bar = document.querySelector(".plans-filter-bar");
  if (!bar) return;

  bar.addEventListener("click", (e) => {
    const filterBtn = e.target.closest(".plan-filter");
    if (!filterBtn) return;

    bar
      .querySelectorAll(".plan-filter")
      .forEach((btn) => btn.classList.remove("active"));
    filterBtn.classList.add("active");

    const barType = filterBtn.dataset.filter;

    if (barType === "all") {
      displayFavorites(savedCalendarFavorites);
    } else {
      const filteredFavorites = savedCalendarFavorites.filter(
        (item) => item.type === barType,
      );
      displayFavorites(filteredFavorites);
    }
  });
}
window.removePlan = function (id) {
  Swal.fire({
    title: " Remove Plan?",
    text: "Are you sure you want to remove this plan?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, Remove it !",
    confirmButtonColor: "#dc3545",
    cancelButtonText: "Cancel",
    reverseButtons: true,
  }).then((result) => {
    if (result.isConfirmed) {
      savedCalendarFavorites = savedCalendarFavorites.filter(
        (item) => item.id !== id,
      );
      localStorage.setItem(
        "userCalendarFavoritesData",
        JSON.stringify(savedCalendarFavorites),
      );
      updateSavedCount();
      displayFavorites();
      const matchingBtns = document.querySelectorAll(
        `[data-id="${CSS.escape(id)}"]`,
      );
      matchingBtns.forEach((btn) => btn.classList.remove("active"));

      Swal.fire({
        title: "Removed!",
        text: "This Plan is Removed",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  });

  const activeBtn = document.querySelector(".plan-filter.active");
  const currentFilter = activeBtn ? activeBtn.dataset.filter : "all";

  if (currentFilter === "all") {
    displayFavorites(savedCalendarFavorites);
  } else {
    displayFavorites(
      savedCalendarFavorites.filter((item) => item.type === currentFilter),
    );
  }
};
function clearAllFav() {
  Swal.fire({
    title: "Clear All Plans?",
    text: "This will permanently delete all your saved plans. This action cannot be undone!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete",
    cancelButtonText: "Cancel",
    confirmButtonColor: "#d33",
    reverseButtons: true,
  }).then((result) => {
    if (result.isConfirmed) {
      savedCalendarFavorites = [];
      updateSavedCount();
      displayFavorites();
      localStorage.setItem(
        "userCalendarFavoritesData",
        JSON.stringify(savedCalendarFavorites),
      );
      document
        .querySelectorAll(
          ".holiday-action-btn.active, .event-action-btn.active, .weekend-action-btn.active",
        )
        .forEach((btn) => btn.classList.remove("active"));

      Swal.fire({
        title: "Deleted!",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  });
}
//* EVENTS ===> TO CLEAR ALL PLANS WHEN CLICKED
clearAllPlans.addEventListener("click", clearAllFav);
function updateSavedCount() {
  const favCount = document.getElementById("plans-count");
  if (favCount) {
    favCount.textContent = savedCalendarFavorites.length;
    dashboardFavCount.textContent = savedCalendarFavorites.length;
    if (savedCalendarFavorites.length === 0) {
      favCount.classList.add("hidden");
    } else {
      favCount.classList.remove("hidden");
    }
  }

  const countAll = document.getElementById("filter-all-count");
  const countHoliday = document.getElementById("filter-holiday-count");
  const countEvent = document.getElementById("filter-event-count");
  const countLongweekend = document.getElementById("filter-lw-count");

  if (countAll) countAll.textContent = savedCalendarFavorites.length;

  if (countHoliday) {
    countHoliday.textContent = savedCalendarFavorites.filter(
      (item) => item.type === "holiday",
    ).length;
  }

  if (countEvent) {
    countEvent.textContent = savedCalendarFavorites.filter(
      (item) => item.type === "event",
    ).length;
  }

  if (countLongweekend) {
    countLongweekend.textContent = savedCalendarFavorites.filter(
      (item) => item.type === "longweekend",
    ).length;
  }
}

function showToast(message, type = "info") {
  const toastContainer =
    document.getElementById("toast-container") || document.body;

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;

  const iconPath =
    type === "success"
      ? `<path fill="currentColor" d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path>`
      : `<path fill="currentColor" d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM216 336h24V272H216c-13.3 0-24-10.7-24-24s10.7-24 24-24h48c13.3 0 24 10.7 24 24v88h8c13.3 0 24 10.7 24 24s-10.7 24-24 24H216c-13.3 0-24-10.7-24-24s10.7-24 24-24zm40-208a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"></path>`;

  toast.innerHTML = `
    <i data-fa-i2svg="">
      <svg class="svg-inline--fa" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
        ${iconPath}
      </svg>
    </i>
    <span>${message}</span>
    <button class="toast-close" onclick="this.parentElement.remove()">
      <i data-fa-i2svg="">
        <svg class="svg-inline--fa" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512">
          <path fill="currentColor" d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"></path>
        </svg>
      </i>
    </button>
  `;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    if (toast.parentElement) toast.remove();
  }, 3000);
}


(() => {
  getAllCountries();
  currentDateAndTime();
  getCurrencyApi();
  changeActive();
  displayWeather();
  showEmptySunState();
  navigateToDashboard();
  updateSavedCount();
  setupPopularCardsEvents();
})();
