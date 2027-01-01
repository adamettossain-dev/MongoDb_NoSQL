// Jeu de données commun aux exemples et sélecteurs du guide.
const cars = [{
    "id": 1,
    "modèle": "Clio",
    "marque": "Renault",
    "categorie": "Citadine",
    "année": 2022,
    "prix": 250,
    "locations": 18,
    "agence": "Rabat",
    "options": ["GPS", "Caméra"],
    "promo": true
  }, {
    "id": 2,
    "modèle": "208",
    "marque": "Peugeot",
    "categorie": "Citadine",
    "année": 2023,
    "prix": 280,
    "locations": 12,
    "agence": "Salé",
    "options": ["GPS"],
    "promo": false
  }, {
    "id": 3,
    "modèle": "Corolla",
    "marque": "Toyota",
    "categorie": "Berline",
    "année": 2021,
    "prix": 350,
    "locations": 24,
    "agence": "Rabat",
    "options": ["Caméra", "Bluetooth"]
  }, {
    "id": 4,
    "modèle": "Duster",
    "marque": "Dacia",
    "categorie": "SUV",
    "année": 2024,
    "prix": 400,
    "locations": 9,
    "agence": "Salé",
    "options": [],
    "promo": true
  }, {
    "id": 5,
    "modèle": "Mégane",
    "marque": "Renault",
    "categorie": "Berline",
    "année": 2020,
    "prix": 300,
    "locations": 14,
    "agence": "Rabat",
    "options": ["GPS", "Bluetooth", "Caméra"],
    "promo": false
  }, {
    "id": 6,
    "modèle": "Yaris",
    "marque": "Toyota",
    "categorie": "Citadine",
    "année": 2025,
    "prix": 320,
    "locations": 21,
    "agence": "Rabat",
    "options": ["GPS"]
  }, {
    "id": 7,
    "modèle": "3008",
    "marque": "Peugeot",
    "categorie": "SUV",
    "année": 2019,
    "prix": 450,
    "locations": 7,
    "agence": "Salé",
    "options": ["Caméra"],
    "promo": false
  }, {
    "id": 8,
    "modèle": "Captur",
    "marque": "Renault",
    "categorie": "SUV",
    "année": 2023,
    "prix": 380,
    "locations": 16,
    "agence": "Salé",
    "options": ["GPS", "Climatisation"],
    "promo": true
  }],
  one = s => document.querySelector(s),
  all = s => Array.from(document.querySelectorAll(s))
const safe = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
