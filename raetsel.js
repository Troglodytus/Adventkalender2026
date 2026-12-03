window.MENDEL = {
  year: 2026,
  timeZone: "Europe/Vienna",
  developerEnabled: true,
  developerDefault: false,

  libraryCard: {
    bookNumber: "1929-022",
    group: "E – Erzählungen",
    title: "Zweig, Stefan – Buchmendel",
    source: "Neue Freie Presse, 1.–3. XI. 1929",
    year: 1929,
    pages: "22 (S. 5–26)",
    subtitle: "Eine Erzählung",
    illustrations: "–",
    loans: [
      { reader: "BN116", group: "III", due: "30.11.1929" },
      { reader: "DE004", group: "III", due: "30.11.2026" },
      { reader: "NS003", group: "IV", due: "24.12.2026" }
    ]
  },

  finale: null,

  days: {
    1: {
      title: "Der erste Eintrag",
      page: "5",
      answer: "GLUCK",
      solution: "Gluck – der erste Name ist gefunden.",
      fragment: "KLANG"
    },

    2: {
      title: "Das zweite Fragment",
      page: "6",
      image: "./Day02.jpg",
      imageAlt: "Das Ossuarium von Sedlec",
      answer: "SEDLEC",
      solution: "Sedlec – das Ossuarium ist erkannt.",
      fragment: "GRABMAL"
    },
    3: {
      title: "Die Partie der Professoren",
      page: "7",
      answer: "G3",
      solution: "Die Zugfolge ist gefunden.",
      fragment: "QUEEN",
      chess: {
        fen: "r5k1/pR3pbp/2p2np1/3p4/P1PP4/B3rp2/3N1P2/1R1QKN1q w - - 0 1",
        line: ["f2e3","h1h4","f1g3","h4g3"],
        player: "b"
      }
    },
    4: {
      title: "Das Magnetkabinett",
      page: "8",
      answer: "MESMER",
      solution: "Die Nadeln haben das Geheimnis des Magnetiseurs enthüllt.",
      fragment: "RICHTUNG",
      magnet: true
    },
    5: {
      title: "Mendels Antiquariatskatalog",
      page: "9",
      answer: "ANTIQUAR",
      solution: "Der Katalog ist vollständig.",
      fragment: "BUCHHANDEL",
      catalog: {
        "books": [
          {
            "title": "Malleus Maleficarum",
            "year": 1487,
            "author": 0,
            "letter": "A"
          },
          {
            "title": "Nützlicher Unterricht wider den Teufel zu streiten",
            "year": 1774,
            "author": 1,
            "letter": "N"
          },
          {
            "title": "Rapport des commissaires… du magnétisme animal",
            "year": 1784,
            "author": 2,
            "letter": "T"
          },
          {
            "title": "Recherches… sur le somnambulisme naturel",
            "year": 1811,
            "author": 3,
            "letter": "I"
          },
          {
            "title": "Neurypnology",
            "year": 1843,
            "author": 4,
            "letter": "Q"
          },
          {
            "title": "A Treatise on Electricity and Magnetism",
            "year": 1873,
            "author": 5,
            "letter": "U"
          },
          {
            "title": "Science and Health",
            "year": 1875,
            "author": 6,
            "letter": "A"
          },
          {
            "title": "Isis Unveiled",
            "year": 1877,
            "author": 7,
            "letter": "R"
          }
        ],
        "authors": [
          "Heinrich Kramer",
          "Johann Joseph Gaßner",
          "Jean-Sylvain Bailly u. a.",
          "Marquis de Puységur",
          "James Braid",
          "James Clerk Maxwell",
          "Mary Baker Eddy",
          "Helena P. Blavatsky"
        ],
        "order": [
          5,
          3,
          7,
          0,
          6,
          2,
          4,
          1
        ]
      }
    },
    6: {
      title: "Ein ungewöhnlicher Name",
      page: "10",
      answer: "EREN",
      solution: "Ein Name aus einer anderen Welt.",
      fragment: "HISTORIA"
    },
    7: {
      title: "„Ich zeig dich an!“ – Mendel",
      page: "11",
      answer: "NEUE FREIE PRESSE",
      solution: "",
      fragment: "ZEITUNG"
    },
    8: {
      title: "Nur einer ist er schuldig…",
      page: "12",
      answer: "TODSÜNDEN",
      solution: "TODSÜNDEN",
      fragment: "FREVEL"
    },
    9: {
      title: "Finde Princeton University",
      page: "13",
      answer: "PRINCETON",
      solution: "Princeton University",
      fragment: "WISSENSCHAFT",
      geography: {
        latitude: 40.34285,
        longitude: -74.65682,
        radiusKm: 100
      }
    },
    10: {
      title: "Eine Welt über unserer Welt",
      page: "14",
      image: "./assets/day10-brille.svg",
      imageAlt: "Antike Brille mit winzigen Lettern. Non omnia oculis patent.",
      answer: "4348",
      solution: "",
      fragment: "OBJEKTIV"
    },
    11: {
      title: "Die verlorenen Spuren",
      page: "15",
      answer: "SPUREN",
      solution: "Nicht jede Spur verweht.",
      fragment: "LESART",
      crossword: {
        "width": 9,
        "height": 14,
        "words": [
          {
            "number": 1,
            "dir": "down",
            "x": 5,
            "y": 0,
            "answer": "SCHOKOLADEFRAU",
            "clue": "Sporschil vulgo …?"
          },
          {
            "number": 2,
            "dir": "down",
            "x": 8,
            "y": 0,
            "answer": "FLORIANIGASSE",
            "clue": "In welcher Gasse befindet sich das Kurzwarengeschäft?"
          },
          {
            "number": 3,
            "dir": "across",
            "x": 0,
            "y": 1,
            "answer": "SPORSCHIL",
            "clue": "Wer erinnert sich letztendlich an Mendel?"
          },
          {
            "number": 3,
            "dir": "down",
            "x": 0,
            "y": 1,
            "answer": "STANDHARTNER",
            "clue": "Wie hieß der ehemalige Besitzer des Cafés?"
          },
          {
            "number": 4,
            "dir": "across",
            "x": 2,
            "y": 8,
            "answer": "MANDL",
            "clue": "Mit wem verwechselt der Oberkellner Mendel?"
          },
          {
            "number": 5,
            "dir": "across",
            "x": 4,
            "y": 11,
            "answer": "KREMS",
            "clue": "In der Nähe welcher Stadt lebt der ehemalige Oberkellner?"
          }
        ],
        "extract": [
          [
            0,
            1
          ],
          [
            1,
            1
          ],
          [
            5,
            13
          ],
          [
            8,
            3
          ],
          [
            6,
            11
          ],
          [
            4,
            8
          ]
        ]
      }
    },
    12: {
      title: "Ein Kopf ohne Welt",
      page: "16",
      answer: "BLENDUNG",
      solution: "BLENDUNG",
      fragment: "SCHRIFT"
    },
    13: {
      title: "Eine Postkarte nach Paris",
      page: "17",
      answer: "LABOURDAIRE",
      solution: "LABOURDAIRE",
      fragment: "KORRESPONDENZ"
    },
    14: {
      title: "Die chiffrierte Postkarte",
      page: "18",
      answer: "HOLBORN SQ",
      solution: "Die Chiffre ist entschlüsselt.",
      fragment: "ZENSUR"
    },
    15: {
      title: "Die Akte Jakob Mendel",
      page: "19",
      answer: "IRRTUM",
      solution: "IRRTUM",
      fragment: "STAAT",
      protocol: [
        {
          "heading": "I. Personalien",
          "rows": [
            [
              "Datum",
              "Ende 1915",
              true
            ],
            [
              "Name",
              "Jakob Mendel",
              true
            ],
            [
              "Geburtsort",
              "Wien",
              false
            ],
            [
              "Staatsbürgerschaft",
              "Österreichisch",
              false
            ],
            [
              "Staatsangehörigkeit des Vaters",
              "Russisch",
              true
            ],
            [
              "Wohnort",
              "Wien",
              true
            ]
          ]
        },
        {
          "heading": "II. Gewerbe und Legitimation",
          "rows": [
            [
              "Buchhändlerlizenz",
              "Vorhanden",
              false
            ],
            [
              "Hausierschein",
              "Vorhanden",
              true
            ],
            [
              "Weitere Ausweispapiere",
              "Vorhanden",
              false
            ]
          ]
        },
        {
          "heading": "III. Angaben zur Einreise",
          "rows": [
            [
              "Grenzübertritt",
              "Vor 23 Jahren",
              false
            ],
            [
              "Grund der Ausreise",
              "Vermeidung des Militärdienstes",
              true
            ],
            [
              "Erwerb des österreichischen Bürgerrechts",
              "Erfolgt",
              false
            ]
          ]
        },
        {
          "heading": "IV. Gegenstand des Verhörs",
          "rows": [
            [
              "Briefverkehr",
              "Frankreich und England",
              true
            ],
            [
              "Meldung als Ausländer",
              "Erfolgt",
              false
            ],
            [
              "Lektüre von Tageszeitungen",
              "Regelmäßig",
              false
            ]
          ]
        },
        {
          "heading": "V. Verfügung",
          "rows": [
            [
              "Überstellung",
              "Garnisonsgefängnis",
              true
            ],
            [
              "Weiterer Gewahrsam",
              "Konzentrationslager",
              true
            ]
          ]
        }
      ]
    },
    16: {
      title: "In tausend Stücke",
      page: "20",
      answer: "MAGISCHES TELESKOP",
      solution: "MAGISCHES TELESKOP",
      fragment: "LICHT",
      glasses: {
        words: ["MAGISCHES", "TELESKOP"]
      }
    },
    17: {
      title: "Die Briefe der Sammler",
      page: "21",
      answer: "DER HUND VON BASKERVILLE",
      solution: "Der Hund von Baskerville",
      fragment: "DER HUND VON BASKERVILLE",
      correspondence: {
        "letters": [
          {
            "sender": "Edler v. Pisek",
            "place": "Wien",
            "salutation": "Wertester Herr Mendel!",
            "body": [
              "Bei der neuerlichen Durchsicht meiner Erinnerungen bin ich auf eine empfindliche Lücke gestoßen. Es fehlt mir eine ältere Schrift über die Geschichte unserer Kriegsmarine, deren Titel mir leider entfallen ist.",
              "Darf ich Sie bitten, mir bei der Auffindung des Werkes behilflich zu sein? Auf Ihr außerordentliches Gedächtnis setze ich wie stets mein ganzes Vertrauen."
            ],
            "closing": "Mit vorzüglicher Hochachtung",
            "signature": "Edler v. Pisek",
            "role": "Flottenadmiral a. D."
          },
          {
            "sender": "Graf Schönberg",
            "place": "Graz",
            "salutation": "Sehr geehrter Herr Mendel!",
            "body": [
              "Für meine Sammlung heraldischer Werke suche ich seit geraumer Zeit ein älteres Wappenbuch des steirischen Adels. Eine vollständige Ausgabe mit sämtlichen Tafeln wäre mir von besonderem Interesse.",
              "Sollten Sie einem solchen Exemplar auf die Spur kommen, so bitte ich um gefällige Nachricht. Den Preis überlasse ich Ihrem Ermessen."
            ],
            "closing": "Mit verbindlichem Gruße",
            "signature": "Graf Schönberg",
            "role": "Statthalter a. D."
          },
          {
            "sender": "",
            "place": "Ohne Ortsangabe",
            "salutation": "Werter Buchmendel!",
            "body": [
              "Auf diskretem Wege ersuche ich Sie um die Beschaffung jener Sherlock-Holmes-Romane, deren Besitz mir dieser Tage nicht gestattet ist. Insbesondere interessieren mich die folgenden vier Titel:"
            ],
            "closingBody": "Eines dieser Werke steht bei mir über allen anderen. Da Sie ja wissen, wie sehr ich an meine Lesergruppe gebunden bin, brauche ich Ihnen wohl nicht eigens zu sagen, welches ich meine. Meinen Namen bitte ich nicht zu nennen.",
            "closing": "In aller Verschwiegenheit",
            "signature": "BN116",
            "role": ""
          }
        ],
        "choices": [
          "Eine Studie in Scharlachrot",
          "Das Zeichen der Vier",
          "Der Hund von Baskerville",
          "Das Tal der Angst"
        ],
        "correctIndex": 2,
        "question": "Welcher Titel hatte für den Sammler den größten Wert?"
      }
    },
    18: {
      title: "Die Klaviatur des Wissens",
      page: "22",
      answer: "MEMORIA",
      solution: "MEMORIA",
      fragment: "MELODIE",
      piano: {
        "melody": [
          78,
          78,
          77,
          78,
          78,
          77,
          78,
          76,
          74,
          78,
          77,
          78,
          78,
          77,
          78,
          78,
          77,
          78,
          83,
          81,
          81,
          78
        ],
        "rhythm": [
          2,
          1,
          1,
          2,
          1,
          1,
          2,
          2,
          2,
          1,
          1,
          2,
          1,
          1,
          2,
          1,
          1,
          2,
          2,
          2,
          1,
          1
        ],
        "rounds": [
          4,
          6,
          11,
          17,
          22
        ],
        "fragment": "MEMORIA",
        "piece": "Radetzkymarsch · Johann Strauss (Vater), op. 228"
      }
    },
    19: {
      title: "Mendel wird vom Hausierer zum Straßierer",
      page: "23",
      answer: "KAFFEELOS",
      solution: "KAFFEELOS",
      fragment: "SCHOCK",
      slider: {
        "size": 6,
        "exitRow": 2,
        "fragment": "KAFFEELOS",
        "pieces": [
          {
            "id": "mendel",
            "x": 0,
            "y": 2,
            "len": 2,
            "axis": "x",
            "kind": "mendel"
          },
          {
            "id": "p1",
            "x": 4,
            "y": 0,
            "len": 2,
            "axis": "x",
            "kind": "table"
          },
          {
            "id": "p2",
            "x": 2,
            "y": 3,
            "len": 2,
            "axis": "x",
            "kind": "chair"
          },
          {
            "id": "p3",
            "x": 2,
            "y": 1,
            "len": 2,
            "axis": "y",
            "kind": "chair"
          },
          {
            "id": "p4",
            "x": 5,
            "y": 2,
            "len": 3,
            "axis": "y",
            "kind": "screen"
          },
          {
            "id": "p5",
            "x": 0,
            "y": 0,
            "len": 2,
            "axis": "y",
            "kind": "chair"
          },
          {
            "id": "p6",
            "x": 1,
            "y": 0,
            "len": 2,
            "axis": "x",
            "kind": "chair"
          },
          {
            "id": "p7",
            "x": 0,
            "y": 4,
            "len": 3,
            "axis": "x",
            "kind": "screen"
          },
          {
            "id": "p8",
            "x": 3,
            "y": 1,
            "len": 2,
            "axis": "y",
            "kind": "chair"
          },
          {
            "id": "p9",
            "x": 4,
            "y": 3,
            "len": 2,
            "axis": "y",
            "kind": "chair"
          },
          {
            "id": "p10",
            "x": 3,
            "y": 4,
            "len": 2,
            "axis": "y",
            "kind": "table"
          },
          {
            "id": "p11",
            "x": 4,
            "y": 5,
            "len": 2,
            "axis": "x",
            "kind": "chair"
          }
        ]
      }
    },
    20: {
      title: "Der leere Tisch",
      page: "24",
      answer: "EINSAMKEIT",
      solution: "EINSAMKEIT",
      fragment: "EINSAMKEIT",
      differences: {
        "images": [
          "./SperlOriginal.jpg",
          "./SperlFake.jpg"
        ],
        "labels": [
          "Original",
          "Verändert"
        ],
        "fragment": "EINSAMKEIT",
        "coordinateMode": "pixels",
        "spots": [
          {
            "x": 415,
            "y": 415,
            "rx": 25,
            "ry": 25
          },
          {
            "x": 158,
            "y": 405,
            "rx": 25,
            "ry": 25
          },
          {
            "x": 539,
            "y": 304,
            "rx": 25,
            "ry": 25
          },
          {
            "x": 158,
            "y": 155,
            "rx": 25,
            "ry": 25
          },
          {
            "x": 329,
            "y": 194,
            "rx": 25,
            "ry": 25
          }
        ]
      }
    },
    21: {
      title: "Erinnerung ist Liebe",
      page: "25",
      answer: "VERBUNDEN",
      solution: "VERBUNDEN",
      fragment: "BILDBAND",
      memories: {
        "pictures": [
          {
            "image": "./assets/Day21_01.jpeg",
            "answer": "KRUMAU",
            "intro": "Fangen wir mal leicht an.",
            "fallback": "TSCHECHIEN"
          },
          {
            "image": "./assets/Day21_02.jpeg",
            "answer": "FAROE",
            "fallback": "FAROE"
          },
          {
            "image": "./assets/Day21_03.jpeg",
            "answer": "MANAROLA",
            "fallback": "ITALIEN"
          },
          {
            "image": "./assets/Day21_04.jpeg",
            "answer": "ZAKYNTHOS",
            "fallback": "GRIECHENLAND"
          },
          {
            "image": "./assets/Day21_05.jpeg",
            "answer": "HERAKLION",
            "intro": "Jetzt wird es etwas kniffliger.",
            "fallback": "GRIECHENLAND"
          },
          {
            "image": "./assets/Day21_06.jpeg",
            "answer": "PARIS",
            "fallback": "FRANKREICH"
          },
          {
            "image": "./assets/Day21_07.jpeg",
            "answer": "MOTOVUN",
            "fallback": "KROATIEN",
            "intro": "Bin gespannt ob du dich an die letzten hier noch erinnern kannst."
          },
          {
            "image": "./assets/Day21_08.jpeg",
            "answer": "FAIRY GLEN",
            "fallback": "SCHOTTLAND"
          },
          {
            "image": "./assets/Day21_09.jpeg",
            "answer": "DEN HAAG",
            "fallback": "BELGIEN"
          },
          {
            "image": "./assets/Day21_10.jpeg",
            "answer": "SEIS",
            "fallback": "ITALIEN"
          }
        ]
      }
    },
    22: {
      title: "Erotica et Curiosa",
      page: "26",
      answer: "AMOR",
      solution: "AMOR",
      fragment: "EROTICA",
      bookCipherHelp: true
    },
    23: {
      title: "KaffeeDKT",
      answer: "KAFFEEDKT",
      solution: "KaffeeDKT",
      fragment: "KRONEN",
      dkt: true
    },
    24: {
      title: "Mendels letztes Register",
      answer: "REGISTER",
      solution: "",
      fragment: null,
      lastRegister: true
    }

    // Weitere Tage hier ergänzen.
    // Beispiel:
    // 3: {
    //   title: "Titel",
    //   page: "7",
    //   answer: "WORT",
    //   solution: "Kurzer Lösungstext.",
    //   fragment: "X"
    // }
  }
};