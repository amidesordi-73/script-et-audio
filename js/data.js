const SCRIPTS = [
  {
    "id": 1,
    "title": "Breakdown on the hard shoulder",
    "fr": [
      "Bonjour, ma voiture est en panne sur l’autoroute.",
      "Je suis arrêté(e) sur la bande d’arrêt d’urgence.",
      "Il n’y a pas de blessé, mais le moteur ne démarre plus.",
      "Nous restons dans le véhicule, ceinture attachée.",
      "Pouvez-vous envoyer une dépanneuse ?"
    ],
    "en": [
      "Hello, my car has broken down on the highway.",
      "I’m stopped on the hard shoulder.",
      "No one is injured, but the engine won’t start.",
      "We’re staying in the vehicle with our seatbelts on.",
      "Can you send a tow truck?"
    ]
  },
  {
    "id": 2,
    "title": "Minor accident, vehicles blocking a lane",
    "fr": [
      "Il y a eu un accident, deux voitures se sont percutées.",
      "Une voie est bloquée, la circulation ralentit.",
      "Personne n’est gravement blessé, mais une personne saigne du nez.",
      "Les feux de détresse sont allumés.",
      "Pouvez-vous sécuriser la zone ?"
    ],
    "en": [
      "There’s been an accident, two cars have collided.",
      "One lane is blocked and traffic is slowing down.",
      "No one is seriously injured, but one person has a nosebleed.",
      "The hazard lights are on.",
      "Can you secure the area?"
    ]
  },
  {
    "id": 3,
    "title": "Serious accident with an unconscious person",
    "fr": [
      "Il y a un accident grave sur l’autoroute.",
      "Une personne est inconsciente.",
      "Nous ne la déplaçons pas.",
      "Nous avons mis le triangle et enfilé les gilets.",
      "Merci d’envoyer les secours rapidement."
    ],
    "en": [
      "There’s a serious accident on the highway.",
      "One person is unconscious.",
      "We are not moving them.",
      "We have put the warning triangle and safety vests on.",
      "Please send emergency services quickly."
    ]
  },
  {
    "id": 4,
    "title": "Vehicle on fire in a tunnel",
    "fr": [
      "Un véhicule est en feu dans le tunnel.",
      "Nous avons quitté le véhicule.",
      "Il y a beaucoup de fumée.",
      "Nous suivons les panneaux d’évacuation.",
      "Alertez les pompiers, s’il vous plaît."
    ],
    "en": [
      "A vehicle is on fire in the tunnel.",
      "We have left the vehicle.",
      "There is a lot of smoke.",
      "We are following the evacuation signs.",
      "Please alert the firefighters."
    ]
  },
  {
    "id": 5,
    "title": "Smoke smell, no flames visible",
    "fr": [
      "Je sens de la fumée dans le tunnel.",
      "Je ne vois pas de flammes, mais la fumée est épaisse.",
      "Les automobilistes commencent à s’arrêter.",
      "Que devons-nous faire ?",
      "Pouvez-vous activer la ventilation ?"
    ],
    "en": [
      "I can smell smoke in the tunnel.",
      "I can’t see flames, but the smoke is thick.",
      "Drivers are starting to stop.",
      "What should we do?",
      "Can you activate the ventilation?"
    ]
  },
  {
    "id": 6,
    "title": "Pedestrian on the highway",
    "fr": [
      "Il y a un piéton sur l’autoroute.",
      "Il marche très près des voies de circulation.",
      "C’est dangereux, les voitures freinent brusquement.",
      "Il se dirige vers la sortie.",
      "Envoyez une patrouille, s’il vous plaît."
    ],
    "en": [
      "There is a pedestrian on the highway.",
      "They are walking very close to the traffic lanes.",
      "It’s dangerous; cars are braking suddenly.",
      "They are heading towards the exit.",
      "Please send a patrol."
    ]
  },
  {
    "id": 7,
    "title": "Wrong-way driver",
    "fr": [
      "Une voiture roule à contresens.",
      "Je suis dans le tunnel, direction Italie.",
      "Le véhicule arrive en face, voie de gauche.",
      "Les usagers klaxonnent et se décalent.",
      "Prévenez immédiatement les équipes."
    ],
    "en": [
      "A car is driving the wrong way.",
      "I’m in the tunnel, heading towards Italy.",
      "The vehicle is coming towards us in the left lane.",
      "Drivers are honking and moving aside.",
      "Please alert the teams immediately."
    ]
  },
  {
    "id": 8,
    "title": "Object on the road (tire / debris)",
    "fr": [
      "Il y a un objet sur la chaussée.",
      "On dirait un pneu ou un gros débris.",
      "Les véhicules l’évitent au dernier moment.",
      "C’est au milieu de la voie de droite.",
      "Pouvez-vous faire intervenir une équipe ?"
    ],
    "en": [
      "There is an object on the road.",
      "It looks like a tire or a large piece of debris.",
      "Vehicles are avoiding it at the last second.",
      "It’s in the middle of the right lane.",
      "Can you send a team?"
    ]
  },
  {
    "id": 9,
    "title": "Oil spill / slippery road",
    "fr": [
      "La chaussée est glissante, il y a une fuite d’huile.",
      "Une moto a failli tomber.",
      "C’est juste avant l’entrée du tunnel.",
      "Il faut nettoyer rapidement.",
      "Pouvez-vous baliser la zone ?"
    ],
    "en": [
      "The road is slippery; there is an oil spill.",
      "A motorbike almost fell.",
      "It’s just before the tunnel entrance.",
      "It needs to be cleaned quickly.",
      "Can you put safety cones in place?"
    ]
  },
  {
    "id": 10,
    "title": "Flat tire in a dangerous spot",
    "fr": [
      "J’ai une crevaison, je suis arrêté(e) près de la voie de droite.",
      "Je ne peux pas me mettre complètement sur la bande d’arrêt d’urgence.",
      "Je suis inquiet/inquiète, les voitures passent très vite.",
      "Nous portons le gilet jaune.",
      "Pouvez-vous nous aider à nous mettre en sécurité ?"
    ],
    "en": [
      "I have a flat tire; I’m stopped near the right lane.",
      "I can’t fully get onto the hard shoulder.",
      "I’m worried; cars are passing very fast.",
      "We are wearing safety vests.",
      "Can you help us get to safety?"
    ]
  },
  {
    "id": 11,
    "title": "Medical emergency in the car",
    "fr": [
      "Mon passager a des douleurs à la poitrine.",
      "Nous sommes arrêtés sur la bande d’arrêt d’urgence.",
      "Il a du mal à respirer.",
      "Il est conscient, mais très pâle.",
      "Envoyez une ambulance, s’il vous plaît."
    ],
    "en": [
      "My passenger has chest pain.",
      "We are stopped on the hard shoulder.",
      "They are struggling to breathe.",
      "They are conscious, but very pale.",
      "Please send an ambulance."
    ]
  },
  {
    "id": 12,
    "title": "Panic / anxiety attack in the tunnel",
    "fr": [
      "Une personne fait une crise d’angoisse dans le tunnel.",
      "Elle tremble et hyperventile.",
      "Nous sommes arrêtés sur une niche, moteur coupé.",
      "Nous avons besoin d’instructions.",
      "Pouvez-vous envoyer une assistance ?"
    ],
    "en": [
      "Someone is having a panic attack in the tunnel.",
      "They are shaking and hyperventilating.",
      "We are stopped in a lay-by, engine off.",
      "We need instructions.",
      "Can you send assistance?"
    ]
  },
  {
    "id": 13,
    "title": "Lost driver stopped in a tunnel bay",
    "fr": [
      "Je suis perdu(e) et je suis arrêté(e) dans une niche du tunnel.",
      "Je ne sais pas quelle sortie prendre.",
      "Je suis seul(e) et je suis stressé(e).",
      "Je peux vous donner le numéro de la borne.",
      "Pouvez-vous me guider ?"
    ],
    "en": [
      "I’m lost and I’m stopped in a tunnel bay.",
      "I don’t know which exit to take.",
      "I’m alone and I’m stressed.",
      "I can give you the emergency phone number.",
      "Can you guide me?"
    ]
  },
  {
    "id": 14,
    "title": "Truck stopped, possible hazardous load",
    "fr": [
      "Un camion est arrêté, il y a une odeur étrange.",
      "Le conducteur pense à une fuite.",
      "Nous sommes à l’intérieur du tunnel, voie de droite.",
      "Les usagers commencent à reculer.",
      "Faut-il évacuer ?"
    ],
    "en": [
      "A truck has stopped; there is a strange smell.",
      "The driver thinks there may be a leak.",
      "We are inside the tunnel, right lane.",
      "Drivers are starting to reverse.",
      "Should we evacuate?"
    ]
  },
  {
    "id": 15,
    "title": "Emergency phone call to tunnel control center",
    "fr": [
      "Bonjour, je vous appelle depuis le téléphone d’urgence.",
      "Mon véhicule est immobilisé et je bloque la circulation.",
      "Je suis au point kilométrique indiqué sur la borne.",
      "Je ne peux pas redémarrer.",
      "Merci de m’envoyer une assistance."
    ],
    "en": [
      "Hello, I’m calling from the emergency phone.",
      "My vehicle is immobilized and I’m blocking traffic.",
      "I’m at the kilometer point shown on the phone.",
      "I can’t restart the engine.",
      "Please send assistance."
    ]
  }
];
