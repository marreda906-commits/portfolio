export type ProjectMedia = { src: string; alt: string; caption: string; width: number; height: number; illustration: boolean; sourceId: number; badge?: string };

export type ProjectVideo = { src: string; poster: string; caption: string; duration: string };
export type ProjectDetail = { title: string; body: string };

export type Project = {
  cover: ProjectMedia;
  gallery: ProjectMedia[];
  video?: ProjectVideo;
  details?: ProjectDetail[];
  background: string;
  outcomes: string;
  status: string;
  slug: string;
  title: string;
  context: string;
  date: string;
  category: "Vision & embarqué" | "Énergie & commande" | "Mécanique & simulation" | "Maintenance & fiabilité";
  summary: string;
  tags: string[];
  objective: string;
  work: string[];
  scope: string;
  steps: string[];
  visual: "vision" | "energy" | "motor" | "battery" | "cnc" | "lane" | "robot" | "gear" | "maintenance";
  featured?: boolean;
};


const projectEntries: Project[] = [
  {
    "slug": "inspection-sertissages",
    "title": "YAZAKI — Contrôle qualité automatisé par vision industrielle",
    "context": "YAZAKI Morocco · PFA",
    "date": "2026",
    "category": "Vision & embarqué",
    "featured": true,
    "visual": "vision",
    "summary": "Automatiser l’inspection des sertissages, de la détection par YOLOv5 à la métrologie et à la traçabilité.",
    "tags": [
      "YOLOv5",
      "OpenCV",
      "Jetson Orin Nano",
      "PyQt"
    ],
    "objective": "Contrôler la qualité et les dimensions des sertissages à partir d’images.",
    "work": [
      "Déploiement de YOLOv5 sur NVIDIA Jetson Orin Nano.",
      "Segmentation du conducteur et de l’isolant, puis métrologie avec OpenCV.",
      "Développement d’une IHM Python / PyQt : inspection, traçabilité, rapports et comparaison automatique aux tolérances.",
      "Simulation de l’intégration avec un automate programmable Siemens sous TIA Portal."
    ],
    "scope": "Solution de vision déployée sur NVIDIA Jetson Orin Nano, avec interface d’inspection et traçabilité. L’intégration avec l’automate Siemens a été étudiée en simulation sous TIA Portal.",
    "steps": [
      "Image du sertissage",
      "Détection YOLOv5",
      "Segmentation et métrologie OpenCV",
      "Tolérances, IHM et traçabilité"
    ],
    "background": "Dans un contexte de fabrication de faisceaux électriques, le contrôle des sertissages associe identification visuelle, contrôle dimensionnel et traçabilité. Le PFA porte sur la conception de cette chaîne d’inspection.",
    "outcomes": "Une solution de vision sur Jetson et une IHM d’inspection sont documentées. Les captures montrent la segmentation et la métrologie ; elles ne suffisent pas à établir une précision statistique. La liaison Siemens reste simulée.",
    "status": "PFA · solution développée",
    "cover": {
      "src": "/projects/inspection-sertissages/02.webp",
      "caption": "Interface d’inspection : segmentation du sertissage, référence terminal et décision affichée.",
      "alt": "Interface d’inspection : segmentation du sertissage, référence terminal et décision affichée.",
      "width": 1919,
      "height": 1019,
      "illustration": false,
      "sourceId": 2
    },
    "gallery": [
      {
        "src": "/projects/inspection-sertissages/02.webp",
        "caption": "Interface d’inspection : segmentation du sertissage, référence terminal et décision affichée.",
        "alt": "Interface d’inspection : segmentation du sertissage, référence terminal et décision affichée.",
        "width": 1919,
        "height": 1019,
        "illustration": false,
        "sourceId": 2
      },
      {
        "src": "/projects/inspection-sertissages/03.webp",
        "caption": "Vue de métrologie manuelle : placement des repères et mesure de hauteur sur l’image.",
        "alt": "Vue de métrologie manuelle : placement des repères et mesure de hauteur sur l’image.",
        "width": 1919,
        "height": 1017,
        "illustration": false,
        "sourceId": 3
      },
      {
        "src": "/projects/inspection-sertissages/05.webp",
        "caption": "Photographie en atelier YAZAKI : environnement industriel du PFA.",
        "alt": "Photographie en atelier YAZAKI : environnement industriel du PFA.",
        "width": 1920,
        "height": 1440,
        "illustration": false,
        "sourceId": 5
      },
      {
        "src": "/projects/inspection-sertissages/04.webp",
        "caption": "Photographie de contexte chez YAZAKI Morocco.",
        "alt": "Photographie de contexte chez YAZAKI Morocco.",
        "width": 1440,
        "height": 1920,
        "illustration": false,
        "sourceId": 4
      }
    ]
  },
  {
    "slug": "supervision-energetique",
    "title": "ENSAM Meknès — Supervision énergétique & jumeau numérique",
    "context": "IoT & supervision",
    "date": "2026 · En cours",
    "category": "Énergie & commande",
    "visual": "energy",
    "summary": "Interconnecter les équipements électriques, la collecte Modbus et les interfaces de supervision du campus.",
    "tags": [
      "Raspberry Pi",
      "Modbus RTU/TCP",
      "IIoT",
      "Jumeau numérique"
    ],
    "objective": "Concevoir un suivi énergétique à partir des centrales de mesure, onduleurs et transformateurs électriques.",
    "work": [
      "Conception de la chaîne d’acquisition des données énergétiques du campus.",
      "Interconnexion des centrales de mesure, onduleurs et transformateurs via Raspberry Pi et Modbus RTU/TCP.",
      "Préparation d’une interface de supervision et d’une représentation numérique du campus."
    ],
    "scope": "Projet en cours : l’architecture de collecte, la communication Modbus et les interfaces de démonstration sont documentées. Les valeurs du tableau de bord fourni sont illustratives et ne constituent pas une campagne de mesures validée.",
    "steps": [
      "Mesures électriques",
      "Modbus & Raspberry Pi",
      "Supervision & modèle 3D"
    ],
    "background": "Le projet vise à réunir les données électriques dispersées du campus ENSAM Meknès. L’enjeu est l’interconnexion des équipements avant la mise en place d’une supervision énergétique.",
    "outcomes": "Une architecture d’acquisition et d’interconnexion a été définie autour de Raspberry Pi et Modbus. Une maquette de tableau de bord illustre l’exploitation prévue des données ; ses valeurs ne sont pas présentées comme des mesures réelles validées.",
    "status": "En cours",
    "details": [
      { "title": "Architecture technique", "body": "Les centrales de mesure, onduleurs et transformateurs constituent les sources envisagées. Le Raspberry Pi joue le rôle de passerelle de collecte avant la centralisation des informations." },
      { "title": "Acquisition & communication", "body": "La communication repose sur Modbus RTU/TCP. Le travail documenté porte sur l’interconnexion et la préparation de l’acquisition ; aucune série de mesures certifiée n’est fournie dans le lot." },
      { "title": "Interface & représentation du campus", "body": "Le tableau de bord fourni montre la structure fonctionnelle attendue : indicateurs, profil de consommation, répartition par usage et état des équipements. Les chiffres visibles servent uniquement à illustrer l’interface." }
    ],
    "cover": {
      "src": "/projects/supervision-energetique/28.webp",
      "caption": "Photographie de présentation avec la maquette 3D ENSAM Meknès à gauche et une interface d’observatoire à droite portant la mention « Campus Jorf Lasfar ». Les valeurs visibles sont illustratives.",
      "alt": "Mohamed Reda Marzouq entre deux écrans présentant une maquette 3D ENSAM Meknès et une interface d’observatoire énergétique.",
      "width": 1448,
      "height": 1086,
      "illustration": false,
      "sourceId": 28,
      "badge": "Photographie de présentation · écrans illustratifs"
    },
    "gallery": [
      {
        "src": "/projects/supervision-energetique/28.webp",
        "caption": "Photographie de présentation avec la maquette 3D ENSAM Meknès à gauche et une interface d’observatoire à droite portant la mention « Campus Jorf Lasfar ». Les valeurs visibles sont illustratives.",
        "alt": "Mohamed Reda Marzouq entre deux écrans présentant une maquette 3D ENSAM Meknès et une interface d’observatoire énergétique.",
        "width": 1448,
        "height": 1086,
        "illustration": false,
        "sourceId": 28,
        "badge": "Photographie de présentation · écrans illustratifs"
      },
      {
        "src": "/projects/supervision-energetique/23.webp",
        "caption": "Maquette du tableau de bord de supervision énergétique ENSAM Meknès. Les valeurs affichées sont illustratives et ne sont pas présentées comme des mesures validées.",
        "alt": "Maquette du tableau de bord de supervision énergétique du campus ENSAM Meknès.",
        "width": 1672,
        "height": 941,
        "illustration": true,
        "sourceId": 23,
        "badge": "Maquette d’interface · données illustratives"
      },
      {
        "src": "/projects/supervision-energetique/06.webp",
        "caption": "Illustration de présentation du campus ENSAM Meknès — provenance non confirmée. Les chiffres à l’écran ne sont pas présentés comme des mesures validées.",
        "alt": "Illustration de présentation du campus ENSAM Meknès — provenance non confirmée. Les chiffres à l’écran ne sont pas présentés comme des mesures validées.",
        "width": 1447,
        "height": 1087,
        "illustration": true,
        "sourceId": 6
      }
    ]
  },
  {
    "slug": "axe-cnc",
    "title": "Axe CNC — Conception électrique & commande",
    "context": "Électrotechnique & commande",
    "date": "2026",
    "category": "Énergie & commande",
    "visual": "cnc",
    "summary": "Dimensionner le servomoteur BLAC, choisir le variateur et concevoir les schémas de puissance et de commande.",
    "tags": [
      "BLAC",
      "AutoCAD Electrical",
      "Dimensionnement"
    ],
    "objective": "Dimensionner l’entraînement électrique d’un axe CNC et préparer les schémas associés.",
    "work": [
      "Calcul des inerties, couples d’accélération et de freinage et couple RMS.",
      "Choix du variateur.",
      "Conception des schémas de puissance, de commande et des plans de bornier sous AutoCAD Electrical."
    ],
    "scope": "Étude de dimensionnement de l’entraînement et conception des schémas de puissance, de commande et des plans de bornier.",
    "steps": [
      "Inerties & profil de mouvement",
      "Couples & choix de l’entraînement",
      "Schémas électriques"
    ],
    "background": "La commande d’un axe CNC nécessite de relier le mouvement demandé aux contraintes de l’entraînement. L’étude associe calculs mécaniques, choix du servomoteur et conception électrique.",
    "outcomes": "Dimensionnement du servomoteur BLAC et choix du variateur ; conception des schémas électriques. Les visuels disponibles montrent la CAO mécanique, pas les plans AutoCAD Electrical.",
    "status": "Étude de conception",
    "cover": {
      "src": "/projects/axe-cnc/08.webp",
      "caption": "Vue CAO de l’ensemble moteur, accouplement et axe. Elle accompagne l’étude de dimensionnement électrique.",
      "alt": "Vue CAO de l’ensemble moteur, accouplement et axe. Elle accompagne l’étude de dimensionnement électrique.",
      "width": 1455,
      "height": 899,
      "illustration": false,
      "sourceId": 8
    },
    "gallery": [
      {
        "src": "/projects/axe-cnc/08.webp",
        "caption": "Vue CAO de l’ensemble moteur, accouplement et axe. Elle accompagne l’étude de dimensionnement électrique.",
        "alt": "Vue CAO de l’ensemble moteur, accouplement et axe. Elle accompagne l’étude de dimensionnement électrique.",
        "width": 1455,
        "height": 899,
        "illustration": false,
        "sourceId": 8
      },
      {
        "src": "/projects/axe-cnc/07.webp",
        "caption": "Dessin CAO de l’assemblage : vues de l’entraînement et de la transmission.",
        "alt": "Dessin CAO de l’assemblage : vues de l’entraînement et de la transmission.",
        "width": 1392,
        "height": 834,
        "illustration": false,
        "sourceId": 7
      }
    ]
  },
  {
    "slug": "batterie-ve",
    "title": "Batterie de véhicule électrique — Modélisation multiphysique ANSYS",
    "context": "Modélisation multiphysique",
    "date": "2025 – 2026",
    "category": "Mécanique & simulation",
    "visual": "battery",
    "summary": "Simuler le refroidissement, les températures et les contraintes thermo-mécaniques d’un module batterie.",
    "tags": [
      "ANSYS",
      "Thermique",
      "Analyse mécanique"
    ],
    "objective": "Analyser le comportement thermique et mécanique d’un module batterie VE.",
    "work": [
      "Simulation du refroidissement et évaluation de Tmax, Tmin et de l’écart de température ΔT.",
      "Analyse thermo-mécanique des contraintes de Von Mises, des déformations et du facteur de sécurité."
    ],
    "scope": "Étude multiphysique par simulation sous ANSYS, associant l’évaluation du refroidissement à l’analyse thermo-mécanique du module.",
    "steps": [
      "Module batterie",
      "Simulation thermique",
      "Analyse thermo-mécanique"
    ],
    "background": "Le comportement d’un module batterie dépend du refroidissement et des sollicitations thermiques. L’étude combine simulation de température et analyse des conséquences mécaniques.",
    "outcomes": "Les captures documentent des champs de température sous ANSYS. Les conditions aux limites et un rapport complet seraient nécessaires pour comparer quantitativement les résultats.",
    "status": "Étude par simulation",
    "cover": {
      "src": "/projects/batterie-ve/09.webp",
      "caption": "Résultat de simulation ANSYS : distribution de température sur le module batterie, avec son échelle d’origine.",
      "alt": "Résultat de simulation ANSYS : distribution de température sur le module batterie, avec son échelle d’origine.",
      "width": 1430,
      "height": 595,
      "illustration": false,
      "sourceId": 9
    },
    "gallery": [
      {
        "src": "/projects/batterie-ve/09.webp",
        "caption": "Résultat de simulation ANSYS : distribution de température sur le module batterie, avec son échelle d’origine.",
        "alt": "Résultat de simulation ANSYS : distribution de température sur le module batterie, avec son échelle d’origine.",
        "width": 1430,
        "height": 595,
        "illustration": false,
        "sourceId": 9
      },
      {
        "src": "/projects/batterie-ve/10.webp",
        "caption": "Vue ANSYS Fluent : module batterie et champ de température dans l’environnement de simulation.",
        "alt": "Vue ANSYS Fluent : module batterie et champ de température dans l’environnement de simulation.",
        "width": 1600,
        "height": 853,
        "illustration": false,
        "sourceId": 10
      }
    ]
  },
  {
    "slug": "banc-moteur",
    "title": "Banc d’essai — Moteur asynchrone & charge variable",
    "context": "Machines électriques",
    "date": "2026",
    "category": "Énergie & commande",
    "visual": "motor",
    "summary": "Câbler et mettre en service un moteur asynchrone afin d’étudier son fonctionnement à vide et sous charge.",
    "tags": [
      "Moteur asynchrone",
      "Variateur",
      "Essais"
    ],
    "objective": "Étudier les caractéristiques d’un moteur asynchrone associé à un variateur et une charge active.",
    "work": [
      "Câblage, paramétrage et mise en service du banc.",
      "Essais à vide et en charge.",
      "Étude du couple, de la vitesse, du courant, de la puissance et du rendement."
    ],
    "scope": "Mise en service du banc et essais à vide et en charge, avec étude des caractéristiques électriques et mécaniques du moteur.",
    "steps": [
      "Câblage & paramétrage",
      "Essais à vide / en charge",
      "Étude des caractéristiques"
    ],
    "background": "Le banc permet de confronter le fonctionnement d’une machine asynchrone à différentes conditions de charge. Le travail couvre le câblage, la mise en service et les essais.",
    "outcomes": "Banc mis en service et essais à vide et en charge décrits dans le CV. La photo montre le montage ; aucune courbe expérimentale chiffrée n’est fournie.",
    "status": "Mise en service et essais",
    "cover": {
      "src": "/projects/banc-moteur/11.webp",
      "caption": "Banc de machines électriques : moteur, charge, câblage et équipements de mesure visibles.",
      "alt": "Banc de machines électriques : moteur, charge, câblage et équipements de mesure visibles.",
      "width": 1920,
      "height": 1628,
      "illustration": false,
      "sourceId": 11
    },
    "gallery": [
      {
        "src": "/projects/banc-moteur/11.webp",
        "caption": "Banc de machines électriques : moteur, charge, câblage et équipements de mesure visibles.",
        "alt": "Banc de machines électriques : moteur, charge, câblage et équipements de mesure visibles.",
        "width": 1920,
        "height": 1628,
        "illustration": false,
        "sourceId": 11
      }
    ]
  },
  {
    "slug": "suivi-de-voie",
    "title": "Suivi intelligent de voie — OpenCV & système embarqué",
    "context": "Vision embarquée",
    "date": "2025 – 2026",
    "category": "Vision & embarqué",
    "visual": "lane",
    "summary": "Détecter les marquages avec OpenCV et développer une logique embarquée de correction de trajectoire.",
    "tags": [
      "Python",
      "OpenCV",
      "Traitement d’image"
    ],
    "objective": "Extraire les marquages routiers d’un flux vidéo pour guider une correction de trajectoire.",
    "work": [
      "Détection des marquages routiers avec Python et OpenCV.",
      "Filtrage des détections et développement d’une logique de correction de trajectoire en temps réel."
    ],
    "scope": "Développement du traitement d’image sur flux vidéo et de la logique de correction de trajectoire en temps réel.",
    "steps": [
      "Flux vidéo",
      "Détection & filtrage",
      "Logique de correction"
    ],
    "background": "Le suivi de voie repose sur l’exploitation d’images d’une piste. Le projet associe détection des marquages, filtrage et logique de correction de trajectoire.",
    "outcomes": "Traitement vidéo et logique de correction développés. Les photographies documentent la plateforme et la piste de laboratoire, sans démontrer un niveau de performance autonome.",
    "status": "Développement et essais en laboratoire",
    "video": {
      "src": "/projects/suivi-de-voie/demonstration-suivi-voie.mp4",
      "poster": "/projects/suivi-de-voie/poster-demonstration.webp",
      "duration": "19 s",
      "caption": "Démonstration réelle en laboratoire : le prototype avance sur la piste balisée et négocie deux courbes. La séquence documente un prototype pédagogique, sans mesure chiffrée de précision ou de robustesse."
    },
    "cover": {
      "src": "/projects/suivi-de-voie/15.webp",
      "caption": "Plateforme sur une piste balisée en laboratoire, avec poste de supervision.",
      "alt": "Plateforme sur une piste balisée en laboratoire, avec poste de supervision.",
      "width": 740,
      "height": 1320,
      "illustration": false,
      "sourceId": 15
    },
    "gallery": [
      {
        "src": "/projects/suivi-de-voie/15.webp",
        "caption": "Plateforme sur une piste balisée en laboratoire, avec poste de supervision.",
        "alt": "Plateforme sur une piste balisée en laboratoire, avec poste de supervision.",
        "width": 740,
        "height": 1320,
        "illustration": false,
        "sourceId": 15
      },
      {
        "src": "/projects/suivi-de-voie/12.webp",
        "caption": "Interface de commande Adeept et retour caméra sur la piste. La capture fournie est tronquée en partie basse.",
        "alt": "Interface de commande Adeept et retour caméra sur la piste. La capture fournie est tronquée en partie basse.",
        "width": 1919,
        "height": 871,
        "illustration": false,
        "sourceId": 12
      },
      {
        "src": "/projects/suivi-de-voie/14.webp",
        "caption": "Plateforme robotique devant le poste de commande en laboratoire.",
        "alt": "Plateforme robotique devant le poste de commande en laboratoire.",
        "width": 960,
        "height": 1280,
        "illustration": false,
        "sourceId": 14
      },
      {
        "src": "/projects/suivi-de-voie/13.webp",
        "caption": "Visuel de présentation de la plateforme robotique. Provenance à confirmer ; ce visuel ne documente pas un prototype conçu intégralement par moi.",
        "alt": "Visuel de présentation de la plateforme robotique. Provenance à confirmer ; ce visuel ne documente pas un prototype conçu intégralement par moi.",
        "width": 625,
        "height": 491,
        "illustration": true,
        "sourceId": 13
      }
    ]
  },
  {
    "slug": "robot-inspection",
    "title": "Robot d’inspection ferroviaire TGV",
    "context": "Projet technique · SIANA",
    "date": "2025",
    "category": "Mécanique & simulation",
    "visual": "robot",
    "summary": "Concevoir l’assemblage mécanique et étudier les mouvements d’un robot d’inspection.",
    "tags": [
      "CATIA V5",
      "DMU Kinematics",
      "Motoréducteurs"
    ],
    "objective": "Étudier la conception mécanique d’un robot d’inspection ferroviaire TGV.",
    "work": [
      "Modélisation et assemblage mécanique sous CATIA V5.",
      "Dimensionnement des motoréducteurs et étude des mouvements avec DMU Kinematics."
    ],
    "scope": "Projet de conception mécanique : modèle et assemblage sous CATIA V5, dimensionnement des motoréducteurs et étude des mouvements avec DMU Kinematics.",
    "steps": [
      "Modélisation CAO",
      "Dimensionnement",
      "Étude cinématique"
    ],
    "background": "Le projet technique SIANA porte sur la conception mécanique d’un robot d’inspection ferroviaire. Le périmètre documenté concerne la CAO, les motoréducteurs et la cinématique.",
    "outcomes": "Modélisation et assemblage CATIA V5, dimensionnement des motoréducteurs et étude des mouvements. Les fichiers CAO et relevés d’essais ne sont pas fournis ; aucune réalisation physique n’est revendiquée.",
    "status": "Étude de conception",
    "cover": {
      "src": "/projects/robot-inspection/16.webp",
      "caption": "Illustration de présentation du robot ferroviaire — provenance non confirmée. Ce visuel ne constitue pas une preuve de fabrication ou d’essai sur rail.",
      "alt": "Illustration de présentation du robot ferroviaire — provenance non confirmée. Ce visuel ne constitue pas une preuve de fabrication ou d’essai sur rail.",
      "width": 1448,
      "height": 1086,
      "illustration": true,
      "sourceId": 16
    },
    "gallery": [
      {
        "src": "/projects/robot-inspection/16.webp",
        "caption": "Illustration de présentation du robot ferroviaire — provenance non confirmée. Ce visuel ne constitue pas une preuve de fabrication ou d’essai sur rail.",
        "alt": "Illustration de présentation du robot ferroviaire — provenance non confirmée. Ce visuel ne constitue pas une preuve de fabrication ou d’essai sur rail.",
        "width": 1448,
        "height": 1086,
        "illustration": true,
        "sourceId": 16
      }
    ]
  },
  {
    "slug": "elevateur-godets",
    "title": "Élévateur à godets — Dimensionnement mécanique",
    "context": "Dimensionnement mécanique",
    "date": "2024 – 2025",
    "category": "Mécanique & simulation",
    "visual": "gear",
    "summary": "Étudier la transmission mécanique, des puissances et couples aux arbres et engrenages.",
    "tags": [
      "Cinématique",
      "Transmission",
      "Motoréducteur"
    ],
    "objective": "Dimensionner les organes de transmission d’un élévateur à godets.",
    "work": [
      "Étude cinématique et dynamique et calcul des puissances et couples de transmission.",
      "Choix du motoréducteur et dimensionnement des arbres et engrenages."
    ],
    "scope": "Étude cinématique et dynamique de la transmission, choix du motoréducteur et dimensionnement des arbres et engrenages.",
    "steps": [
      "Étude cinématique & dynamique",
      "Puissances & couples",
      "Organes de transmission"
    ],
    "background": "L’élévateur à godets est étudié à travers sa chaîne de transmission. Le dimensionnement relie les besoins en puissance et en couple aux organes mécaniques.",
    "outcomes": "Étude cinématique et dynamique, choix du motoréducteur et dimensionnement des arbres et engrenages. Le dessin et sa présentation illustrent le travail de conception.",
    "status": "Étude de dimensionnement",
    "cover": {
      "src": "/projects/elevateur-godets/18.webp",
      "caption": "Dessin technique photographié : arbres, engrenages et vues d’assemblage. Certaines petites cotes nécessitent le document original.",
      "alt": "Dessin technique photographié : arbres, engrenages et vues d’assemblage. Certaines petites cotes nécessitent le document original.",
      "width": 3474,
      "height": 2466,
      "illustration": false,
      "sourceId": 18
    },
    "gallery": [
      {
        "src": "/projects/elevateur-godets/18.webp",
        "caption": "Dessin technique photographié : arbres, engrenages et vues d’assemblage. Certaines petites cotes nécessitent le document original.",
        "alt": "Dessin technique photographié : arbres, engrenages et vues d’assemblage. Certaines petites cotes nécessitent le document original.",
        "width": 3474,
        "height": 2466,
        "illustration": false,
        "sourceId": 18
      },
      {
        "src": "/projects/elevateur-godets/17.webp",
        "caption": "Présentation du dessin de transmission sur support papier.",
        "alt": "Présentation du dessin de transmission sur support papier.",
        "width": 1440,
        "height": 1920,
        "illustration": false,
        "sourceId": 17
      }
    ]
  },
  {
    "slug": "maintenance-preventive-lafarge",
    "title": "LafargeHolcim — Maintenance préventive & fiabilité industrielle",
    "context": "LafargeHolcim Maroc · Stage",
    "date": "Juillet – août 2025",
    "category": "Maintenance & fiabilité",
    "visual": "maintenance",
    "summary": "Analyser les défaillances des ensacheuses HAVER et structurer les priorités de maintenance par AMDEC, Pareto et MTBF.",
    "tags": ["Maintenance préventive", "AMDEC", "Pareto", "MTBF"],
    "objective": "Analyser les défaillances des ensacheuses HAVER ROTO PACKER et établir des priorités ainsi que des fréquences d’intervention préventive.",
    "work": [
      "Analyse des défaillances et identification des équipements critiques.",
      "Hiérarchisation des problèmes à l’aide de l’AMDEC et du diagramme de Pareto.",
      "Exploitation du MTBF pour étudier la fiabilité des équipements.",
      "Élaboration de recommandations et d’une fiche d’aide à la maintenance préventive."
    ],
    "scope": "Étude de maintenance et recommandations réalisées pendant le stage. Les documents fournis présentent la criticité, le classement des défaillances et des périodicités proposées ; aucun gain de disponibilité non mesuré n’est revendiqué.",
    "steps": ["Historique & défaillances", "AMDEC & criticité", "Pareto & priorités", "Plan préventif"],
    "background": "Le stage s’est déroulé dans l’environnement industriel de LafargeHolcim Maroc à Meknès. L’étude porte sur les ensacheuses HAVER ROTO PACKER, dont la continuité de fonctionnement dépend de sous-ensembles d’entraînement, de remplissage, de transmission et de fluidisation.",
    "outcomes": "Les livrables disponibles comprennent un tableau AMDEC, un diagramme de Pareto et une fiche d’aide à la maintenance. Ils permettent de documenter les organes critiques et des périodicités d’intervention proposées, sans démontrer à eux seuls un gain chiffré de disponibilité.",
    "status": "Étude de maintenance & recommandations",
    "details": [
      { "title": "Ensacheuses étudiées", "body": "L’analyse fournie couvre l’ensemble HAVER ROTO PACKER et plusieurs fonctions : entraînement, station de remplissage, transmission et fluidisation." },
      { "title": "AMDEC, Pareto & MTBF", "body": "L’AMDEC structure l’évaluation de la criticité, tandis que le Pareto hiérarchise les familles de défaillances. Le MTBF est mobilisé pour orienter les fréquences d’intervention préventive." },
      { "title": "Recommandations établies", "body": "La fiche d’aide relie les organes, modes et causes de défaillance, effets sur le système et périodes d’intervention proposées. Elle constitue un support de préparation de la maintenance." }
    ],
    "cover": {
      "src": "/projects/maintenance-preventive-lafarge/29.webp",
      "caption": "Mohamed Reda Marzouq devant le four industriel sur le site de LafargeHolcim Maroc.",
      "alt": "Mohamed Reda Marzouq en équipement de protection devant le four industriel LafargeHolcim.",
      "width": 960,
      "height": 960,
      "illustration": false,
      "sourceId": 29
    },
    "gallery": [
      { "src": "/projects/maintenance-preventive-lafarge/29.webp", "caption": "Mohamed Reda Marzouq devant le four industriel sur le site de LafargeHolcim Maroc.", "alt": "Mohamed Reda Marzouq en équipement de protection devant le four industriel LafargeHolcim.", "width": 960, "height": 960, "illustration": false, "sourceId": 29 },
      { "src": "/home/19.webp", "caption": "Équipement HAVER observé pendant le stage de maintenance chez LafargeHolcim Maroc.", "alt": "Équipement HAVER dans l’environnement industriel de LafargeHolcim Maroc.", "width": 960, "height": 1280, "illustration": false, "sourceId": 19 },
      { "src": "/projects/maintenance-preventive-lafarge/26.webp", "caption": "Tableau AMDEC fourni : fonctions, modes de défaillance et criticité des sous-ensembles de l’ensacheuse HAVER.", "alt": "Tableau AMDEC de l’ensacheuse HAVER ROTO PACKER.", "width": 425, "height": 757, "illustration": false, "sourceId": 26 },
      { "src": "/projects/maintenance-preventive-lafarge/24.webp", "caption": "Diagramme de Pareto fourni pour hiérarchiser les familles de défaillances observées.", "alt": "Diagramme de Pareto des défaillances LafargeHolcim.", "width": 467, "height": 382, "illustration": false, "sourceId": 24 },
      { "src": "/projects/maintenance-preventive-lafarge/25.webp", "caption": "Extrait de la fiche d’aide à la maintenance : organes, modes de défaillance, causes, effets et périodicités proposées.", "alt": "Fiche d’aide à la maintenance préventive de la station de remplissage HAVER.", "width": 597, "height": 632, "illustration": false, "sourceId": 25 },
      { "src": "/home/20.webp", "caption": "Photographie de terrain prise pendant le stage chez LafargeHolcim Maroc.", "alt": "Mohamed Reda Marzouq sur le site industriel LafargeHolcim.", "width": 960, "height": 1280, "illustration": false, "sourceId": 20 }
    ]
  },
  {
    "slug": "habilis",
    "title": "Étude et dimensionnement électrique BT d’un malaxeur industriel – HABILIS",
    "context": "ENSAM Meknès · Électrotechnique & BT",
    "date": "2026",
    "category": "Énergie & commande",
    "visual": "energy",
    "summary": "Analyse de la distribution triphasée BT, dimensionnement sous Caneco BT, protections, départs-moteurs, variateur ATV18 et interverrouillages de sécurité.",
    "tags": [
      "Caneco BT",
      "Distribution BT",
      "ATV18",
      "Protections & sélectivité",
      "Automatismes"
    ],
    "objective": "Analyser la distribution électrique BT triphasée d’un malaxeur industriel, dimensionner les protections et câbles sous Caneco BT et vérifier les chaînes de commande, de variation de vitesse et de sécurité.",
    "work": [
      "Analyse de la distribution triphasée BT : interrupteur général Q0, disjoncteur NS100N Vigi Q1, jeu de barres L1/L2/L3/N et double alimentation de commande 24 V AC (réseau T1 160 VA et secourue via onduleur Pulsar A1 / T2).",
      "Étude des trois départs de puissance (folio 004) : malaxeur M1 (230 V triphasé triangle, 90 W) via Q10, A1, KM1 et variateur ATV18 ; couvercle M2 (400 V triphasé étoile, 90 W) via Q2, inverseurs KM22/KM21 et relais thermique F2 ; chauffage R1–R3 (3 × 250 W en étoile avec neutre) via Q3 et KM3.",
      "Dimensionnement sous Caneco BT : bilan de puissance, sections de câbles, courts-circuits, choix et sélectivité des protections électriques.",
      "Étude des contacteurs, relais thermiques, variateur ATV18 (sélection de vitesses via K0 et entrées logiques LI3/LI4), automatismes (Modicon TSX Micro 37-22, régulation PT100 / %Q2.4) et interverrouillages de sécurité (porte S0/S10, maintien S11, arrêts d’urgence S1–S3, fin de course FDC BAS, capteur pale DET/KDET, synthèse défaut HA3 et consignation VAT)."
    ],
    "scope": "Étude électrique BT et analyse du dossier machine HABILIS à l’ENSAM Meknès : distribution triphasée, départs-moteurs, variateur ATV18, sécurités et démarche de consignation. Les notes de calcul détaillées Caneco BT ne sont pas jointes au dossier TP.",
    "steps": [
      "Architecture BT & jeu de barres",
      "Bilan & dimensionnement Caneco BT",
      "Protections, contacteurs & ATV18",
      "Interverrouillages & consignation"
    ],
    "background": "Le système HABILIS est une maquette industrielle de malaxeur associant une armoire de distribution (MD1AA513), une partie opérative (MD1AA514 : cuve chauffée, pale et couvercle motorisés) et un pupitre d’automatisme (MD1AA516). L’étude relie l’implantation physique de l’armoire aux schémas électriques BT dans une perspective de dimensionnement, de sécurité et de maintenance.",
    "outcomes": "Le dossier technique documente l’architecture complète de puissance et de commande, le câblage réel de l’armoire, les schémas Telemecanique (folios 003–007 et 014) ainsi que les conditions d’autorisation, de continuité sur onduleur et de consignation électrique.",
    "status": "Étude électrique BT & dossier machine",
    "details": [
      { "title": "Architecture BT & Caneco BT", "body": "Distribution triphasée en aval de Q0/Q1 sur jeu de barres L1/L2/L3/N vers trois départs (malaxeur M1 90 W, couvercle M2 90 W, chauffage 3 × 250 W). Le dimensionnement sous Caneco BT couvre le bilan de puissance, le calcul des câbles, les courants de court-circuit et la sélectivité des protections." },
      { "title": "Protections, contacteurs & ATV18", "body": "Protection générale par disjoncteur NS100N Vigi Q1 (bobine MN 24 V), sectionneurs-fusibles Q10/Q3, disjoncteur magnétique Q2 et relais thermique F2. Le variateur ATV18 (A10) génère du triphasé à fréquence variable pour M1 à partir d’une alimentation monophasée secourue, avec vitesses sélectionnées par K0 sur LI3/LI4." },
      { "title": "Automatismes & interverrouillages", "body": "Double commande 24 V AC (réseau T1 / relais K02 et secourue onduleur A1 / T2 / relais KA0). La sécurité repose sur le contact de porte S0/S10 (HS/ES), le sélecteur S11, les arrêts d’urgence S1–S3, le fin de course couvercle FDC BAS, le capteur de pale DET/KDET et la synthèse défaut HA3." }
    ],
    "cover": {
      "src": "/projects/habilis/01-couverture.webp",
      "caption": "Mohamed Reda Marzouq devant le malaxeur industriel HABILIS (à gauche) et l’armoire électrique ouverte (à droite).",
      "alt": "Mohamed Reda Marzouq entre le malaxeur industriel HABILIS et son armoire électrique câblée.",
      "width": 1920,
      "height": 1440,
      "illustration": false,
      "sourceId": 30
    },
    "gallery": [
      {
        "src": "/projects/habilis/01-couverture.webp",
        "caption": "Mohamed Reda Marzouq devant le malaxeur industriel HABILIS (à gauche) et l’armoire électrique ouverte (à droite).",
        "alt": "Mohamed Reda Marzouq entre le malaxeur industriel HABILIS et son armoire électrique câblée.",
        "width": 1920,
        "height": 1440,
        "illustration": false,
        "sourceId": 30
      },
      {
        "src": "/projects/habilis/02-armoire-interieure.webp",
        "caption": "Vue frontale de l’armoire électrique HABILIS câblée : disjoncteur Q1, transformateurs T1/T2, jeu de barres sous capot, départs Malaxeur / Couvercle / Chauffage et variateur ATV18.",
        "alt": "Intérieur câblé de l’armoire électrique HABILIS avec jeu de barres, contacteurs, relais thermiques et variateur ATV18.",
        "width": 1440,
        "height": 1920,
        "illustration": false,
        "sourceId": 31
      },
      {
        "src": "/projects/habilis/03-schema-puissance.png",
        "caption": "Schéma de puissance Telemecanique (folio 004) : distribution L1/L2/L3/N vers les trois départs (M1 Malaxeur via Q10/A1/KM1/A10, M2 Couvercle via Q2/KM22/KM21/F2, Chauffage R1–R3 via Q3/KM3).",
        "alt": "Schéma électrique de puissance des trois départs de l’armoire HABILIS.",
        "width": 1192,
        "height": 832,
        "illustration": false,
        "sourceId": 32
      },
      {
        "src": "/projects/habilis/04-implantation-armoire.png",
        "caption": "Plan d’implantation constructeur de l’armoire intérieure (folio 014, Telemecanique) : repérage des constituants et goulottes.",
        "alt": "Plan d’implantation constructeur de l’armoire électrique HABILIS.",
        "width": 812,
        "height": 615,
        "illustration": false,
        "sourceId": 33
      }
    ]
  }
];

const preferredProjectOrder = [
  "inspection-sertissages",
  "supervision-energetique",
  "maintenance-preventive-lafarge",
  "habilis",
  "banc-moteur",
  "batterie-ve",
  "axe-cnc",
  "robot-inspection",
  "suivi-de-voie",
  "elevateur-godets",
] as const;

export const projects: Project[] = preferredProjectOrder.map((slug) => {
  const project = projectEntries.find((entry) => entry.slug === slug);
  if (!project) throw new Error(`Projet introuvable dans l’ordre professionnel : ${slug}`);
  return project;
});
