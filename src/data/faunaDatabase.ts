import { FaunaSpeciesRecord } from '../types';

export const FAUNA_DATABASE: FaunaSpeciesRecord[] = [
  // -------------------------------------------------------------
  // 1. ARACHNIDS (Arañas y Alacranes)
  // -------------------------------------------------------------
  {
    id: 'fauna_loxosceles',
    category: 'Arachnid',
    scientificName: 'Loxosceles reclusa / Loxosceles laeta',
    commonName: {
      es: 'Araña de Rincón / Reclusa Parda',
      en: 'Brown Recluse / Violin Spider',
      pt: 'Aranha-marrom',
      fr: 'Araignée violoniste / Recluse brune'
    },
    riskLevel: 'CRITICAL',
    visualKeyPoints: {
      es: ['Marca de violín en el cefalotórax', 'Lesión en "placa lívida" o diana tricolor (centro violáceo, anillo blanco isquémico, halo rojo eritematoso)', 'Ampolla hemorrágica tardía'],
      en: ['Violin pattern on cephalothorax', 'Bullseye "livid plaque" lesion (purple ischemic center, white ring, red halo)', 'Delayed hemorrhagic blister'],
      pt: ['Desenho de violino no dorso', 'Placa marmórea (centro arroxeado, anel pálido, halo vermelho)', 'Possível bolha hemorrágica'],
      fr: ['Motif de violon sur le céphalothorax', 'Plaque livide en cocarde (centre violacé, anneau blanc, halo rouge)', 'Bulle hémorragique tardive']
    },
    characteristicSymptoms: {
      es: ['Dolor que aumenta intensamente tras 2 a 8 horas', 'Necrosis cutánea progresiva', 'En casos graves (Loxoscelismo sistémico): orina oscura (hematuria), fiebre, fallo renal'],
      en: ['Pain that intensifies 2 to 8 hours after bite', 'Progressive skin necrosis/ulceration', 'In systemic cases: dark urine, high fever, jaundice, renal stress'],
      pt: ['Dor em queimação que piora após 2 a 8 horas', 'Necrose cutânea progressiva', 'Forma sistêmica: urina escura, febre, icterícia'],
      fr: ['Douleur cuisante s\'intensifiant après 2 à 8 heures', 'Nécrose cutanée progressive', 'Forme systémique : urines foncées, fièvre, ictère']
    },
    firstAidDos: {
      es: ['Lavar suavemente con agua y jabón neutro.', 'Aplicar frío local (hielo envuelto en un paño) para frenar la actividad de la enzima esfingomielinasa D.', 'Mantener el miembro afectado elevado e inmóvil.', 'Acudir a urgencias hospitalarias para valoración de suero anti-loxoscélico.'],
      en: ['Wash gently with mild soap and water.', 'Apply local cold pack with a cloth barrier to slow sphingomyelinase D enzyme action.', 'Elevate and immobilize the affected limb.', 'Seek emergency medical evaluation for potential antivenom therapy.'],
      pt: ['Lavar suavemente com água e sabão.', 'Aplicar compressa fria (gelo em pano) para diminuir ação enzimática.', 'Manter o membro elevado e em repouso.', 'Procurar pronto-socorro para avaliação de soro antiloxoscélico.'],
      fr: ['Laver doucement à l\'eau et au savon neutre.', 'Appliquer du froid (poche de glace enveloppée) pour freiner l\'activité enzymatique.', 'Surélever et immobiliser le membre atteint.', 'Consulter d\'urgence pour évaluer l\'antivenin.']
    },
    firstAidDonts: {
      es: ['NUNCA aplicar calor local ni emplastos (el calor acelera la necrosis).', 'NO cortar, succionar ni perforar las ampollas.', 'NO realizar torniquetes.'],
      en: ['NEVER apply heat or warm compresses (heat drastically accelerates necrosis).', 'DO NOT cut, lance, or suck the wound.', 'DO NOT use a tourniquet.'],
      pt: ['NUNCA aplicar calor (o calor acelera a necrose tecidual).', 'NÃO cortar, furar ou sugar o local.', 'NÃO fazer torniquete.'],
      fr: ['NE JAMAIS appliquer de chaleur (accélère la nécrose).', 'NE PAS inciser, percer ou aspirer le venin.', 'NE PAS poser de garrot.']
    },
    antivenomWindow: {
      es: 'Primeras 12 a 36 horas para máxima eficacia',
      en: 'First 12 to 36 hours for maximum clinical efficacy',
      pt: 'Primeiras 12 a 36 horas para maior eficácia',
      fr: 'Premières 12 à 36 heures pour une efficacité optimale'
    },
    regionalOccurrence: {
      es: 'América del Norte, Centro y Sur (hogares, clósets, leña, detritos)',
      en: 'North, Central and South America, Mediterranean (closets, woodpiles, dark corners)',
      pt: 'América do Sul e do Norte (locais escuros, roupas guardadas, atrás de móveis)',
      fr: 'Amériques, bassin méditerranéen (recoins sombres, placards, tas de bois)'
    },
    dangerTag: {
      es: 'Veneno Dermonecrótico & Hemolítico',
      en: 'Dermonecrotic & Hemolytic Toxin',
      pt: 'Veneno Dermonecrótico e Hemolítico',
      fr: 'Toxine Dermonécrotique et Hémolytique'
    },
    emergencyCallRecommended: true
  },
  {
    id: 'fauna_latrodectus',
    category: 'Arachnid',
    scientificName: 'Latrodectus mactans / Latrodectus curacaviensis',
    commonName: {
      es: 'Viuda Negra / Capulina',
      en: 'Black Widow Spider',
      pt: 'Viúva-negra / Aranha-ampulheta',
      fr: 'Veuve noire'
    },
    riskLevel: 'CRITICAL',
    visualKeyPoints: {
      es: ['Abdomen globular negro brillante con marca de reloj de arena rojo/naranja en el vientre', 'Dos puntos milimétricos de inoculación', 'Eritema central mínimo con sudoración profusa localizada'],
      en: ['Shiny black rounded abdomen with distinct red/orange hourglass underside mark', 'Two tiny fang puncture marks', 'Mild local swelling with intense localized sweating/goosebumps'],
      pt: ['Abdome negro globoso com ampulheta vermelha no ventre', 'Dois pontos puntiformes de inoculação', 'Suor intenso localizado'],
      fr: ['Abdomen noir brillant avec sablier rouge/orangé sur le ventre', 'Deux points minuscules de piqûre', 'Sueurs profuses localisées']
    },
    characteristicSymptoms: {
      es: ['Dolor muscular punzante que asciende rápidamente (espasmos en abdomen ("abdomen en tabla"), tórax y espalda)', 'Sudoración fría profusa, taquicardia, hipertensión', 'Ansiedad intensa y espasmos'],
      en: ['Ascending severe muscle cramps ("rigid board-like abdomen", back and chest spasms)', 'Profuse sweating, tachycardia, severe hypertension, nausea', 'Intense restlessness and agitation (Latrodectism)'],
      pt: ['Dor muscular intensa com rigidez abdominal em tábua', 'Sudorese profusa, taquicardia, tremores', 'Espasmos generalizados'],
      fr: ['Crampes musculaires intenses avec contracture abdominale', 'Sueurs profuses, hypertension, tachycardie', 'Agitation et spasmes violents']
    },
    firstAidDos: {
      es: ['Mantener la calma y tranquilizar al paciente.', 'Lavar el área con agua y jabón.', 'Aplicar compresas frías locales para atenuar el dolor.', 'Trasladar de inmediato a urgencias para administración de analgésicos intravenosos y antídoto específico.'],
      en: ['Keep patient calm and still (minimize venom circulation).', 'Wash bite with soap and water.', 'Apply cold pack with barrier for pain relief.', 'Transport immediately to ER for IV pain management, calcium/muscle relaxants, or antivenom.'],
      pt: ['Manter a vítima calma e em repouso.', 'Lavar com água e sabão.', 'Aplicar compressa fria.', 'Encaminhar com urgência ao hospital para analgesia e soro específico.'],
      fr: ['Garder le patient calme et immobile.', 'Laver à l\'eau et au savon.', 'Appliquer une compresse froide.', 'Transférer d\'urgence à l\'hôpital pour antalgiques IV et antivenin.']
    },
    firstAidDonts: {
      es: ['NO realizar incisiones.', 'NO aplicar torniquetes ni descargas eléctricas.', 'NO dar aspirina o estimulantes.'],
      en: ['DO NOT make cuts or incisions.', 'DO NOT apply tourniquets.', 'DO NOT give stimulants or aspirin.'],
      pt: ['NÃO cortar ou furar.', 'NÃO aplicar torniquete.', 'NÃO dar estimulantes.'],
      fr: ['NE PAS inciser la peau.', 'NE PAS poser de garrot.', 'NE PAS donner de stimulants.']
    },
    antivenomWindow: {
      es: 'Efectivo en cualquier momento tras la confirmación de síntomas sistémicos severos (preferente < 24h)',
      en: 'Effective whenever severe systemic symptoms occur (ideally < 24h)',
      pt: 'Eficaz na presença de sintomas sistêmicos (idealmente < 24h)',
      fr: 'Efficace dès l\'apparition de symptômes systémiques sévères'
    },
    regionalOccurrence: {
      es: 'Américas, Sur de Europa, Australia (pastizales, cobertizos, macetas)',
      en: 'Americas, Southern Europe, Africa, Asia (sheds, outdoor furniture, dry bushes)',
      pt: 'América do Sul e Norte, regiões quentes (jardins, entulhos)',
      fr: 'Amériques, Sud de la France, Méditerranée (tas de pierres, cabanons)'
    },
    dangerTag: {
      es: 'Neurotoxina Potente (Alfa-Latrotoxina)',
      en: 'Potent Neurotoxin (Alpha-Latrotoxin)',
      pt: 'Neurotoxina Potente (Alfa-Latrotoxina)',
      fr: 'Neurotoxine Puissante (Alpha-Latrotoxine)'
    },
    emergencyCallRecommended: true
  },
  {
    id: 'fauna_phoneutria',
    category: 'Arachnid',
    scientificName: 'Phoneutria nigriventer / Phoneutria fera',
    commonName: {
      es: 'Araña Bananera / Araña Armada Errante',
      en: 'Armed Wandering Spider / Banana Spider',
      pt: 'Aranha-armadeira / Aranha-da-bananeira',
      fr: 'Araignée-banane / Araignée errante brésilienne'
    },
    riskLevel: 'CRITICAL',
    visualKeyPoints: {
      es: ['Gran tamaño (hasta 15 cm con patas), postura defensiva alzando las patas delanteras y mostrando quelíceros rojizos', 'Cuerpo parduzco con línea dorsal de puntos claros', 'Marcas de colmillos prominentes con dolor fulgurante'],
      en: ['Large aggressive spider (up to 15cm leg span), defensive posture raising front two legs showing reddish fangs', 'Brownish hairy body with longitudinal markings', 'Deep puncture marks with instant excruciating local pain'],
      pt: ['Postura de ataque erguendo as pernas dianteiras', 'Quelíceras avermelhadas visíveis', 'Dor imediata intensa e irradiada'],
      fr: ['Grande taille, posture d\'attaque dressée sur pattes arrières', 'Chélicères rougeâtres visibles', 'Douleur foudroyante immédiate']
    },
    characteristicSymptoms: {
      es: ['Dolor quemante violento que se propaga por toda la extremidad', 'Salivación excesiva, sudoración fría, hipertensión y taquicardia', 'Priapismo doloroso y persistente en hombres (emergencia urológica/tóxica)', 'Espasmos y edema pulmonar en casos severos'],
      en: ['Violent excruciating radiating pain', 'Severe autonomic storm: tachycardia, high blood pressure, cold sweat, diaphoresis', 'Painful persistent priapism in males', 'Tremors, visual disturbances, pulmonary edema'],
      pt: ['Dor insuportável no membro afetado', 'Sudorese, taquicardia, agitação motora', 'Priapismo prolongado em homens', 'Risco de choque e edema pulmonar em crianças'],
      fr: ['Douleur atroce irradiante', 'Orage neurovégétatif : tachycardie, sueurs, hypertension', 'Priapisme prolongé et douloureux', 'Détresse respiratoire potentielle']
    },
    firstAidDos: {
      es: ['Inmovilizar al paciente de inmediato para retrasar la difusión del veneno.', 'Aplicar compresas tibias sobre el sitio de la picadura (ayuda a mitigar el dolor neurogénico de Phoneutria).', 'Traslado URGENTE en ambulancia a hospital con suero anti-arácnido (soro anti-foneútrico).'],
      en: ['Immobilize patient in absolute rest.', 'Warm compresses over the bite site can help relieve localized neurogenic pain.', 'Urgent ambulance transport for antivenom (anti-phoneutric serum) and cardiac monitoring.'],
      pt: ['Manter paciente em repouso absoluto.', 'Compressas mornas no local aliviam a dor.', 'Levar urgentemente ao pronto-socorro para soro antiaracnídico.'],
      fr: ['Immobiliser complètement la victime.', 'Compresses tièdes pour soulager la douleur neuropathique.', 'Transfert d\'urgence pour sérum antivenimeux.']
    },
    firstAidDonts: {
      es: ['PROHIBIDO torniquete o ligaduras.', 'NO aplicar hielo (el frío suele empeorar el dolor en picaduras de armadeira).', 'NO hacer cortes.'],
      en: ['DO NOT tourniquet or bandage tightly.', 'DO NOT apply ice (cold often worsens pain for this species).', 'DO NOT cut or suck.'],
      pt: ['NÃO fazer torniquete.', 'NÃO aplicar gelo no local.', 'NÃO cortar a ferida.'],
      fr: ['NE PAS poser de garrot.', 'NE PAS appliquer de glace.', 'NE PAS inciser.']
    },
    antivenomWindow: {
      es: 'Inmediata (< 2-4 horas) en cuadros moderados a graves',
      en: 'Immediate (< 2-4 hours) in moderate to severe cases',
      pt: 'Imediata (< 2-4 horas) em casos graves',
      fr: 'Immédiate (< 2-4 heures) en cas de toxicité systémique'
    },
    regionalOccurrence: {
      es: 'América del Sur (Brasil, Argentina, Colombia, Perú) y Centroamérica (plataneras, bodegas)',
      en: 'South America (Brazil, Argentina, Colombia, Peru) and Central America (plantations, shipped produce)',
      pt: 'Brasil (Mata Atlântica, Cerrado, bananas, entulhos)',
      fr: 'Amérique du Sud et Centrale (bananeraies, palettes de fruits importées)'
    },
    dangerTag: {
      es: 'Neurotoxina Bloqueadora de Canales Iónicos (PhTx3)',
      en: 'Potent Ion Channel Neurotoxin (PhTx3)',
      pt: 'Neurotoxina Potente com Ação Autonômica',
      fr: 'Neurotoxine Cardiorespiratoire et Autonome'
    },
    emergencyCallRecommended: true
  },
  {
    id: 'fauna_atrax',
    category: 'Arachnid',
    scientificName: 'Atrax robustus / Hadronyche formidabilis',
    commonName: {
      es: 'Araña de Embudo de Sídney',
      en: 'Sydney Funnel-Web Spider',
      pt: 'Aranha-teia-de-funil de Sydney',
      fr: 'Araignée à toile en entonnoir de Sydney'
    },
    riskLevel: 'CRITICAL',
    visualKeyPoints: {
      es: ['Araña robusta negro azabache brillante, quelíceros enormes verticales capaces de perforar uñas o calzado ligero', 'Gotas de veneno visibles en la punta de los colmillos al atacar'],
      en: ['Glossy jet-black stout spider, massive downwards-pointing fangs that can pierce toenails and leather shoes', 'Venom droplets frequently visible on fang tips in defensive stance'],
      pt: ['Corpo preto brilhante robusto com presas grandes voltadas para baixo', 'Teias tubulares em formato de funil no solo'],
      fr: ['Corps noir brillant trapu, énormes crochets verticaux orientés vers le bas', 'Toiles en entonnoir près du sol']
    },
    characteristicSymptoms: {
      es: ['Hormigueo peribucal, espasmos faciales involuntarios, salivación y lagrimeo excesivos', 'Hipertensión severa, taquicardia seguida de bradicardia, edema pulmonar fulminante'],
      en: ['Numbness around mouth, facial muscle twitching (fasciculations), massive salivation and tearing', 'Severe blood pressure spike, cardiac arrhythmias, rapid fulminant pulmonary edema (Delta-Atracotoxin)'],
      pt: ['Formigamento labial, espasmos musculares involuntários, salivação copiosa', 'Hipertensão grave e edema pulmonar rápido'],
      fr: ['Engourdissement péri-buccal, fasciculations musculaires, hypersalivation', 'Hypertension artérielle majeure et œdème aigu du poumon']
    },
    firstAidDos: {
      es: ['Aplicar técnica de Presión-Inmovilización (PIB): vendar firmemente la extremidad con vendaje elástico (tensión igual a la de un esguince) e inmovilizar con férula.', 'Mantener al paciente inmóvil.', 'Activar alerta roja hospitalaria para antiveneno específico.'],
      en: ['Apply Pressure Immobilization Bandage (PIB) firmly around the entire limb (firm like a sprained ankle wrap) and splint.', 'Keep patient completely still.', 'Emergency transfer for Funnel-Web antivenom.'],
      pt: ['Aplicar bandagem elástica compressiva ao longo do membro e imobilizar.', 'Manter a vítima estritamente quieta.', 'Chamar resgate com urgência máxima.'],
      fr: ['Poser un bandage compressif élastique sur tout le membre (technique PIB) et immobiliser avec une attelle.', 'Immobilité absolue de la victime.', 'Transfert d\'urgence pour antivenin.']
    },
    firstAidDonts: {
      es: ['NO retirar el vendaje de presión hasta estar en el hospital con el antídoto listo.', 'NO cortar ni succionar.'],
      en: ['DO NOT remove the pressure bandage until patient is in ER with antivenom prepared.', 'DO NOT cut or suction.'],
      pt: ['NÃO remover a bandagem antes de chegar ao hospital.', 'NÃO cortar.'],
      fr: ['NE PAS retirer le bandage compressif avant d\'être en réanimation avec l\'antivenin disponible.']
    },
    antivenomWindow: {
      es: 'Crítica (< 1 hora para evitar colapso respiratorio)',
      en: 'Critical (< 1 hour to prevent respiratory failure)',
      pt: 'Crítica (< 1 hora)',
      fr: 'Urgence absolue (< 1 heure)'
    },
    regionalOccurrence: {
      es: 'Australia (costa este, área de Sídney, jardines, piscinas)',
      en: 'Eastern Australia (Sydney basin, gardens, compost, swimming pools)',
      pt: 'Austrália (região de Sydney e costa leste)',
      fr: 'Australie (région de Sydney, sous les pierres, piscines)'
    },
    dangerTag: {
      es: 'Delta-Atracotoxina (Neurotoxina Letal Humana)',
      en: 'Delta-Atracotoxin (Potent Human Neurotoxin)',
      pt: 'Delta-Atracotoxina Letal',
      fr: 'Delta-Atracotoxine Létale'
    },
    emergencyCallRecommended: true
  },
  {
    id: 'fauna_centruroides',
    category: 'Arachnid',
    scientificName: 'Centruroides spp. / Tityus serrulatus',
    commonName: {
      es: 'Alacrán / Escorpión de Peligro',
      en: 'Bark Scorpion / Yellow Scorpion',
      pt: 'Escorpião-amarelo / Escorpião-marrom',
      fr: 'Scorpion venimeux'
    },
    riskLevel: 'CRITICAL',
    visualKeyPoints: {
      es: ['Cuerpo estilizado amarillo paja u ocre, tenazas finas y delgadas, aguijón con pequeño aguijón accesorio o espina', 'Puntura única dolorosa sin inflamación masiva visible'],
      en: ['Slender light brown/yellow body, very thin pincers, venomous stinger on curved tail', 'Single sharp sting site, minimal local erythema despite extreme pain'],
      pt: ['Corpo amarelo/marrom claro com cauda longa e pinças finas', 'Ponto único de ferroada com dor intensa'],
      fr: ['Corps fin jaune pâle/ocre, pinces très fines, dard acéré', 'Point de piqûre unique très douloureux']
    },
    characteristicSymptoms: {
      es: ['Dolor quemante intenso instantáneo ("sensación de descarga eléctrica")', 'Sensación de cuerpo extraño o pelos en la garganta, salivación excesiva (sialorrea)', 'Nistagmo (movimientos oculares involuntarios), dificultad respiratoria en niños'],
      en: ['Immediate severe burning pain radiating along nerve pathways', 'Foreign body / hair sensation in throat, excessive drooling (sialorrhea)', 'Involuntary eye jerking (nystagmus), restlessness, respiratory distress (high risk in children)'],
      pt: ['Dor queimação intensa instantânea', 'Sensação de engasgo, salivação excessiva', 'Vômitos frequentes, sudorese, arritmias'],
      fr: ['Douleur brûlante immédiate intense', 'Sensation de corps étranger dans la gorge, hypersalivation', 'Mouvements oculaires saccadés, détresse respiratoire (critique chez l\'enfant)']
    },
    firstAidDos: {
      es: ['Lavar con agua y jabón.', 'Aplicar frío local breve para mitigar el dolor.', 'Mantener al paciente en posición semisentada si presenta exceso de saliva para evitar broncoaspiración.', 'Acudir URGENTEMENTE a un centro de salud para suero antialacránico (Faboterapia).'],
      en: ['Wash sting site with water and soap.', 'Apply cold compress for short intervals to reduce pain.', 'Keep patient semi-upright if salivating to prevent aspiration.', 'RUSH to the nearest medical facility for specific scorpion antivenom (Fabotherapy).'],
      pt: ['Lavar com água e sabão.', 'Aplicar compressa morna ou fria para dor.', 'Manter a cabeça elevada se houver salivação.', 'Levar IMEDIATAMENTE ao hospital de referência para soro antiescorpiônico.'],
      fr: ['Nettoyer à l\'eau et au savon.', 'Appliquer du froid modéré.', 'Maintenir assis si hypersalivation pour éviter l\'étouffement.', 'Transférer EN URGENCE pour sérum antivenimeux.']
    },
    firstAidDonts: {
      es: ['NO administrar remedios caseros (leche, ajo, alcohol).', 'NO hacer incisiones ni torniquetes.', 'NO sedar al paciente sin supervisión médica.'],
      en: ['DO NOT give home remedies (milk, garlic, alcohol).', 'DO NOT cut, suction, or tourniquet.', 'DO NOT administer sedatives without clinical supervision.'],
      pt: ['NÃO dar remédios caseiros.', 'NÃO fazer torniquete ou cortes.', 'NÃO dar sedativos sem indicação médica.'],
      fr: ['NE PAS administrer de remèdes maison.', 'NE PAS poser de garrot.', 'NE PAS donner de sédatifs.']
    },
    antivenomWindow: {
      es: 'Inmediata (< 2 horas para evitar complicaciones neurológicas en niños y ancianos)',
      en: 'Immediate (< 2 hours, vital for children and high-risk patients)',
      pt: 'Imediata (< 2 horas, prioritário em crianças)',
      fr: 'Immédiate (< 2 heures, vital pour les enfants)'
    },
    regionalOccurrence: {
      es: 'México, Suroeste de EE.UU., Centro y Sudamérica (zapatos, ropa de cama, escombros)',
      en: 'Mexico, US Southwest, South America, North Africa (shoes, bedding, firewood, rocks)',
      pt: 'Brasil e América do Sul (rede de esgoto, entulhos, sapatos)',
      fr: 'Mexique, Sud des USA, Amérique du Sud, Afrique du Nord (recoins, chaussures)'
    },
    dangerTag: {
      es: 'Neurotoxina Bloqueadora de Canales Iónicos',
      en: 'Ion Channel Blocking Neurotoxin',
      pt: 'Neurotoxina Potente',
      fr: 'Neurotoxine à Action Rapide'
    },
    emergencyCallRecommended: true
  },
  {
    id: 'fauna_androctonus',
    category: 'Arachnid',
    scientificName: 'Leiurus quinquestriatus / Androctonus crassicauda',
    commonName: {
      es: 'Escorpión Amarillo de la Muerte / Escorpión de Cola Gorda',
      en: 'Deathstalker / Fat-tailed Scorpion',
      pt: 'Escorpião-da-morte / Escorpião-de-cauda-grossa',
      fr: 'Rôdeur de la mort / Scorpion à queue grasse'
    },
    riskLevel: 'CRITICAL',
    visualKeyPoints: {
      es: ['Color amarillo pálido a verdoso (Leiurus) o negro robusto con segmentos caudales muy gruesos (Androctonus)', 'Movimientos rápidos y cola curvada agresiva'],
      en: ['Pale yellow to greenish-yellow color, delicate pincers, or robust dark tail segments', 'Extremely rapid defensive strike with powerful venom yield'],
      pt: ['Amarelo-palha com pinças delgadas ou cauda muito espessa e escura', 'Picada altamente neurotóxica'],
      fr: ['Jaune paille avec pinces fines ou corps sombre à queue hypertrophiée', 'Attaque fulgurante']
    },
    characteristicSymptoms: {
      es: ['Dolor abrasador instantáneo, pancreatitis aguda tóxica, arritmias ventriculares graves, convulsiones y edema pulmonar'],
      en: ['Excruciating pain, toxic acute pancreatitis, lethal ventricular arrhythmias, seizures, pulmonary edema'],
      pt: ['Dor extrema, pancreatite tóxica, arritmias e convulsões'],
      fr: ['Douleur explosive, pancréatite aiguë toxique, collapsus cardiovasculaire']
    },
    firstAidDos: {
      es: ['Inmovilizar al paciente y mantener vías respiratorias permeables.', 'Monitoreo constante de pulso y respiración.', 'Traslado de emergencia absoluto con soporte vital avanzado.'],
      en: ['Keep patient calm and airway clear.', 'Continuous vital sign monitoring.', 'Immediate advanced life support transport for specific antivenom.'],
      pt: ['Manter vias aéreas livres e transportar com urgência máxima.'],
      fr: ['Maintenir les voies aériennes dégagées et évacuation médicale immédiate.']
    },
    firstAidDonts: {
      es: ['NO torniquetes, NO succionar, NO aplicar hielo prolongado.'],
      en: ['DO NOT tourniquet, cut or apply long ice packs.'],
      pt: ['NÃO fazer torniquete ou cortes.'],
      fr: ['NE PAS poser de garrot ni inciser.']
    },
    antivenomWindow: {
      es: 'Inmediata (< 1 hora)',
      en: 'Immediate (< 1 hour)',
      pt: 'Imediata (< 1 hora)',
      fr: 'Immédiate (< 1 heure)'
    },
    regionalOccurrence: {
      es: 'Medio Oriente, Norte de África, Desierto del Sahara',
      en: 'Middle East, North Africa, Sahara Desert',
      pt: 'Oriente Médio e Norte da África',
      fr: 'Moyen-Orient et Afrique du Nord'
    },
    dangerTag: {
      es: 'Clorotoxina y Cardiotoxina Letal',
      en: 'Chlorotoxin & Cardiotoxin',
      pt: 'Cardioneurotoxina Crítica',
      fr: 'Cardioneurotoxine Foudroyante'
    },
    emergencyCallRecommended: true
  },

  // -------------------------------------------------------------
  // 2. REPTILES (Serpientes y Lagartos Venenosos)
  // -------------------------------------------------------------
  {
    id: 'fauna_bothrops',
    category: 'Reptile',
    scientificName: 'Bothrops spp. / Crotalus spp. (Viperidae)',
    commonName: {
      es: 'Víbora de Cascabel / Terciopelo / Nauyaca / Jararaca',
      en: 'Pit Viper / Rattlesnake / Fer-de-lance / Copperhead',
      pt: 'Jararaca / Cascavel / Urutu / Surucucu',
      fr: 'Vipère / Crotale / Fer-de-lance'
    },
    riskLevel: 'CRITICAL',
    visualKeyPoints: {
      es: ['Cabeza triangular, foseta termorreceptora loreal entre ojo y fosa nasal, pupilas verticales', 'Dos orificios punzantes de colmillos claros separados por 1 a 2 cm', 'Hinchazón y equimosis rápida que se extiende en minutos'],
      en: ['Triangular head, heat-sensing loreal pit between eye and nostril, vertical cat-like pupils', 'Two distinct fang puncture wounds ~1 to 2 cm apart', 'Rapidly spreading severe swelling, bruising, and hemorrhagic blisters'],
      pt: ['Cabeça triangular com fosseta loreal, cauda afilada ou com guizo', 'Duas marcas nítidas de presas', 'Inchaço e manchas roxas que se espalham rapidamente'],
      fr: ['Tête triangulaire, fossettes thermosensibles, pupilles verticales', 'Deux points d\'impact de crochets bien nets espacés de 1 à 2 cm', 'Œdème et ecchymoses extensifs rapides']
    },
    characteristicSymptoms: {
      es: ['Dolor severo instantáneo con edema en rápida progresión', 'Hemorragias locales y sistémicas (sangrado en encías, orina, orificios)', 'Flictenas y necrosis tisular'],
      en: ['Severe immediate throbbing pain with fast-spreading edema', 'Bleeding disorders (gum oozing, spontaneous bleeding, dark urine)', 'Tissue necrosis and hypovolemic shock'],
      pt: ['Dor e inchaço de evolução rápida', 'Sangramentos espontâneos (gengivas, urina)', 'Bolhas e risco de necrose'],
      fr: ['Douleur aiguë foudroyante avec gonflement rapide', 'Troubles de la coagulation (saignements gingivaux, hématurie)', 'Nécrose tissulaire']
    },
    firstAidDos: {
      es: ['Retirar anillos, relojes y prendas ajustadas antes de que progrese el edema.', 'Inmovilizar la extremidad a la altura del corazón (férula suave sin apretar).', 'Marcar con bolígrafo el borde de la hinchazón con la hora para monitoreo médico.', 'Traslado hospitalario URGENTE sin demora.'],
      en: ['Immediately remove rings, bracelets, shoes and constrictive clothing before swelling.', 'Immobilize the limb at heart level with a loose splint.', 'Mark the leading edge of swelling with a pen and timestamp it every 15 min.', 'RUSH to the nearest hospital equipped with antivenom.'],
      pt: ['Retirar anéis, relógios e calçados antes do inchaço.', 'Manter o paciente deitado e o membro imobilizado.', 'Marcar a progressão do inchaço com caneta e horário.', 'Transportar IMEDIATAMENTE a hospital com soro antiofídico.'],
      fr: ['Retirer immédiatement bagues, montres et vêtements serrés.', 'Immobiliser le membre au niveau du cœur.', 'Tracer la progression de l\'œdème au stylo avec l\'heure.', 'Transport hospitalier D\'URGENCE ABSOLUE.']
    },
    firstAidDonts: {
      es: ['PROHIBIDO hacer torniquetes (provoca gangrena y pérdida de la extremidad).', 'PROHIBIDO chupar el veneno, cortar la herida o aplicar hielo directo.', 'NO intentar capturar la serpiente viva (tome foto segura si es posible).'],
      en: ['NEVER apply a tourniquet (causes massive concentrated necrosis and limb loss).', 'DO NOT cut, suction, electroshock, or pack in ice.', 'DO NOT chase or handle the live snake (take a safe photo from distance if possible).'],
      pt: ['NUNCA fazer torniquete ou garrote.', 'NÃO cortar, queimar ou sugar o veneno.', 'NÃO aplicar gelo ou folhas.'],
      fr: ['NE JAMAIS poser de garrot (risque de gangrène et amputation).', 'NE PAS inciser, sucer le venin ou appliquer de la glace.', 'NE PAS manipuler le serpent.']
    },
    antivenomWindow: {
      es: 'Crítica en las primeras 4 a 6 horas (Soro Antibotrópico / Anticrotálico)',
      en: 'Golden window: first 4 to 6 hours for optimal organ preservation',
      pt: 'Primeiras 4 a 6 horas para salvar o membro e a vida',
      fr: 'Urgence absolue dans les 4 à 6 premières heures'
    },
    regionalOccurrence: {
      es: 'Toda América, zonas rurales, matorrales, plantaciones, bosques y desiertos',
      en: 'North, Central and South America (forests, trails, agriculture, deserts)',
      pt: 'Todo o Brasil e América Latina (matas, lavouras, áreas rurais)',
      fr: 'Amériques, zones boisées et broussailles'
    },
    dangerTag: {
      es: 'Veneno Proteolítico, Coagulante & Citotóxico',
      en: 'Proteolytic, Coagulant & Cytotoxic Venom',
      pt: 'Veneno Proteolítico e Hemorrágico',
      fr: 'Venin Protéolytique et Hémorragique'
    },
    emergencyCallRecommended: true
  },
  {
    id: 'fauna_micrurus',
    category: 'Reptile',
    scientificName: 'Micrurus fulvius / Micrurus corallinus (Elapidae)',
    commonName: {
      es: 'Serpiente Coralillo Verdadera',
      en: 'Coral Snake',
      pt: 'Cobra-coral verdadeira',
      fr: 'Serpent corail'
    },
    riskLevel: 'CRITICAL',
    visualKeyPoints: {
      es: ['Patrón de anillos de colores: regla R-A-N-A (Rojo-Amarillo-Negro-Amarillo en contacto)', 'Cabeza roma redondeada sin cuello marcado, ojos pequeños con pupilas redondas', 'Mordedura con masticación breve (colmillos fijos pequeños)'],
      en: ['Classic "Red on Yellow, Kill a Fellow" color banding pattern', 'Rounded blunt snout with dark black nose, small eyes with round pupils', 'Chewing bite mechanism (short proteroglyphous fangs)'],
      pt: ['Anéis vermelhos, amarelos/brancos e pretos completos ao redor do corpo', 'Cabeça arredondada sem fosseta loreal'],
      fr: ['Anneaux rouge-jaune-noir caractéristiques faisant le tour complet du ventre', 'Museau arrondi, pupilles rondes']
    },
    characteristicSymptoms: {
      es: ['Dolor local mínimo o ausente inicialmente', 'Caída de párpados (ptosis palpebral), visión doble (diplopía), parálisis de músculos respiratorios en 1 a 6 horas'],
      en: ['Minimal local pain or swelling at first (deceptive calm)', 'Bilateral eyelid droop (ptosis), double vision, difficulty swallowing, progressive respiratory muscle paralysis'],
      pt: ['Pouca dor local inicial, mas paralisia progressiva', 'Queda de pálpebras, visão dupla, parada respiratória'],
      fr: ['Peu ou pas de douleur locale au début', 'Ptosis palpébral, diplopie, paralysie respiratoire rapide']
    },
    firstAidDos: {
      es: ['Mantener al paciente en reposo absoluto horizontal.', 'Monitorear estrechamente la respiración.', 'Aplicar vendaje compresivo elástico si se entrena en técnica PIB (sin cortar circulación arterial).', 'Traslado URGENTE para soporte ventilatorio y suero anticoral.'],
      en: ['Keep patient strictly immobilized and lying flat.', 'Continuous respiratory vigilance.', 'Apply pressure immobilization bandage (PIB).', 'Rush to hospital equipped for mechanical ventilation and Coral Antivenom.'],
      pt: ['Manter paciente imóvel e vigiar respiração.', 'Transportar com máxima urgência para soro anticoral e suporte de oxigênio.'],
      fr: ['Repos strict allongé.', 'Surveillance respiratoire permanente.', 'Transport d\'urgence pour ventilation assistée et antivenin corail.']
    },
    firstAidDonts: {
      es: ['NO confiarse por la falta de dolor inicial.', 'NO torniquetes arteriales apretados.', 'NO succionar.'],
      en: ['DO NOT be deceived by absence of early local symptoms.', 'DO NOT apply tight arterial tourniquets.', 'DO NOT cut or suction.'],
      pt: ['NÃO subestimar a picada pela ausência de inchaço.'],
      fr: ['NE PAS négliger l\'absence de douleur au début.']
    },
    antivenomWindow: {
      es: 'Inmediata (< 2 horas, antes del colapso respiratorio)',
      en: 'Immediate (< 2 hours, before neuromuscular blockade takes effect)',
      pt: 'Imediata (< 2 horas)',
      fr: 'Immédiate (< 2 heures)'
    },
    regionalOccurrence: {
      es: 'América del Norte, Centro y Sudamérica (hojarasca, jardines, troncos)',
      en: 'North, Central and South America (sandy soil, forest leaf litter, garden debris)',
      pt: 'América do Sul (florestas tropicais, solo úmido)',
      fr: 'Amériques (sous les feuilles, jardins)'
    },
    dangerTag: {
      es: 'Neurotoxina Postsináptica Paralizante Bloqueadora de Acetilcolina',
      en: 'Paralytic Postsynaptic Neurotoxin',
      pt: 'Neurotoxina Bloqueadora Neuromuscular',
      fr: 'Neurotoxine Paralysante Neuromusculaire'
    },
    emergencyCallRecommended: true
  },
  {
    id: 'fauna_dendroaspis',
    category: 'Reptile',
    scientificName: 'Dendroaspis polylepis',
    commonName: {
      es: 'Mamba Negra',
      en: 'Black Mamba',
      pt: 'Mamba-negra',
      fr: 'Mamba noir'
    },
    riskLevel: 'CRITICAL',
    visualKeyPoints: {
      es: ['Serpiente larga y delgada color gris plomizo a marrón oliva, interior de la boca negro tinta que exhibe al amenazar', 'Gran velocidad de desplazamiento'],
      en: ['Long slender coffin-shaped head, brownish-gray body, inky-black mouth interior exposed when threatened', 'Extremely fast and agile'],
      pt: ['Corpo acinzentado esguio, interior da boca totalmente preto', 'Ataque rápido e agressivo'],
      fr: ['Tête en forme de cercueil, corps gris plomb, intérieur de la gueule noir ébène']
    },
    characteristicSymptoms: {
      es: ['Sabor metálico en la boca, entumecimiento peribucal rápido, colapso cardiorrespiratorio en 20-45 minutos'],
      en: ['Metallic taste, rapid peripheral numbness, slurred speech, cardiovascular collapse in 20-45 minutes'],
      pt: ['Gosto metálico, paralisia bulbar rápida e parada respiratória'],
      fr: ['Goût métallique, paralysie respiratoire foudroyante en 20-45 minutes']
    },
    firstAidDos: {
      es: ['Vendaje de presión e inmovilización (PIB) inmediato.', 'Respiración asistida si entra en apnea.', 'Transporte en helicóptero / ambulancia con antiveneno polivalente.'],
      en: ['Apply immediate Pressure Immobilization Bandage (PIB).', 'Prepare for assisted bag-valve-mask breathing.', 'Emergency transport with polyvalent antivenom notification.'],
      pt: ['Bandagem compressiva imediata e suporte ventilatório.', 'Socorro urgente.'],
      fr: ['Bandage compressif immédiat et ventilation artificielle.']
    },
    firstAidDonts: {
      es: ['NO permitir ningún movimiento a la víctima.', 'NO retirar el vendaje antes de intubación/antídoto.'],
      en: ['DO NOT allow the victim to walk or move.', 'DO NOT cut or suck.'],
      pt: ['NÃO permitir que a vítima se mova.'],
      fr: ['NE PAS laisser la victime bouger.']
    },
    antivenomWindow: {
      es: 'Ultra-crítica (< 30 a 60 minutos)',
      en: 'Ultra-critical (< 30 to 60 minutes)',
      pt: 'Ultra-crítica (< 30-60 min)',
      fr: 'Urgence vitale absolue (< 30-60 min)'
    },
    regionalOccurrence: {
      es: 'África Subsahariana (sabanas, colinas rocosas, bosques abiertos)',
      en: 'Sub-Saharan Africa (savannas, rocky hills, lowland forests)',
      pt: 'África Subsaariana',
      fr: 'Afrique subsaharienne'
    },
    dangerTag: {
      es: 'Dendrotoxina y Cardioneurotoxina Fulminante',
      en: 'Dendrotoxin & Cardioneurotoxin',
      pt: 'Dendrotoxina Fetal',
      fr: 'Dendrotoxine et Cardiotoxine Fulgurante'
    },
    emergencyCallRecommended: true
  },
  {
    id: 'fauna_naja',
    category: 'Reptile',
    scientificName: 'Naja spp. / Ophiophagus hannah',
    commonName: {
      es: 'Cobra Real / Cobra Escupidora',
      en: 'King Cobra / Spitting Cobra',
      pt: 'Cobra-capelo / Naja',
      fr: 'Cobra royal / Cobra cracheur'
    },
    riskLevel: 'CRITICAL',
    visualKeyPoints: {
      es: ['Capucha ensanchada defensiva con marcas de ojos, silbido profundo, proyección de veneno a los ojos hasta a 2-3 metros (en especies escupidoras)'],
      en: ['Expanding flared neck hood, loud hiss, ability to spray/spit venom directly into eyes from 2-3 meters away'],
      pt: ['Capelo dilatado característico, cusparada de veneno nos olhos à distância'],
      fr: ['Capuchon élargi, projection de venin dans les yeux à distance']
    },
    characteristicSymptoms: {
      es: ['En mordedura: dolor severo, necrosis tisular masiva y parálisis respiratoria. En ojos: ceguera temporal o permanente por quemadura química'],
      en: ['Bite: rapid neurotoxic paralysis and extensive tissue necrosis. In eyes: extreme chemical conjunctivitis, corneal ulceration, risk of permanent blindness'],
      pt: ['Paralisia respiratória e necrose tecidual. Nos olhos: queimação e risco de cegueira'],
      fr: ['Morsure : paralysie et nécrose. Dans les yeux : kératite chimique aiguë']
    },
    firstAidDos: {
      es: ['Si el veneno cayó en los ojos: lavar CONTINUAMENTE con suero fisiológico o agua limpia abundante durante 20 minutos.', 'En mordedura: inmovilización y antiveneno específico.'],
      en: ['If venom in eyes: FLUSH IMMEDIATELY and continuously with saline or clean water for 20 minutes.', 'If bitten: immobilize and seek antivenom.'],
      pt: ['Veneno nos olhos: lavar copiosamente com soro ou água limpa por 20 minutos.'],
      fr: ['Venin oculaire : rinçage abondant et continu à l\'eau ou sérum physiologique pendant 20 minutes.']
    },
    firstAidDonts: {
      es: ['NO frotar los ojos contaminados.', 'NO hacer torniquetes en caso de mordedura con necrosis.'],
      en: ['DO NOT rub affected eyes.', 'DO NOT tourniquet cytotoxic bites.'],
      pt: ['NÃO esfregar os olhos.'],
      fr: ['NE PAS frotter les yeux.']
    },
    antivenomWindow: {
      es: 'Primeras 1 a 3 horas',
      en: 'First 1 to 3 hours',
      pt: 'Primeiras 1 a 3 horas',
      fr: 'Premières 1 à 3 heures'
    },
    regionalOccurrence: {
      es: 'Asia del Sur y Sudeste, África',
      en: 'South and Southeast Asia, Africa',
      pt: 'Ásia e África',
      fr: 'Asie du Sud et Afrique'
    },
    dangerTag: {
      es: 'Neurotoxina y Citotoxina Necrótica',
      en: 'Neurotoxin & Cytotoxin',
      pt: 'Neurotoxina e Citotoxina',
      fr: 'Neurotoxine et Cytotoxine Nécrosante'
    },
    emergencyCallRecommended: true
  },
  {
    id: 'fauna_heloderma',
    category: 'Reptile',
    scientificName: 'Heloderma suspectum / Heloderma horridum',
    commonName: {
      es: 'Monstruo de Gila / Lagarto Enchaquetado',
      en: 'Gila Monster / Beaded Lizard',
      pt: 'Monstro-de-gila / Lagarto-de-contas',
      fr: 'Monstre de Gila'
    },
    riskLevel: 'HIGH',
    visualKeyPoints: {
      es: ['Lagarto robusto con escamas perladas en patrones negro y rosa/naranja brillante, cabeza ancha y cola gruesa', 'Mordedura con agarre tenaz que no suelta a la presa'],
      en: ['Heavy beaded pink and black patterned scales, thick tail, powerful tenacious vice-like jaw grip'],
      pt: ['Lagarto pesado de escamas pretas e alaranjadas com mordedura tenaz'],
      fr: ['Lézard trapu à écailles perlées noires et roses/oranges, mâchoire puissante']
    },
    characteristicSymptoms: {
      es: ['Dolor quemante intenso localizado, edema rápido, hipotensión, diaforesis, mareo'],
      en: ['Excruciating burning pain at bite site, rapid swelling, marked hypotension, sweating, weakness'],
      pt: ['Dor intensa no local, inchaço e queda de pressão arterial'],
      fr: ['Douleur cuisante aiguë, chute de tension artérielle, œdème local']
    },
    firstAidDos: {
      es: ['Liberar la mordedura suavemente (sumergir al animal en agua o abrir mandíbula con cuidado sin desgarrar la piel).', 'Lavar la herida con agua y jabón.', 'Explorar la herida en hospital para retirar dientes rotos.'],
      en: ['Pry jaws off carefully (submerging in water can encourage release) without tearing skin.', 'Wash thoroughly.', 'Seek clinical care to check for retained teeth.'],
      pt: ['Soltar a mandíbula com cuidado e lavar o ferimento.'],
      fr: ['Décrocher délicatement la mâchoire et désinfecter la plaie.']
    },
    firstAidDonts: {
      es: ['NO jalar con fuerza para no desgarrar los tejidos.', 'NO aplicar torniquetes.'],
      en: ['DO NOT forcefully yank the lizard away.', 'DO NOT tourniquet.'],
      pt: ['NÃO puxar com violência.'],
      fr: ['NE PAS tirer brusquement.']
    },
    antivenomWindow: {
      es: 'Manejo de soporte y analgésico hospitalario',
      en: 'Supportive hospital management & analgesia',
      pt: 'Tratamento de suporte hospitalar',
      fr: 'Prise en charge antalgique et de soutien'
    },
    regionalOccurrence: {
      es: 'Suroeste de EE.UU. y Noroeste de México (desierto de Sonora, matorrales)',
      en: 'US Southwest and Northern Mexico (Sonoran desert, arid scrublands)',
      pt: 'Desertos da América do Norte',
      fr: 'Sud-Ouest des États-Unis et Mexique aride'
    },
    dangerTag: {
      es: 'Gilatoxina y Péptidos Hipotensores (Exendina-4)',
      en: 'Gilatoxin & Hypotensive Peptides',
      pt: 'Gilatoxina e Peptídeos Hipotensores',
      fr: 'Gilatoxine et Peptides Hypotenseurs'
    },
    emergencyCallRecommended: false
  },

  // -------------------------------------------------------------
  // 3. INSECTS & MYRIAPODS (Insectos, Orugas, Hormigas y Ciempiés)
  // -------------------------------------------------------------
  {
    id: 'fauna_hymenoptera',
    category: 'Insect',
    scientificName: 'Vespula / Polistes / Apis mellifera',
    commonName: {
      es: 'Avispa / Abeja / Abejorro',
      en: 'Wasp / Hornet / Honeybee',
      pt: 'Vespa / Abelha / Marimbondo',
      fr: 'Guêpe / Abeille / Frelon'
    },
    riskLevel: 'HIGH',
    visualKeyPoints: {
      es: ['Pápula eritematosa central dolorosa', 'Posible aguijón visible encajado (solo abejas)', 'Edema local de 1 a 5 cm'],
      en: ['Painful raised red wheal with central punctum', 'Stinger and venom sac may remain embedded (honeybees only)', 'Local inflammatory ring (1-5 cm)'],
      pt: ['Pápula avermelhada dolorosa', 'Ferrão pode ficar retido (apenas abelhas)', 'Inchaço local de 1 a 5 cm'],
      fr: ['Papule érythémateuse douloureuse avec point central', 'Dard parfois visible (abeilles uniquement)', 'Gonflement localisé']
    },
    characteristicSymptoms: {
      es: ['Dolor punzante ardiente instantáneo', 'Si hay anafilaxia (ALERTA ROJA): dificultad para respirar, opresión en la garganta, urticaria generalizada, mareo o desmayo'],
      en: ['Sharp immediate burning pain and localized itching', 'In Anaphylaxis (CRITICAL RED ALERT): throat tightness, stridor, wheezing, hives across the body, dizziness, sudden hypotension'],
      pt: ['Dor em queimação e coceira', 'Se houver anafilaxia: inchaço na garganta, falta de ar, manchas no corpo todo, tontura'],
      fr: ['Douleur aiguë brûlante immédiate', 'En cas d\'anaphylaxie (URGENCE VITALE) : gêne respiratoire, gonflement du visage/gorge, urticaire géante, malaise']
    },
    firstAidDos: {
      es: ['Si hay aguijón, retirarlo RASPANDO con el borde de una tarjeta plástica (no con pinzas para no exprimir la bolsa de veneno).', 'Lavar con abundante agua y jabón.', 'Aplicar compresas frías.', 'Si el paciente tiene alergia diagnosticada o signos de anafilaxia, USAR AUTOINYECTOR DE EPINEFRINA (EpiPen) de inmediato y llamar al 911.'],
      en: ['If stinger is present, scrape it off horizontally with a card edge (avoid squeezing the venom sac with tweezers).', 'Wash thoroughly with soap and water.', 'Apply cold compress for 10-15 minutes.', 'If known allergy or signs of anaphylaxis appear, INJECT AUTO-INJECTABLE EPINEPHRINE (EpiPen) immediately and call 911.'],
      pt: ['Remover o ferrão raspando com um cartão (não apertar com pinça).', 'Lavar com água e sabão.', 'Aplicar gelo com pano.', 'Se houver alergia severa, aplicar autoinjetor de adrenalina e chamar 192.'],
      fr: ['Retirer le dard en raclant avec une carte plastique (sans comprimer la glande).', 'Nettoyer à l\'eau et au savon.', 'Appliquer du froid.', 'En cas de signe anaphylactique, injecter le stylo d\'adrénaline (EpiPen) et appeler le 15/112.']
    },
    firstAidDonts: {
      es: ['NO apretar el aguijón con los dedos o pinzas.', 'NO frotar ni rascar la zona.', 'NO demorar la llamada de emergencia si hay dificultad para respirar.'],
      en: ['DO NOT pinch or squeeze the venom sac.', 'DO NOT aggressively scratch or rub the sting.', 'DO NOT delay calling emergency services if systemic reaction begins.'],
      pt: ['NÃO espremer o ferrão.', 'NÃO coçar vigorosamente.', 'NÃO esperar se houver falta de ar.'],
      fr: ['NE PAS pincer le dard.', 'NE PAS frotter la plaie.', 'NE PAS tarder à appeler les secours si œdème de la gorge.']
    },
    antivenomWindow: {
      es: 'Tratamiento con Epinefrina inmediato (< 5-15 min) en anafilaxia',
      en: 'Immediate epinephrine (< 5-15 min) for anaphylaxis',
      pt: 'Adrenalina imediata em caso de anafilaxia',
      fr: 'Adrénaline immédiate en cas de choc anaphylactique'
    },
    regionalOccurrence: {
      es: 'Mundial, jardines, parques, áreas al aire libre',
      en: 'Worldwide, gardens, outdoor picnics, woods',
      pt: 'Mundial, jardins, áreas rurais e urbanas',
      fr: 'Mondiale, jardins, parcs, campagnes'
    },
    dangerTag: {
      es: 'Melitina / Fosfolipasa A2 (Riesgo Anafiláctico)',
      en: 'Phospholipase / Melittin (Anaphylactic Risk)',
      pt: 'Alto Risco de Choque Anafilático',
      fr: 'Risque Majeur de Choc Anaphylactique'
    },
    emergencyCallRecommended: false
  },
  {
    id: 'fauna_lonomia',
    category: 'Insect',
    scientificName: 'Lonomia obliqua / Lonomia achelous',
    commonName: {
      es: 'Oruga Taturana Asesina / Gusano de Fuego',
      en: 'Giant Silkworm Caterpillar / Assassin Caterpillar',
      pt: 'Taturana-oblíqua / Lagarta-de-fogo',
      fr: 'Chenille taturana / Chenille assassine'
    },
    riskLevel: 'CRITICAL',
    visualKeyPoints: {
      es: ['Oruga marrón verdosa con espinas ramificadas en forma de pino y marca blanca en "U" o "V" en el dorso, suele encontrarse agrupada en troncos de árboles'],
      en: ['Greenish-brown caterpillar with pine-tree-shaped branched spines and characteristic white U/V mark on back, resting in clusters on tree trunks'],
      pt: ['Lagarta com espinhos ramificados em forma de pinheiro em troncos de árvores'],
      fr: ['Chenille aux épines ramifiées en forme de sapin sur les troncs']
    },
    characteristicSymptoms: {
      es: ['Dolor urente al contacto', 'De 8 a 72 horas después: coagulopatía de consumo severa, hemorragias espontáneas (encías, orina, hematomas gigantes), riesgo de hemorragia cerebral fatal e insuficiencia renal'],
      en: ['Immediate burning upon touching spines', '8 to 72 hours later: severe consumption coagulopathy, spontaneous bleeding (gums, skin bruising, urine, cerebral hemorrhage), renal failure'],
      pt: ['Dor em queimação local', 'Sangramentos espontâneos após horas/dias (gengivas, urina escura, manchas roxas), risco de hemorragia cerebral'],
      fr: ['Douleur brûlante immédiate, puis saignements diffus (gencives, hématomes, hémorragie cérébrale mortelle)']
    },
    firstAidDos: {
      es: ['Lavar con agua fría sin frotar.', 'Guardar el espécimen de forma segura para identificación.', 'Acudir DE INMEDIATO a un hospital para administración del suero antilonómico (soro antilonômico) y pruebas de coagulación.'],
      en: ['Wash gently with cold water without rubbing.', 'Take a safe photo or secure specimen for identification.', 'Seek IMMEDIATE hospital care for Antilonomic Serum and coagulation profile.'],
      pt: ['Lavar com água fria e procurar IMEDIATAMENTE hospital de referência para soro antilonômico.'],
      fr: ['Laver sans frotter et se rendre d\'urgence à l\'hôpital pour sérum antilonomique.']
    },
    firstAidDonts: {
      es: ['PROHIBIDO frotar con toallas o aplicar emplastos.', 'NO tomar aspirina, ibuprofeno o antiinflamatorios (aumentan catastróficamente el sangrado).'],
      en: ['DO NOT rub or scrub the area.', 'NEVER take aspirin, ibuprofen, or NSAIDs (triggers massive catastrophic bleeding).'],
      pt: ['NUNCA tomar aspirina ou anti-inflamatórios.'],
      fr: ['NE JAMAIS prendre d\'aspirine ou d\'anti-inflammatoires.']
    },
    antivenomWindow: {
      es: 'Primeras 12 a 24 horas antes de fallo hemostático completo',
      en: 'First 12 to 24 hours before complete hemostatic breakdown',
      pt: 'Primeiras 12 a 24 horas',
      fr: 'Premières 12 à 24 heures'
    },
    regionalOccurrence: {
      es: 'América del Sur (Brasil, Argentina, Uruguay, Colombia)',
      en: 'South America (Southern Brazil, Argentina, Uruguay, Colombia)',
      pt: 'Sul e Sudeste do Brasil, matas e pomares',
      fr: 'Amérique du Sud forestière'
    },
    dangerTag: {
      es: 'Toxina Fibrinolítica y Coagulopática Mortal (Lonomina)',
      en: 'Deadly Fibrinolytic & Coagulopathic Toxin',
      pt: 'Toxina Hemorrágica Fatal',
      fr: 'Toxine Fibrinolytique Hémorragique Mortelle'
    },
    emergencyCallRecommended: true
  },
  {
    id: 'fauna_paraponera',
    category: 'Insect',
    scientificName: 'Paraponera clavata',
    commonName: {
      es: 'Hormiga Bala / Isula / Tocandira',
      en: 'Bullet Ant',
      pt: 'Formiga-bala / Tucandeira',
      fr: 'Fourmi balle de fusil'
    },
    riskLevel: 'HIGH',
    visualKeyPoints: {
      es: ['Hormiga gigante (2.5 a 3 cm), color marrón rojizo oscuro a negro, cabeza ancha con fuertes mandíbulas y aguijón abdominal prominente'],
      en: ['Giant ant (2.5 - 3 cm long), reddish-black body, robust jaws and formidable abdominal stinger'],
      pt: ['Formiga gigante avermelhada/escura com ferrão poderoso'],
      fr: ['Fourmi géante de 2,5 à 3 cm avec dard impressionnant']
    },
    characteristicSymptoms: {
      es: ['Dolor más intenso según la escala de Schmidt (índice 4.0+): dolor agudo pulsátil comparable a recibir un disparo, olas de dolor durante 24 horas continuas, temblores e inflamación local masiva'],
      en: ['Highest ranking on Schmidt Pain Scale (4.0+): agonizing throbbing pain likened to a gunshot, waves of burning pain lasting 12-24 hours, uncontrollable trembling, local edema'],
      pt: ['Dor excruciante que dura 24 horas com tremores e suor'],
      fr: ['Douleur maximale (niveau 4+) durant 24 heures en vagues d\'agonie']
    },
    firstAidDos: {
      es: ['Lavar con agua y jabón.', 'Aplicar compresas frías en intervalos para adormecer el dolor.', 'Administrar analgésicos y antihistamínicos según indicación médica.'],
      en: ['Wash area with soap and water.', 'Apply cold packs to numb localized nerve pain.', 'Analgesics and antihistamines under medical guidance.'],
      pt: ['Lavar com água e sabão e aplicar compressas frias para analgesia.'],
      fr: ['Laver et appliquer du froid pour engourdir la douleur.']
    },
    firstAidDonts: {
      es: ['NO rascar ni presionar.'],
      en: ['DO NOT scratch or squeeze.'],
      pt: ['NÃO espremer.'],
      fr: ['NE PAS frotter.']
    },
    antivenomWindow: {
      es: 'Tratamiento sintomático del dolor',
      en: 'Symptomatic pain management',
      pt: 'Controle sintomático da dor',
      fr: 'Traitement symptomatique'
    },
    regionalOccurrence: {
      es: 'Selvas tropicales de Centro y Sudamérica (Amazonas, Costa Rica, Perú)',
      en: 'Rainforests of Central and South America (Amazon Basin, Costa Rica)',
      pt: 'Floresta Amazônica e Centro-Oeste',
      fr: 'Forêts tropicales d\'Amérique centrale et du Sud'
    },
    dangerTag: {
      es: 'Poneratoxina (Péptido Neuroactivo Bloqueador)',
      en: 'Poneratoxin (Pain-Inducing Neurotoxin)',
      pt: 'Poneratoxina de Dor Extrema',
      fr: 'Ponératoxine Algogène Sévère'
    },
    emergencyCallRecommended: false
  },
  {
    id: 'fauna_solenopsis',
    category: 'Insect',
    scientificName: 'Solenopsis invicta / Solenopsis saevissima',
    commonName: {
      es: 'Hormiga de Fuego / Hormiga Brava',
      en: 'Red Imported Fire Ant',
      pt: 'Formiga-de-fogo / Formiga-lava-pés',
      fr: 'Fourmi de feu'
    },
    riskLevel: 'HIGH',
    visualKeyPoints: {
      es: ['Hormigas pequeñas rojizas que pican en masa, formación de pústulas blanquecinas estériles en racimo a las 24 horas'],
      en: ['Small reddish ants stinging aggressively in swarms, formation of circular clusters of sterile white pustules within 24 hours'],
      pt: ['Picadas múltiplas com pústulas esbranquiçadas típicas'],
      fr: ['Multiples piqûres brûlantes formant des pustules blanches stériles']
    },
    characteristicSymptoms: {
      es: ['Sensación de fuego ardiente instantáneo, comezón severa, pústulas dérmicas. En personas sensibles: anafilaxia'],
      en: ['Intense burning sensation, severe pruritus, sterile pustules. In allergic individuals: systemic anaphylaxis'],
      pt: ['Queimação intensa e coceira com risco de anafilaxia'],
      fr: ['Sensation de brûlure vive et démangeaisons intenses']
    },
    firstAidDos: {
      es: ['Lavar suavemente con agua y jabón.', 'Aplicar compresas frías y loción de calamina.', 'Mantener las pústulas intactas para evitar infecciones bacterianas secundarias.'],
      en: ['Wash gently with soap and water.', 'Apply cool compresses and calamine.', 'Leave pustules intact to avoid secondary bacterial infection.'],
      pt: ['Lavar e não estourar as pústulas.'],
      fr: ['Laver et ne pas percer les pustules.']
    },
    firstAidDonts: {
      es: ['PROHIBIDO reventar las pústulas.', 'NO rascar.'],
      en: ['DO NOT pop or scratch the pustules.'],
      pt: ['NÃO estourar as bolhas.'],
      fr: ['NE PAS percer les cloques.']
    },
    antivenomWindow: {
      es: 'Epinefrina en caso de reacción anafiláctica',
      en: 'Epinephrine for systemic anaphylaxis',
      pt: 'Adrenalina se houver anafilaxia',
      fr: 'Adrénaline si choc anaphylactique'
    },
    regionalOccurrence: {
      es: 'América del Norte, Centro, Sur, Australia y Asia',
      en: 'Americas, Australia, Southeast Asia (lawns, mounds, pastures)',
      pt: 'América do Sul e regiões tropicais',
      fr: 'Amériques et régions chaudes'
    },
    dangerTag: {
      es: 'Alcaloides de Solenopsina',
      en: 'Solenopsin Alkaloids',
      pt: 'Alcaloides de Solenopsina',
      fr: 'Alcaloïdes de Solénopsine'
    },
    emergencyCallRecommended: false
  },
  {
    id: 'fauna_scolopendra',
    category: 'Myriapod',
    scientificName: 'Scolopendra gigantea / Scolopendra heros',
    commonName: {
      es: 'Ciempiés Gigante / Escolopendra',
      en: 'Giant Desert Centipede / Amazonian Giant Centipede',
      pt: 'Lacraia-gigante / Centopeia',
      fr: 'Scolopendre géante'
    },
    riskLevel: 'HIGH',
    visualKeyPoints: {
      es: ['Artrópodo alargado segmentado (hasta 30 cm), color rojizo/negro con patas amarillas brillantes y dos forcípulas venenosas curvas bajo la cabeza'],
      en: ['Large multi-segmented body (up to 30 cm), reddish-black with bright yellow legs and large curved venomous prehensors (forcipules)'],
      pt: ['Corpo longo articulado com garras inoculadoras na cabeça'],
      fr: ['Grand corps articulé avec forcipules venimeuses sous la tête']
    },
    characteristicSymptoms: {
      es: ['Dolor severo instantáneo con dos puntos de inoculación marcados, eritema extenso, edema local, cefalea y sudoración'],
      en: ['Instantaneous severe throbbing pain with two distinct fang marks, extensive erythema, edema, lymphadenopathy'],
      pt: ['Dor lancinante, inchaço acentuado e calor local'],
      fr: ['Douleur lancinante, œdème important et deux points d\'impact']
    },
    firstAidDos: {
      es: ['Sumergir o lavar con agua caliente tolerable (40-45°C) durante 15 minutos (desnaturaliza algunas toxinas termolábiles).', 'Desinfectar con jabón neutro.', 'Manejo del dolor con analgésicos orales.'],
      en: ['Immerse in comfortably hot water (40-45°C / 104-113°F) for 15-20 min to help denature heat-sensitive venom.', 'Cleanse with antiseptic.', 'Oral pain medication.'],
      pt: ['Imersão em água morna para alívio da dor e desinfecção.'],
      fr: ['Immersion dans l\'eau chaude tolérable (40-45°C) pour dénaturer le venin.']
    },
    firstAidDonts: {
      es: ['NO hacer torniquetes ni cortes.'],
      en: ['DO NOT tourniquet or cut.'],
      pt: ['NÃO cortar ou furar.'],
      fr: ['NE PAS inciser.']
    },
    antivenomWindow: {
      es: 'Tratamiento de soporte analgésico y cura local',
      en: 'Supportive analgesia and local wound care',
      pt: 'Analgesia e cuidados locais',
      fr: 'Soins locaux et antalgiques'
    },
    regionalOccurrence: {
      es: 'Regiones tropicales y desérticas de América, Mediterráneo y Asia',
      en: 'Tropical and arid regions of the Americas, Mediterranean, Asia',
      pt: 'América do Sul e regiões tropicais',
      fr: 'Zones tropicales et pourtour méditerranéen'
    },
    dangerTag: {
      es: 'Ssm Spooky Toxin & Metaloproteinasas',
      en: 'Ssm Spooky Toxin & Metalloproteinases',
      pt: 'Toxinas Citolíticas de Lacraia',
      fr: 'Toxines Cytolytiques et Histaminiques'
    },
    emergencyCallRecommended: false
  },

  // -------------------------------------------------------------
  // 4. MARINE FAUNA (Fauna Marina Tóxica y Venenosa)
  // -------------------------------------------------------------
  {
    id: 'fauna_jellyfish',
    category: 'Marine',
    scientificName: 'Physalia physalis / Cubozoa (Chironex)',
    commonName: {
      es: 'Carabela Portuguesa / Medusa / Fragata',
      en: 'Portuguese Man o\' War / Box Jellyfish',
      pt: 'Caravela-portuguesa / Água-viva',
      fr: 'Physalie / Galère portugaise / Méduse'
    },
    riskLevel: 'CRITICAL',
    visualKeyPoints: {
      es: ['Líneas eritematosas en forma de látigo ("marcas de flagelación")', 'Tentáculos azulados/rosados adheridos a la piel', 'Formación rápida de ampollas lineales'],
      en: ['Whiplash-like linear red tracks ("flagellation marks")', 'Blue/purple tentacles adhering to wet skin', 'Rapid linear blistering along contact lines'],
      pt: ['Linhas avermelhadas semelhantes a chicotadas', 'Tentáculos azulados colados na pele', 'Bolhas lineares'],
      fr: ['Stries linéaires rouges en coup de fouet', 'Tentacules bleuâtres/violacés collés à la peau', 'Cloques et vésicules le long des lignes de contact']
    },
    characteristicSymptoms: {
      es: ['Dolor quemante urente insoportable instantáneo', 'Espasmos musculares, náuseas, dificultad respiratoria en picaduras masivas'],
      en: ['Excruciating electric burning pain', 'Muscle cramping, nausea, respiratory arrest in massive stings (Box Jelly)'],
      pt: ['Dor em queimação excruciante', 'Cãibras, náuseas e risco de parada respiratória'],
      fr: ['Douleur fulgurante insoutenable', 'Crampes, nausées, choc neurotoxique possible']
    },
    firstAidDos: {
      es: ['Enjuagar ÚNICAMENTE con agua de mar salada o vinagre de mesa (ácido acético al 5% para desactivar nematocistos).', 'Retirar los tentáculos con pinzas o guantes, nunca con manos desnudas.', 'Sumergir en agua caliente tolerable (40-45°C) durante 20-30 min para desnaturalizar las termotoxinas.', 'Acudir a emergencias si el dolor es generalizado o hay disnea.'],
      en: ['Rinse ONLY with sea water or 5% household vinegar to neutralize undischarged nematocysts.', 'Carefully remove visible tentacles using tweezers or thick protection (never bare hands).', 'Immerse in hot tolerable water (40-45°C / 104-113°F) for 20-45 minutes to denature heat-sensitive toxins.', 'Seek emergency care for extensive body surface contact.'],
      pt: ['Lavar SOMENTE com água do mar ou vinagre (para inativar toxinas).', 'Remover tentáculos com pinça ou luva.', 'Aplicar compressa de água morna tolerável (40-45°C).', 'Procurar atendimento médico imediato.'],
      fr: ['Rincer UNIQUEMENT à l\'eau de mer ou au vinaigre blanc à 5% (neutralise les nématocystes).', 'Retirer les tentacules avec une pince ou un objet rigide (jamais mains nues).', 'Immerger dans de l\'eau chaude tolérable (40-45°C) pendant 20-30 min.', 'Consulter d\'urgence si atteinte étendue.']
    },
    firstAidDonts: {
      es: ['PROHIBIDO usar agua dulce o de grifo (el cambio osmótico dispara todos los nematocistos restantes).', 'PROHIBIDO frotar con toallas, arena u orina.', 'NO rascar la zona.'],
      en: ['NEVER rinse with fresh tap water (osmotic shock triggers instant massive venom discharge).', 'DO NOT rub with towels, sand, or urine.', 'DO NOT apply cold packs directly before neutralizing.'],
      pt: ['NUNCA usar água doce ou da torneira (faz descarregar mais veneno).', 'NÃO esfregar com areia, toalha ou urina.'],
      fr: ['NE JAMAIS rincer à l\'eau douce (le choc osmotique libère tout le venin résiduel).', 'NE PAS frotter avec du sable, une serviette ou de l\'urine.']
    },
    antivenomWindow: {
      es: 'Tratamiento de soporte y antídoto en Cubozoos dentro de los primeros 30-60 min',
      en: 'Box jellyfish antivenom within 30-60 minutes for severe stings',
      pt: 'Suporte médico imediato',
      fr: 'Prise en charge médicale d\'urgence'
    },
    regionalOccurrence: {
      es: 'Costas tropicales y subtropicales del Atlántico, Pacífico y Mar Caribe',
      en: 'Tropical and warm coastal waters (Atlantic, Pacific, Caribbean, Indo-Pacific)',
      pt: 'Litoral tropical e subtropical (Brasil, Atlântico, Caribe)',
      fr: 'Eaux côtières chaudes, Méditerranée, Atlantique tropical'
    },
    dangerTag: {
      es: 'Dermatoneurotoxina Marina Potente',
      en: 'Potent Marine Dermatoneurotoxin',
      pt: 'Toxina Marinha de Ação Rápida',
      fr: 'Toxine Marine Algogène Sévère'
    },
    emergencyCallRecommended: true
  },
  {
    id: 'fauna_synanceia',
    category: 'Marine',
    scientificName: 'Synanceia verrucosa / Synanceia horrida',
    commonName: {
      es: 'Pez Piedra (El Pez Más Venenoso del Mundo)',
      en: 'Reef Stonefish',
      pt: 'Peixe-pedra',
      fr: 'Poisson-pierre'
    },
    riskLevel: 'CRITICAL',
    visualKeyPoints: {
      es: ['Camuflaje perfecto como roca o coral incrustado en el lecho marino, 13 espinas dorsales eréctiles muy afiladas capaces de atravesar suelas de goma'],
      en: ['Indistinguishable camouflage resembling algae-covered rock, 13 stout sharp dorsal spines with large venom glands that penetrate shoe soles'],
      pt: ['Camuflagem idêntica a rocha submarina com espinhos dorsais perfurantes'],
      fr: ['Camouflage parfait imitant un rocher, 13 épines dorsales traversant les semelles']
    },
    characteristicSymptoms: {
      es: ['Dolor abrasador instantáneo más severo conocido en picaduras marinas, edema masivo, parálisis muscular, choque cardrogénico y riesgo de muerte'],
      en: ['Overwhelming excruciating pain that causes delirium, massive limb edema, hypotension, cardiac arrhythmias, potential death in under 2 hours'],
      pt: ['Dor insuportável fulminante, inchaço severo e choque cardiovascular'],
      fr: ['Douleur intolérable foudroyante, œdème massif, syncope et risque d\'arrêt cardiaque']
    },
    firstAidDos: {
      es: ['Sumergir de INMEDIATO la zona en agua lo más caliente posible sin quemar la piel (45°C / 113°F) durante 30 a 90 minutos continuos (el calor inactiva la verrucotoxina termolábil).', 'Retirar espinas visibles con cuidado.', 'Traslado hospitalario URGENTE para antiveneno de Pez Piedra y soporte.'],
      en: ['IMMEDIATELY immerse the affected body part in hot water (as hot as tolerable without scalding, ~45°C/113°F) for 30 to 90 min continuously to denature the heat-labile verrucotoxin.', 'Carefully remove spine fragments.', 'Urgent emergency transport for Stonefish Antivenom.'],
      pt: ['Mergulhar IMEDIATAMENTE em água quente suportável (45°C) por 30-90 minutos para inativar a toxina.', 'Remover espinhos e ir ao hospital.'],
      fr: ['Immerger IMMÉDIATEMENT dans de l\'eau très chaude (45°C) pendant 30 à 90 minutes pour détruire la toxine thermolabile.', 'Transport d\'urgence pour antivenin.']
    },
    firstAidDonts: {
      es: ['PROHIBIDO usar hielo o agua fría (hace el dolor insoportable).', 'NO hacer torniquetes.'],
      en: ['NEVER apply cold water or ice (vastly intensifies the pain).', 'DO NOT tourniquet.'],
      pt: ['NUNCA aplicar gelo.'],
      fr: ['NE JAMAIS appliquer de froid ou de glace.']
    },
    antivenomWindow: {
      es: 'Crítica en las primeras 2 horas (Stonefish Antivenom)',
      en: 'Critical in first 2 hours (Stonefish Antivenom)',
      pt: 'Primeiras 2 horas com soro específico',
      fr: 'Urgence dans les 2 premières heures (antivenin spécifique)'
    },
    regionalOccurrence: {
      es: 'Arrecifes del Indo-Pacífico, Mar Rojo, Océano Índico y Norte de Australia',
      en: 'Indo-Pacific shallow reefs, Red Sea, Great Barrier Reef, Indian Ocean',
      pt: 'Recifes do Indo-Pacífico',
      fr: 'Récifs de l\'Indo-Pacifique et Mer Rouge'
    },
    dangerTag: {
      es: 'Verrucotoxina y Cardiotoxina Termolábil Mortal',
      en: 'Deadly Heat-Labile Verrucotoxin',
      pt: 'Verrucotoxina Cardiotóxica Letal',
      fr: 'Verrucotoxine Cardiotoxique Mortelle'
    },
    emergencyCallRecommended: true
  },
  {
    id: 'fauna_pterois',
    category: 'Marine',
    scientificName: 'Pterois volitans / Pterois miles',
    commonName: {
      es: 'Pez León / Pez Escorpión',
      en: 'Red Lionfish',
      pt: 'Peixe-leão',
      fr: 'Poisson-lion / Rascasse volante'
    },
    riskLevel: 'HIGH',
    visualKeyPoints: {
      es: ['Rayas verticales marrones y blancas, aletas pectorales y dorsales abanicadas con espinas venenosas alargadas y vistosas'],
      en: ['Striking red/brown and white zebra stripes with long fan-like venomous dorsal and pectoral spines'],
      pt: ['Espinhos longos vistosos com listras marrons e brancas'],
      fr: ['Magnifiques nageoires pectorales étalées et épines dorsales effilées']
    },
    characteristicSymptoms: {
      es: ['Dolor punzante urente intenso inmediato, eritema perilesional, edema, mareo, náuseas y dificultad para mover la articulación afectada'],
      en: ['Rapid intense throbbing pain, radiating swelling, erythema, nausea, localized joint stiffness'],
      pt: ['Dor intensa em queimação e inchaço no local'],
      fr: ['Douleur aiguë pulsatile et gonflement de l\'extrémité']
    },
    firstAidDos: {
      es: ['Sumergir la extremidad en agua caliente tolerable (40-45°C) durante 30 a 60 minutos.', 'Lavar con agua y jabón desinfectante.', 'Verificar profilaxis antitetánica.'],
      en: ['Immerse wound in non-scalding hot water (40-45°C) for 30 to 60 minutes to neutralize thermolabile venom.', 'Clean thoroughly with soap.', 'Check tetanus status.'],
      pt: ['Imergir em água quente suportável por 30-60 min e desinfetar.'],
      fr: ['Immerger dans l\'eau chaude (40-45°C) pendant 30 à 60 minutes.']
    },
    firstAidDonts: {
      es: ['NO aplicar hielo.', 'NO cerrar la herida herméticamente (riesgo de infección por Vibrio marino).'],
      en: ['DO NOT apply ice.', 'DO NOT close or suture tightly without antibiotic coverage.'],
      pt: ['NÃO usar gelo.'],
      fr: ['NE PAS appliquer de glace.']
    },
    antivenomWindow: {
      es: 'Tratamiento térmico inmediato y analgésicos',
      en: 'Immediate heat therapy & pain control',
      pt: 'Imersão térmica imediata',
      fr: 'Thermothérapie immédiate'
    },
    regionalOccurrence: {
      es: 'Mar Caribe, Golfo de México, Océano Atlántico tropical e Indo-Pacífico (especie invasora común)',
      en: 'Caribbean, Gulf of Mexico, Western Atlantic (invasive), and Indo-Pacific',
      pt: 'Caribe e costa Atlântica tropical',
      fr: 'Caraïbes, Atlantique et Indo-Pacifique'
    },
    dangerTag: {
      es: 'Proteína Termolábil Algógena',
      en: 'Heat-Labile Algogenic Toxin',
      pt: 'Toxina Termossensível',
      fr: 'Toxine Algogène Thermolabile'
    },
    emergencyCallRecommended: false
  },
  {
    id: 'fauna_dasyatis',
    category: 'Marine',
    scientificName: 'Dasyatis / Myliobatidae / Potamotrygon (Rayas)',
    commonName: {
      es: 'Mantarraya de Aguijón / Raya de Río',
      en: 'Stingray / River Stingray',
      pt: 'Arraia / Raia-de-fogo / Raia-do-rio',
      fr: 'Pastenague / Raie à aiguillon'
    },
    riskLevel: 'HIGH',
    visualKeyPoints: {
      es: ['Cuerpo aplanado discoidal enterrado en la arena, cola en forma de látigo con una o varias púas o aguijones serrados venenosos retráctiles'],
      en: ['Flat disc-shaped body resting beneath sand, whip-like tail equipped with one or more serrated venomous barbs'],
      pt: ['Corpo achatado enterrado na areia com ferrão serrilhado na cauda'],
      fr: ['Corps aplati enfoui dans le sable, aiguillon barbelé dentelé sur la queue']
    },
    characteristicSymptoms: {
      es: ['Herida lacerante profunda y sangrante (producida por el aguijón serrado), dolor pulsante insoportable en minutos, edema y necrosis local'],
      en: ['Deep jagged laceration from the serrated barb with profuse bleeding, agonizing radiating pain within minutes, local tissue discoloration'],
      pt: ['Corte profundo com sangramento e dor insuportável'],
      fr: ['Lacération profonde très hémorragique et douleur atroce']
    },
    firstAidDos: {
      es: ['Controlar el sangrado con presión limpia directa.', 'Sumergir la herida en agua caliente tolerable (45°C) durante 30 a 90 minutos para aliviar el dolor y neutralizar la toxina proteica.', 'Acudir a urgencias para exploración quirúrgica y extracción de fragmentos de la púa.'],
      en: ['Control bleeding with direct pressure.', 'Immerse in hot water (45°C / 113°F) for 30 to 90 minutes to inactivate protein venom.', 'Seek medical attention for x-ray/ultrasound and debridement of retained barb fragments.'],
      pt: ['Conter o sangramento com compressa e mergulhar em água quente (45°C) por 30-90 min.', 'Ir ao hospital para remover restos do ferrão.'],
      fr: ['Comprimer pour arrêter le saignement et immerger dans l\'eau chaude (45°C) pendant 30 à 90 minutes. Nettoyage chirurgical indispensable.']
    },
    firstAidDonts: {
      es: ['NO extraer el aguijón si está profundamente incrustado en tórax o abdomen (puede provocar hemorragia mortal; dejar al cirujano).', 'NO aplicar hielo.'],
      en: ['DO NOT pull out barbs embedded in chest/neck/abdomen (call EMS immediately).', 'DO NOT apply ice.'],
      pt: ['NÃO puxar o ferrão se estiver no abdômen ou tórax.'],
      fr: ['NE PAS retirer l\'aiguillon s\'il est planté dans le thorax ou l\'abdomen.']
    },
    antivenomWindow: {
      es: 'Inactivación térmica inmediata y profilaxis antibiótica marina',
      en: 'Immediate heat immersion & marine antibiotic prophylaxis',
      pt: 'Água quente imediata e antibióticos',
      fr: 'Thermothérapie immédiate et antibiothérapie'
    },
    regionalOccurrence: {
      es: 'Aguas costeras poco profundas de todo el mundo y ríos de la cuenca amazónica',
      en: 'Shallow coastal waters worldwide and Amazonian freshwater river systems',
      pt: 'Praias tropicais e rios amazônicos (Potamotrygon)',
      fr: 'Eaux côtières peu profondes et fleuves tropicaux'
    },
    dangerTag: {
      es: 'Trauma Lacerante y Veneno Proteolítico Termolábil',
      en: 'Lacerating Barb & Heat-Labile Proteolytic Toxin',
      pt: 'Trauma Lacerante e Toxina Proteolítica',
      fr: 'Traumatisme Déchiquetant et Venin Protéolytique'
    },
    emergencyCallRecommended: true
  },
  {
    id: 'fauna_hapalochlaena',
    category: 'Marine',
    scientificName: 'Hapalochlaena maculosa / Hapalochlaena lunulata',
    commonName: {
      es: 'Pulpo de Anillos Azules',
      en: 'Blue-Ringed Octopus',
      pt: 'Polvo-de-anéis-azuis',
      fr: 'Pieuvre à anneaux bleus'
    },
    riskLevel: 'CRITICAL',
    visualKeyPoints: {
      es: ['Pequeño pulpo (5 a 15 cm) amarillento que destella anillos azul eléctrico iridiscentes brillantes cuando se siente amenazado o manipulado'],
      en: ['Small palm-sized octopus with electric-blue glowing iridescent rings that pulsate vividly when disturbed'],
      pt: ['Pequeno polvo com anéis azuis brilhantes que pulsam sob estresse'],
      fr: ['Petite pieuvre arborant des anneaux bleu électrique clignotants']
    },
    characteristicSymptoms: {
      es: ['Picadura casi indolora con pico córneo', 'En minutos: entumecimiento peribucal, dificultad para tragar, parálisis motora total conservando la consciencia, paro respiratorio en menos de 15 minutos'],
      en: ['Almost painless tiny beak bite', 'Within minutes: numbness of lips/tongue, total voluntary muscle paralysis while fully conscious, respiratory arrest in 10-15 min (Tetrodotoxin TTX)'],
      pt: ['Picada indolor seguida de paralisia muscular completa e parada respiratória em minutos'],
      fr: ['Morsure quasi indolore, puis paralysie motrice complète et arrêt respiratoire en moins de 15 minutes']
    },
    firstAidDos: {
      es: ['Iniciar RESPIRACIÓN BOCA A BOCA / RCP de INMEDIATO tan pronto cese la respiración y no detenerse hasta que llegue soporte médico ventilatorio (el paciente está consciente pero paralizado).', 'Aplicar vendaje compresivo PIB en la extremidad.', 'Llamar al 911/Emergencias con máxima urgencia.'],
      en: ['Start MOUTH-TO-MOUTH / ARTIFICIAL VENTILATION IMMEDIATELY as soon as breathing slows or stops. Continue until hospital ventilator is reached (victim remains fully conscious but paralyzed).', 'Apply pressure immobilization bandage (PIB).', 'Call emergency services instantly.'],
      pt: ['Iniciar RESPIRAÇÃO BOCA A BOCA / RCP IMEDIATAMENTE (a vítima fica consciente mas sem conseguir respirar).', 'Chamar resgate com urgência máxima.'],
      fr: ['Pratiquer la VENTILATION ARTIFICIELLE / BOUCHE-À-BOUCHE IMMÉDIATEMENT dès l\'arrêt respiratoire et ne pas s\'arrêter (la victime est consciente mais totalement paralysée). Transport médicalisé d\'urgence.']
    },
    firstAidDonts: {
      es: ['NUNCA abandonar la respiración asistida (no existe antisuero; la vida depende de oxigenar los pulmones hasta que el hígado metabolice la tetrodotoxina en 12-24h).'],
      en: ['NEVER stop artificial respiration (there is no antivenom; survival is 100% dependent on artificial ventilation until toxin clears).'],
      pt: ['NUNCA parar a respiração artificial (não há antídoto, o oxigênio salva a vida).'],
      fr: ['NE JAMAIS arrêter la ventilation artificielle (aucun antivenin n\'existe, le corps élimine la toxine en 24h sous respirateur).']
    },
    antivenomWindow: {
      es: 'Soporte vital ventilatorio inmediato (no existe antisuero específico)',
      en: 'Immediate mechanical ventilation (no specific antivenom exists)',
      pt: 'Ventilação mecânica imediata (não há antídoto)',
      fr: 'Ventilation mécanique immédiate (pas d\'antivenin)'
    },
    regionalOccurrence: {
      es: 'Charcos de marea y arrecifes del Océano Pacífico e Índico (Australia, Filipinas, Japón, Indonesia)',
      en: 'Tide pools and shallow coral reefs across Indo-Pacific (Australia, Philippines, Japan, Indonesia)',
      pt: 'Poças de maré do Indo-Pacífico',
      fr: 'Mares résiduelles et récifs de l\'Indo-Pacifique'
    },
    dangerTag: {
      es: 'Tetrodotoxina (TTX Letal Bloqueadora de Canales de Sodio)',
      en: 'Deadly Tetrodotoxin (TTX Sodium Channel Blocker)',
      pt: 'Tetrodotoxina Letal (TTX)',
      fr: 'Tétrodotoxine Mortelle (TTX)'
    },
    emergencyCallRecommended: true
  },
  {
    id: 'fauna_conus',
    category: 'Marine',
    scientificName: 'Conus geographus / Conus textile',
    commonName: {
      es: 'Caracol Cono Geográfico (Caracol Asesino)',
      en: 'Geography Cone Snail',
      pt: 'Caracol-cone / Conus geographus',
      fr: 'Cône géographe'
    },
    riskLevel: 'CRITICAL',
    visualKeyPoints: {
      es: ['Concha cónica alargada con patrones marmóreos geométricos en tonos marrón y blanco, probóscide extensible capaz de disparar un arpón radular con veneno'],
      en: ['Beautiful patterned cone-shaped shell (brown/white mesh), extendable proboscis that fires a sharp harpoon-like radular tooth through gloves'],
      pt: ['Concha cônica estampada com arpão venenoso retrátil'],
      fr: ['Coquille conique marbrée capable de projeter un harpon venimeux']
    },
    characteristicSymptoms: {
      es: ['Pinchazo punzante inicial, entumecimiento peribucal, visión borrosa, parálisis neuromuscular descendente y fallo respiratorio en 30 minutos'],
      en: ['Sharp initial puncture, progressive numbness, blurred vision, descending flaccid paralysis, respiratory collapse within 30-60 minutes'],
      pt: ['Paralisia rápida e parada respiratória por conotoxinas'],
      fr: ['Engourdissement rapide et paralysie flasque généralisée']
    },
    firstAidDos: {
      es: ['Aplicar vendaje de presión e inmovilización (PIB).', 'Soporte ventilatorio de emergencia si cesa la respiración.', 'Traslado hospitalario con soporte vital.'],
      en: ['Apply Pressure Immobilization Bandage (PIB).', 'Prepare for rescue breathing and artificial ventilation.', 'Emergency hospital transfer.'],
      pt: ['Bandagem compressiva e suporte ventilatório imediato.'],
      fr: ['Bandage compressif et ventilation artificielle immédiate.']
    },
    firstAidDonts: {
      es: ['NUNCA recoger caracoles cónicos vivos con las manos desnudas o guardarlos en bolsillos del bañador.'],
      en: ['NEVER pick up live cone snails by hand or place in swimsuit pockets.'],
      pt: ['NUNCA pegar caracóis vivos na mão.'],
      fr: ['NE JAMAIS ramasser de cônes vivants à mains nues.']
    },
    antivenomWindow: {
      es: 'Soporte ventilatorio en UCI hospitalaria',
      en: 'ICU respiratory support (no antivenom)',
      pt: 'Suporte em UTI',
      fr: 'Assistance respiratoire en réanimation'
    },
    regionalOccurrence: {
      es: 'Arrecifes de coral del Indo-Pacífico y Mar Rojo',
      en: 'Indo-Pacific coral reefs and Red Sea',
      pt: 'Recifes do Indo-Pacífico',
      fr: 'Récifs de l\'Indo-Pacifique'
    },
    dangerTag: {
      es: 'Conotoxinas Múltiples Bloqueadoras Neuronales',
      en: 'Conotoxins (Neuronal Channel Blockers)',
      pt: 'Conotoxinas Paraliticas',
      fr: 'Conotoxines Neurobloquantes'
    },
    emergencyCallRecommended: true
  },

  // -------------------------------------------------------------
  // 5. PARASITES & OTHER TOXIC / INFECTIOUS FAUNA (Garrapatas, Anfibios y Vectores)
  // -------------------------------------------------------------
  {
    id: 'fauna_ixodida',
    category: 'Arachnid',
    scientificName: 'Ixodes scapularis / Amblyomma americanum',
    commonName: {
      es: 'Garrapata',
      en: 'Tick',
      pt: 'Carrapato (Carrapato-estrela)',
      fr: 'Tique'
    },
    riskLevel: 'MODERATE',
    visualKeyPoints: {
      es: ['Cuerpo ovalado aplanado adherido a la piel', 'Eritema migratorio en "ojo de buey" o diana concéntrica (signo de Borreliosis / Lyme)', 'Pequeño nódulo rojizo pruriginoso'],
      en: ['Small oval flat arachnid firmly attached to the epidermis', 'Classic "bullseye" concentric erythema migrans rash (Lyme disease hallmark)', 'Red itchy indurated papule'],
      pt: ['Pequeno ácaro fixado na pele', 'Mancha em formato de alvo (eritema migratório)', 'Pápula avermelhada com coceira'],
      fr: ['Petit acarien aplati ancré dans l\'épiderme', 'Érythème migrant caractéristique en cible ou œil de bœuf (maladie de Lyme)', 'Petite papule rouge']
    },
    characteristicSymptoms: {
      es: ['Picadura indolora inicial', 'Días después: erupción en círculos expansivos, fiebre, dolor articular, cansancio'],
      en: ['Painless initial attachment', 'Days to weeks later: expanding circular rash, flu-like symptoms, joint fatigue'],
      pt: ['Picada indolor inicial', 'Febre maculosa: febre alta súbita, dores no corpo, manchas vermelhas', 'Doença de Lyme: eritema expansivo'],
      fr: ['Piqûre indolore', 'Jours/semaines plus tard : éruption cutanée centrifuge, fatigue fébrile, arthralgies']
    },
    firstAidDos: {
      es: ['Extraer con pinzas finas sujetando la garrapata lo más cerca posible de la piel, tirando hacia arriba en línea recta constante (sin girar).', 'Desinfectar el área con alcohol o clorhexidina.', 'Guardar la garrapata en un frasco cerrado con fecha para análisis si surgen síntomas.', 'Consultar al médico para valorar profilaxis con Doxiciclina si estuvo adherida > 24h.'],
      en: ['Use fine-tipped tweezers to grasp tick as close to skin surface as possible, pulling straight up with steady even pressure.', 'Disinfect area thoroughly with antiseptic.', 'Save tick in a sealed container with date if symptoms develop.', 'Consult doctor for possible single-dose Doxycycline prophylaxis if attached > 24-36h.'],
      pt: ['Remover com pinça fina puxando reto rente à pele (não torcer).', 'Higienizar com álcool.', 'Procurar médico para avaliação de profilaxia (Rickettsia / Febre Maculosa).'],
      fr: ['Retirer avec un tire-tique ou une pince fine en tirant perpendiculairement sans écraser le corps.', 'Désinfecter soigneusement.', 'Surveiller la zone pendant 30 jours et consulter si cercle rouge.']
    },
    firstAidDonts: {
      es: ['NO quemar con fósforos ni aplicar vaselina o esmalte (hace que la garrapata regurgite bacterias en la sangre).', 'NO aplastar el abdomen de la garrapata al extraerla.'],
      en: ['DO NOT burn with matches, smother with petroleum jelly, or paint with nail polish (provokes bacterial regurgitation into bloodstream).', 'DO NOT crush tick body during removal.'],
      pt: ['NÃO queimar, passar óleo ou esmalte.', 'NÃO esmagar o corpo do carrapato.'],
      fr: ['NE PAS brûler, étouffer avec de l\'huile ou du vernis (provoque la régurgitation de bactéries).', 'NE PAS écraser le corps.']
    },
    antivenomWindow: {
      es: 'Tratamiento antibiótico temprano ante fiebre o erupción',
      en: 'Early antibiotic therapy if fever or rash develops',
      pt: 'Antibioticoterapia precoce',
      fr: 'Antibiothérapie précoce sur avis médical'
    },
    regionalOccurrence: {
      es: 'Bosques, pastos altos, zonas rurales de todo el mundo',
      en: 'Woodlands, tall grass, hiking trails worldwide',
      pt: 'Áreas de pastagem, capivaras, trilhas',
      fr: 'Forêts, herbes hautes, sentiers de randonnée'
    },
    dangerTag: {
      es: 'Vector de Borrelia burgdorferi & Rickettsia',
      en: 'Vector of Lyme Disease & Rickettsia',
      pt: 'Vetor de Febre Maculosa e Doença de Lyme',
      fr: 'Vecteur de la Borréliose de Lyme et Rickettsies'
    },
    emergencyCallRecommended: false
  },
  {
    id: 'fauna_phyllobates',
    category: 'Other',
    scientificName: 'Phyllobates terribilis',
    commonName: {
      es: 'Rana Dardo Dorada (Animal Más Tóxico del Planeta)',
      en: 'Golden Poison Frog',
      pt: 'Rã-dourada-venenosa',
      fr: 'Kokoï de Colombie / Grenouille dorée'
    },
    riskLevel: 'CRITICAL',
    visualKeyPoints: {
      es: ['Pequeña rana (5 cm) de color amarillo oro brillante, naranja metálico o verde menta, piel lisa y lustrosa cubierta de alcaloides tóxicos'],
      en: ['Small (5 cm) vibrant solid metallic golden-yellow or mint-green frog with slick poisonous skin secretion'],
      pt: ['Rã pequena amarelo-ouro brilhante com pele altamente tóxica'],
      fr: ['Petite grenouille jaune d\'or éclatante à la peau sécrétant un poison mortel']
    },
    characteristicSymptoms: {
      es: ['Absorción cutánea rápida al contacto con mucosas o piel erosionada: entumecimiento, arritmias cardíacas fatales y fibrilación ventricular en minutos'],
      en: ['Rapid transdermal or mucosal absorption: muscle paralysis, irreversible ventricular fibrillation and cardiac arrest in minutes (Batrachotoxin)'],
      pt: ['Paralisia muscular e fibrilação ventricular fatal em minutos'],
      fr: ['Fibrillation ventriculaire mortelle et paralysie musculaire rapide']
    },
    firstAidDos: {
      es: ['Lavar de INMEDIATO la piel con abundante agua y jabón si hubo contacto.', 'NO tocarse los ojos, boca o nariz.', 'Traslado urgente a unidad de cuidados intensivos.'],
      en: ['IMMEDIATELY wash contact area with soap and running water.', 'DO NOT touch face, eyes, or mouth.', 'Emergency ICU transport for antiarrhythmic management.'],
      pt: ['Lavar imediatamente a pele com água e sabão e não tocar os olhos.'],
      fr: ['Laver immédiatement à grande eau et au savon. Transfert en réanimation.']
    },
    firstAidDonts: {
      es: ['NUNCA tocar con manos desnudas ranas de colores brillantes en selvas tropicales.'],
      en: ['NEVER touch brightly colored wild rainforest frogs with bare hands.'],
      pt: ['NUNCA manusear anfíbios coloridos na mata.'],
      fr: ['NE JAMAIS toucher de grenouilles sauvages colorées à mains nues.']
    },
    antivenomWindow: {
      es: 'Soporte cardiovascular inmediato y antiarrítmicos',
      en: 'Immediate advanced cardiac life support',
      pt: 'Suporte cardiológico intensivo',
      fr: 'Réanimation cardiaque immédiate'
    },
    regionalOccurrence: {
      es: 'Selva húmeda tropical del Pacífico colombiano (departamento del Cauca)',
      en: 'Pacific rainforests of Colombia (Cauca department)',
      pt: 'Florestas tropicais da Colômbia',
      fr: 'Forêt tropicale humide de Colombie'
    },
    dangerTag: {
      es: 'Batracotoxina (Cardiotoxina Irreversible)',
      en: 'Batrachotoxin (Irreversible Sodium Channel Activator)',
      pt: 'Batracotoxina Mortal',
      fr: 'Batrachotoxine Cardiotoxique Mortelle'
    },
    emergencyCallRecommended: true
  },
  {
    id: 'fauna_rabies_bat',
    category: 'Other',
    scientificName: 'Desmodus rotundus / Chiroptera (Murciélagos)',
    commonName: {
      es: 'Murciélago / Quiróptero (Riesgo de Rabia)',
      en: 'Bat (Rabies Risk Exposure)',
      pt: 'Morcego (Risco de Raiva)',
      fr: 'Chauve-souris (Risque Rabique)'
    },
    riskLevel: 'CRITICAL',
    visualKeyPoints: {
      es: ['Mordeduras milimétricas diminutas que pueden pasar desapercibidas al dormir, pequeños orificios punzantes con escaso sangrado'],
      en: ['Tiny micro-punctures often painless and unnoticed during sleep, minimal local bleeding'],
      pt: ['Pequenas marcas puntiformes quase imperceptíveis'],
      fr: ['Micro-morsures presque invisibles pouvant survenir pendant le sommeil']
    },
    characteristicSymptoms: {
      es: ['Periodo de incubación silencioso (semanas a meses). Al aparecer síntomas neurológicos (hidrofobia, confusión, parálisis), la letalidad de la rabia es del 99.9%'],
      en: ['Silent incubation period (weeks to months). Once clinical neurological symptoms appear (hydrophobia, agitation, paralysis), rabies is virtually 100% fatal'],
      pt: ['Incubação silenciosa; uma vez iniciados os sintomas de raiva, a letalidade é de quase 100%'],
      fr: ['Incubation silencieuse. Dès l\'apparition des symptômes rabiques (hydrophobie, encéphalite), la létalité est de 100%']
    },
    firstAidDos: {
      es: ['Lavar la herida INMEDIATAMENTE durante 15 minutos con agua corriente abundante y jabón o solución yodada.', 'Acudir DE INMEDIATO al centro antirrábico u hospital para recibir la Vacuna Antirrábica Post-Exposición (PEP) e Inmunoglobulina Antirrábica Humana ANTES de que aparezcan síntomas.'],
      en: ['IMMEDIATELY wash bite/scratch thoroughly with soap and running water for 15 minutes.', 'Seek medical attention IMMEDIATELY for Post-Exposure Prophylaxis (PEP) rabies vaccine series and Rabies Immune Globulin (RIG) before any symptoms develop.'],
      pt: ['Lavar IMEDIATAMENTE por 15 minutos com água e sabão e procurar centro de saúde para esquema de vacina antirrábica e soro.'],
      fr: ['Nettoyer IMMÉDIATEMENT à grande eau et au savon pendant 15 minutes. Consulter d\'urgence un centre antirabique pour protocole vaccinal post-exposition et immunoglobulines.']
    },
    firstAidDonts: {
      es: ['NUNCA posponer la vacunación antirrábica.', 'NO suturar la herida inmediatamente salvo indicación médica.'],
      en: ['DO NOT delay rabies PEP vaccination under any circumstance.', 'DO NOT suture wound immediately.'],
      pt: ['NUNCA adiar a vacinação antirrábica.'],
      fr: ['NE JAMAIS reporter la vaccination antirabique post-exposition.']
    },
    antivenomWindow: {
      es: 'Profilaxis Post-Exposición (PEP) en las primeras 24-48 horas tras el contacto',
      en: 'Rabies Post-Exposure Prophylaxis (PEP) within 24-48 hours',
      pt: 'Profilaxia pós-exposição nas primeiras 24-48 horas',
      fr: 'Prophylaxie post-exposition dans les 24 à 48 heures'
    },
    regionalOccurrence: {
      es: 'Mundial (cuevas, áticos, techos, áreas rurales y urbanas)',
      en: 'Worldwide (caves, attics, roofs, rural and urban areas)',
      pt: 'Mundial (cavernas, sótãos, árvores)',
      fr: 'Mondiale'
    },
    dangerTag: {
      es: 'Virus de la Rabia (Lyssavirus Neurotrópico)',
      en: 'Rabies Virus (Lethal Neurotropic Lyssavirus)',
      pt: 'Vírus da Raiva Humana',
      fr: 'Virus Rabique (Lyssavirus Mortel)'
    },
    emergencyCallRecommended: true
  },
  // -------------------------------------------------------------
  // 6. GLOBAL DANGEROUS MARINE SPECIES (Fauna Marina Letal)
  // -------------------------------------------------------------
  {
    id: 'fauna_chironex',
    category: 'Marine',
    scientificName: 'Chironex fleckeri',
    commonName: {
      es: 'Avispa de Mar / Cubomedusa Australiana',
      en: 'Sea Wasp / Box Jellyfish',
      pt: 'Vespa-do-mar / Cubomedusa',
      fr: 'Guêpe de mer / Cuboméduse d\'Australie'
    },
    riskLevel: 'CRITICAL',
    visualKeyPoints: {
      es: ['Campana cúbica translúcida de hasta 30 cm con hasta 60 tentáculos de 3 metros', 'Marcas lineales en látigo con bandas eritematosas y ampollas escalonadas'],
      en: ['Large box-shaped translucent bell with up to 60 tentacles extending 3 meters', 'Whiplash-like laddered red tentacle prints on skin with instantaneous excruciating pain'],
      pt: ['Corpo cúbico transparente com longos tentáculos', 'Marcas lineares em chicotada na pele com dor extrema'],
      fr: ['Ombrelle cubique translucide avec longs tentacules', 'Marques de flagellation cutanée violacée en échelle']
    },
    characteristicSymptoms: {
      es: ['Dolor abrasivo intolerable inmediato, colapso cardiovascular y paro cardíaco en menos de 2 a 5 minutos por nematocistos masivos'],
      en: ['Instant unbearable pain, rapid cardiovascular collapse, and cardiac arrest in as little as 2 to 5 minutes'],
      pt: ['Dor intolerável imediata, choque cardiogênico e parada cardíaca em minutos'],
      fr: ['Douleur intolérable foudroyante, choc cardiogénique et arrêt cardiaque en 2 à 5 minutes']
    },
    firstAidDos: {
      es: ['Verter VINAGRE común (ácido acético al 4-6%) de manera continua sobre los tentáculos adheridos durante al menos 30 segundos para inactivar nematocistos no disparados.', 'Si el paciente colapsa, iniciar RCP de inmediato.', 'Llamar al rescate médico con urgencia máxima.'],
      en: ['Flood area continuously with household VINEGAR (4-6% acetic acid) for at least 30 seconds to disarm unfired nematocysts.', 'If patient is unresponsive, start CPR immediately.', 'Urgent emergency call for Box Jellyfish antivenom.'],
      pt: ['Aplicar VINAGRE no local por pelo menos 30 segundos.', 'Iniciar RCP imediatamente se houver parada cardiorrespiratória.', 'Chamar resgate urgente.'],
      fr: ['Verser du VINAIGRE ménager pendant 30 secondes pour neutraliser les nématocystes.', 'Débuter la RCP immédiatement si inconscience.', 'Appeler les secours d\'urgence.']
    },
    firstAidDonts: {
      es: ['NUNCA usar agua dulce, alcohol, amoníaco ni frotar con arena o toalla (dispara masivamente las toxinas).', 'NO intentar retirar tentáculos con las manos desnudas.'],
      en: ['NEVER use fresh water, alcohol, ammonia, or rub with sand/towels (triggers massive venom discharge).', 'DO NOT remove tentacles with bare fingers.'],
      pt: ['NUNCA lavar com água doce ou esfregar a pele com toalha ou areia.'],
      fr: ['NE JAMAIS rincer à l\'eau douce, à l\'alcool ou frotter avec du sable.']
    },
    antivenomWindow: {
      es: 'Inmediata en soporte hospitalario (Antiveneno CSL para Chironex)',
      en: 'Immediate hospital administration (CSL Box Jellyfish Antivenom)',
      pt: 'Imediata em suporte hospitalar',
      fr: 'Immédiate en milieu hospitalier'
    },
    regionalOccurrence: {
      es: 'Océano Indo-Pacífico, Norte de Australia, Sudeste Asiático (aguas costeras cálidas)',
      en: 'Indo-Pacific, Northern Australia, Southeast Asia (warm shallow coastal waters)',
      pt: 'Indo-Pacífico e costa da Austrália',
      fr: 'Indo-Pacifique et Nord de l\'Australie'
    },
    dangerTag: {
      es: 'Cardiotoxina & Porotoxina Fulminante',
      en: 'Cardiotoxic & Porogenic Lethal Toxin',
      pt: 'Cardiotoxina Fulminante',
      fr: 'Cardiotoxine et Porotoxine Foudroyante'
    },
    emergencyCallRecommended: true
  },
  {
    id: 'fauna_synanceia',
    category: 'Marine',
    scientificName: 'Synanceia verrucosa / Synanceia horrida',
    commonName: {
      es: 'Pez Piedra (El pez más venenoso del mundo)',
      en: 'Stonefish (World\'s most venomous fish)',
      pt: 'Peixe-pedra',
      fr: 'Poisson-pierre'
    },
    riskLevel: 'CRITICAL',
    visualKeyPoints: {
      es: ['Camuflaje perfecto como roca o coral, 13 espinas dorsales rígidas capaces de atravesar suelas de calzado de goma', 'Puntura profunda al pisarlo en fondos arenosos o arrecifes'],
      en: ['Master camouflage resembling encrusted coral/rock, 13 stout dorsal spines able to pierce rubber sandals/fins', 'Deep puncture when stepped on in sandy shallows or coral reefs'],
      pt: ['Camuflagem idêntica a pedras ou corais, espinhos dorsais afiados'],
      fr: ['Camouflage parfait imitant un rocher, 13 épines dorsales rigides']
    },
    characteristicSymptoms: {
      es: ['Dolor agónico fulgurante que puede provocar desmayos inmediatos, edema masivo que compromete el miembro, necrosis local, hipotensión y shock'],
      en: ['Excruciating, agonizing pain causing loss of consciousness, massive swelling spreading along limb, tissue necrosis, hypotension and shock (Verrucotoxin)'],
      pt: ['Dor excruciante instantânea com inchaço grave e risco de necrose'],
      fr: ['Douleur agonisante instantanée, œdème massif, nécrose et état de choc']
    },
    firstAidDos: {
      es: ['Inmersión INMEDIATA de la extremidad en AGUA CALIENTE tolerable (42°C a 45°C) durante 30 a 90 minutos: el calor desnaturaliza las toxinas proteicas termolábiles de las espinas.', 'Retirar con pinzas fragmentos visibles de espina sin comprimir el tejido.', 'Traslado urgente a urgencias para analgesia mayor y suero anti-pez piedra.'],
      en: ['IMMEDIATELY immerse affected area in HOT WATER (42°C-45°C / 110°F-113°F, as hot as tolerably safe) for 30-90 minutes (heat inactivates the heat-labile protein toxin).', 'Carefully remove visible spine sheath fragments with tweezers.', 'Emergency transport for Stonefish antivenom and wound exploration.'],
      pt: ['Imergir o membro em ÁGUA QUENTE suportável (42°C a 45°C) por 30 a 90 minutos para inativar a toxina termolábil.', 'Buscar socorro médico imediato.'],
      fr: ['Immerger IMMÉDIATEMENT la zone dans de l\'EAU CHAUDE (42°C-45°C) pendant 30 à 90 minutes (toxine thermolabile).', 'Transférer d\'urgence à l\'hôpital pour antivenin.']
    },
    firstAidDonts: {
      es: ['NO aplicar hielo ni frío (aumenta la fijación de la toxina y agrava el dolor).', 'NO hacer incisiones ni torniquetes.'],
      en: ['DO NOT apply ice or cold packs (heat is required to denature toxin).', 'DO NOT cut or tourniquet.'],
      pt: ['NÃO aplicar gelo.', 'NÃO fazer torniquetes.'],
      fr: ['NE PAS appliquer de glace.', 'NE PAS poser de garrot.']
    },
    antivenomWindow: {
      es: 'Primeras 2 a 6 horas (Antiveneno CSL Stonefish)',
      en: 'First 2 to 6 hours (CSL Stonefish Antivenom)',
      pt: 'Primeiras 2 a 6 horas',
      fr: 'Premières 2 à 6 heures'
    },
    regionalOccurrence: {
      es: 'Océanos Índico y Pacífico, Mar Rojo, Gran Barrera de Coral',
      en: 'Indo-Pacific, Red Sea, Great Barrier Reef (coastal shallows, reefs)',
      pt: 'Regiões tropicais do Indo-Pacífico e corais',
      fr: 'Océan Indien et Pacifique, Mer Rouge, récifs coralliens'
    },
    dangerTag: {
      es: 'Verrucotoxina (Cardiotoxina Termolábil Letal)',
      en: 'Verrucotoxin (Heat-Labile Lethal Cardiotoxin)',
      pt: 'Verrucotoxina Letal',
      fr: 'Verrucotoxine Cardiotoxique Thermolabile'
    },
    emergencyCallRecommended: true
  },
  {
    id: 'fauna_hapalochlaena',
    category: 'Marine',
    scientificName: 'Hapalochlaena lunulata / Hapalochlaena maculosa',
    commonName: {
      es: 'Pulpo de Anillos Azules',
      en: 'Blue-Ringed Octopus',
      pt: 'Polvo-de-anéis-azuis',
      fr: 'Pieuvre à anneaux bleus'
    },
    riskLevel: 'CRITICAL',
    visualKeyPoints: {
      es: ['Pequeño cefalópodo del tamaño de una pelota de golf (10-20 cm) que muestra intensos anillos azul iridiscente brillante al sentirse amenazado', 'Pico diminuto con mordedura indolora o casi imperceptible'],
      en: ['Small golf ball-sized octopus (10-20cm) displaying brilliant iridescent glowing electric blue rings when agitated', 'Tiny parrot-like beak with virtually painless bite'],
      pt: ['Polvo pequeno que exibe anéis azuis brilhantes quando estressado', 'Mordedura quase indolor'],
      fr: ['Petite pieuvre de la taille d\'une balle de golf avec anneaux bleu électrique scintillants', 'Morsure indolore']
    },
    characteristicSymptoms: {
      es: ['Entumecimiento peribucal y ceguera transitoria en minutos, parálisis muscular motora flácida completa y asfixia por parálisis diafragmática, manteniendo la conciencia intacta (Tetrodotoxina)'],
      en: ['Numbness around mouth, rapid flaccid muscle paralysis, inability to breathe while remaining fully conscious (Tetrodotoxin block of sodium channels)'],
      pt: ['Dormência facial rápida, paralisia respiratória e motora com consciência preservada'],
      fr: ['Paresthésies péri-buccales, paralysie musculaire flasque et arrêt respiratoire en pleine conscience']
    },
    firstAidDos: {
      es: ['Iniciar VENTILACIÓN ASISTIDA o boca a boca INMEDIATO si el paciente deja de respirar (¡esto salva la vida!).', 'Aplicar vendaje compresivo elástico de presión e inmovilización (PIB) en la extremidad.', 'Mantener el soporte ventilatorio manual hasta llegar a un hospital con ventilador mecánico.'],
      en: ['Provide IMMEDIATE ARTIFICIAL RESPIRATION / mouth-to-mask breathing if breathing fails (critical life-saving step!).', 'Apply Pressure Immobilization Bandage (PIB) to bite limb.', 'Continue continuous assisted ventilation until full mechanical ICU ventilator is connected.'],
      pt: ['Realizar VENTILAÇÃO ARTIFICIAL imediata se parar de respirar.', 'Aplicar bandagem compressiva no membro.', 'Manter ventilação até intubação em UTI.'],
      fr: ['Pratiquer une VENTILATION ARTIFICIELLE immédiate dès les premiers signes d\'asphyxie.', 'Bandage compressif d\'immobilisation (PIB).', 'Ventilation continue jusqu\'à intubation en réanimation.']
    },
    firstAidDonts: {
      es: ['NO abandonar las respiraciones de rescate: la toxina no tiene antídoto específico pero se metaboliza en 24h si se mantiene la respiración artificial.', 'NO retirar el vendaje de presión.'],
      en: ['DO NOT stop artificial breathing: there is no antivenom, but patient survives 100% if breathing is maintained mechanically for 24-48 hours until TTX clears.', 'DO NOT release PIB.'],
      pt: ['NUNCA parar a respiração artificial.'],
      fr: ['NE JAMAIS interrompre la ventilation assistée (la toxine s\'élimine en 24-48h).']
    },
    antivenomWindow: {
      es: 'Soporte vital y ventilación mecánica en UCI (sin antídoto químico)',
      en: 'Supportive mechanical ICU ventilation (no direct antivenom available)',
      pt: 'Suporte ventilatório intensivo em UTI',
      fr: 'Ventilation mécanique en réanimation'
    },
    regionalOccurrence: {
      es: 'Aguas costeras de Australia, Indonesia, Filipinas y Japón (pozas de marea, arrecifes)',
      en: 'Tide pools and reefs across Australia, Indonesia, Philippines, and Japan',
      pt: 'Austrália e Sudeste Asiático (piscinas naturais de maré)',
      fr: 'Récifs et cuvettes de marée d\'Australie et du Pacifique occidental'
    },
    dangerTag: {
      es: 'Tetrodotoxina (Paralizante Neurotóxico Puro)',
      en: 'Tetrodotoxin (Potent Voltage-Gated Sodium Channel Blocker)',
      pt: 'Tetrodotoxina Paralisante',
      fr: 'Tétrodotoxine Paralysante Mortelle'
    },
    emergencyCallRecommended: true
  },
  {
    id: 'fauna_conus',
    category: 'Marine',
    scientificName: 'Conus geographus / Conus textile',
    commonName: {
      es: 'Caracol Cono Geográfico',
      en: 'Geography Cone Snail / Cigarette Snail',
      pt: 'Caracol-cone-geográfico',
      fr: 'Cône géographique'
    },
    riskLevel: 'CRITICAL',
    visualKeyPoints: {
      es: ['Concha cónica alargada con hermosos patrones marrones y blancos, rádula modificada en arpón venenoso extensible'],
      en: ['Intricately patterned cone-shaped shell (brown/tan lattice), harpoon-like proboscis that shoots from either end'],
      pt: ['Concha cônica com padrões geométricos castanhos e arpão venenoso retrátil'],
      fr: ['Coquille conique aux motifs bruns/dorés, dard-harpon venimeux extensible']
    },
    characteristicSymptoms: {
      es: ['Pinchazo agudo como aguja, entumecimiento ascendente rápido, pérdida de visión y parálisis respiratoria completa en minutos (Conotoxinas)'],
      en: ['Sharp needle prick sensation, rapid numbness, double vision, and complete respiratory muscle paralysis'],
      pt: ['Picada como agulhada, perda de coordenação e falência respiratória'],
      fr: ['Piqûre aiguë, engourdissement ascendant, vision floue et paralysie respiratoire']
    },
    firstAidDos: {
      es: ['Aplicar vendaje de presión e inmovilización (PIB) firme a lo largo del miembro.', 'Monitorear la vía aérea y ventilar si cesa la respiración.', 'Traslado urgente a cuidados intensivos.'],
      en: ['Apply firm Pressure Immobilization Bandage (PIB) and splint.', 'Prepare for rescue breathing/CPR if respiratory failure begins.', 'Urgent emergency transport to ICU.'],
      pt: ['Bandagem de pressão no membro e suporte respiratório imediato.', 'Chamar resgate.'],
      fr: ['Bandage compressif (PIB) et ventilation assistée d\'urgence. Transfert en réanimation.']
    },
    firstAidDonts: {
      es: ['NUNCA recoger conchas cónicas vivas en el mar ni guardarlas en bolsillos o trajes de baño.'],
      en: ['NEVER pick up live cone snails or place them in wetsuit pockets (harpoon easily pierces fabric).'],
      pt: ['NUNCA coletar caracóis-cone vivos na praia ou mergulho.'],
      fr: ['NE JAMAIS ramasser de cônes vivants à la main ou dans une poche de combinaison.']
    },
    antivenomWindow: {
      es: 'Soporte respiratorio artificial intensivo',
      en: 'Advanced airway support & mechanical ventilation in ICU',
      pt: 'Ventilação mecânica intensiva',
      fr: 'Ventilation artificielle en soins intensifs'
    },
    regionalOccurrence: {
      es: 'Océanos Índico y Pacífico, Mar Rojo, arrecifes de coral tropicales',
      en: 'Indo-Pacific and Red Sea tropical coral reefs',
      pt: 'Indo-Pacífico e corais tropicais',
      fr: 'Indo-Pacifique tropical et récifs'
    },
    dangerTag: {
      es: 'Conotoxinas Múltiples (Neurobloqueo Fulminante)',
      en: 'Conotoxins (Multi-Target Ion Channel Blockers)',
      pt: 'Conotoxinas Letais',
      fr: 'Conotoxines Hautement Létales'
    },
    emergencyCallRecommended: true
  },
  {
    id: 'fauna_dasyatis',
    category: 'Marine',
    scientificName: 'Dasyatis / Myliobatidae / Potamotrygon (Rayas Marinas y de Río)',
    commonName: {
      es: 'Raya Marina / Raya de Agua Dulce',
      en: 'Stingray / Freshwater River Ray',
      pt: 'Arraia / Raia-do-mar e Arraia-de-rio',
      fr: 'Raie pastenague / Raie venimeuse'
    },
    riskLevel: 'HIGH',
    visualKeyPoints: {
      es: ['Cuerpo aplanado discoidal o romboide semienterrado en la arena, cola larga con una o más púas aserradas retroversas cubiertas de tegumento venenoso', 'Herida punzocortante desgarrada sangrante'],
      en: ['Flat disc-shaped body camouflaged under sand, whiplike tail with one or more serrated venomous barbs', 'Deep ragged laceration with intense bleeding'],
      pt: ['Corpo achatado na areia com ferrão serrilhado na cauda', 'Ferimento lacerante com dor lancinante'],
      fr: ['Corps aplati enfoui dans le sable, aiguillon barbelé venimeux sur la queue']
    },
    characteristicSymptoms: {
      es: ['Dolor lacerante extremadamente agudo que empeora en los primeros 90 minutos, inflamación violenta, riesgo de infección bacteriana acuática severa (Vibrio vulnificus / Aeromonas)'],
      en: ['Excruciating throbbing pain peaking at 60-90 minutes, marked local edema, severe risk of secondary waterborne bacterial infection (Vibrio/Aeromonas)'],
      pt: ['Dor pulsátil intensa com risco alto de infecção bacteriana secundária'],
      fr: ['Douleur pulsatile intense, œdème important et risque d\'infection bactérienne sévère']
    },
    firstAidDos: {
      es: ['Inmersión INMEDIATA en AGUA CALIENTE tolerable (42°C-45°C) durante 30-90 minutos para inactivar la proteína tóxica termolábil.', 'Lavar copiosamente con solución salina estéril o agua limpia con jabón.', 'Acudir a urgencias para descartar fragmentos de púa retenidos (radiografía) y profilaxis antitetánica/antibiótica.'],
      en: ['IMMEDIATELY immerse wound in HOT WATER (42°C-45°C / 110°F-113°F, as hot as tolerated without scalding) for 30-90 minutes (denatures protein toxin).', 'Irrigate copiously with clean water or saline.', 'Seek medical evaluation for X-ray (retained barb fragments), tetanus booster, and aquatic antibiotic coverage.'],
      pt: ['Imergir em ÁGUA QUENTE suportável por 30 a 90 minutos para inativar a toxina.', 'Lavar bem o ferimento e procurar posto médico.'],
      fr: ['Immerger dans de l\'EAU CHAUDE (42°C-45°C) pendant 30 à 90 minutes.', 'Nettoyer abondamment et consulter pour contrôle radiologique du dard et antibiotiques.']
    },
    firstAidDonts: {
      es: ['NUNCA arrancar a la fuerza una púa clavada en tórax o abdomen (requiere extracción quirúrgica controlada).', 'NO usar hielo.'],
      en: ['DO NOT forcefully yank out a barb lodged in chest, neck, or abdomen (requires surgical operating room extraction).', 'DO NOT apply ice.'],
      pt: ['NÃO puxar ferrões cravados no tronco ou abdome sem equipe cirúrgica.'],
      fr: ['NE JAMAIS retirer de force un aiguillon fiché dans le thorax ou l\'abdomen.']
    },
    antivenomWindow: {
      es: 'Tratamiento térmico inmediato + antibióticos y limpieza quirúrgica',
      en: 'Immediate heat therapy + wound debridement and antibiotics',
      pt: 'Termoterapia imediata e desbridamento médico',
      fr: 'Thermothérapie immédiate et soins chirurgicaux'
    },
    regionalOccurrence: {
      es: 'Costas de mares templados y tropicales del mundo, y ríos de Sudamérica (Amazonas, Paraná)',
      en: 'Worldwide coastal seas and South American freshwater rivers (Amazon, Paraná)',
      pt: 'Litoral brasileiro e bacias dos rios Amazonas e Paraná',
      fr: 'Mers côtières mondiales et fleuves tropicaux'
    },
    dangerTag: {
      es: 'Toxina Termolábil & Trauma Lacerante con Riesgo Séptico',
      en: 'Heat-Labile Protein Toxin & High Septic Infection Risk',
      pt: 'Toxina Termolábil e Trauma Lacerante',
      fr: 'Toxine Thermolabile et Risque Infectieux Majeur'
    },
    emergencyCallRecommended: true
  },
  // -------------------------------------------------------------
  // 7. HIGHLY DANGEROUS REPTILES (Serpientes y Lagartos Letales)
  // -------------------------------------------------------------
  {
    id: 'fauna_taipan',
    category: 'Reptile',
    scientificName: 'Oxyuranus microlepidotus / Oxyuranus scutellatus',
    commonName: {
      es: 'Taipán del Interior (La serpiente más venenosa del mundo)',
      en: 'Inland Taipan / Coastal Taipan',
      pt: 'Taipan-do-interior',
      fr: 'Taïpan du désert / Taïpan côtier'
    },
    riskLevel: 'CRITICAL',
    visualKeyPoints: {
      es: ['Serpiente alargada de 1.8 a 2.5 metros con cabeza alargada, color estacional pardo oscuro en invierno y amarillento/aceitunado en verano', 'Dos colmillos proteroglifos anteriores con inoculación profunda'],
      en: ['Large slender 1.8-2.5m snake with seasonal color shifts (dark brown in winter, lighter olive in summer)', 'Front fixed fangs with massive venom delivery'],
      pt: ['Serpente longa de 2 metros com corpo marrom-oliva e cabeça afilada'],
      fr: ['Serpent élancé de 1,8 à 2,5 m, robe variant du brun foncé à l\'olive selon la saison']
    },
    characteristicSymptoms: {
      es: ['Parálisis flácida respiratoria rápida por paradoxina, incoagulabilidad sanguínea absoluta con hemorragias internas masivas y rabdomiólisis (destrucción muscular)'],
      en: ['Rapid flaccid neuroparalysis (Paradoxin), profound consumptive coagulopathy (massive internal bleeding), and myolysis/kidney failure'],
      pt: ['Paralisia respiratória rápida, coagulopatia grave e falência renal'],
      fr: ['Neuroparalysie respiratoire foudroyante, incoagulabilité sanguine totale et rhabdomyolyse']
    },
    firstAidDos: {
      es: ['Aplicar técnica de PRESIÓN-INMOVILIZACIÓN (PIB): vendar firmemente toda la extremidad con venda elástica ancha e inmovilizar con férula rígida.', 'Mantener al paciente en reposo absoluto sin caminar.', 'Activar rescate de evacuación aérea inmediata para antiveneno Taipan CSL.'],
      en: ['Apply firm Pressure Immobilization Bandage (PIB) wrapping the entire limb from distal to proximal and splint.', 'Strict complete physical rest (no walking or moving).', 'Emergency helicopter evacuation for specific Taipan antivenom.'],
      pt: ['Bandagem elástica compressiva ao longo de todo o membro (PIB) e imobilização.', 'Repouso absoluto e transporte aéreo com soro específico.'],
      fr: ['Poser un bandage compressif élastique sur tout le membre (technique PIB) et immobiliser avec une attelle.', 'Repos absolu et évacuation d\'urgence pour sérum antivenimeux.']
    },
    firstAidDonts: {
      es: ['NUNCA quitar la venda de presión antes de estar en el hospital con el antiveneno infundiéndose.', 'PROHIBIDO torniquete arterial, incisiones o succión.'],
      en: ['DO NOT remove the pressure bandage until patient is in an emergency facility with antivenom prepared.', 'DO NOT apply arterial tourniquets, cut, or suck.'],
      pt: ['NÃO remover a bandagem compressiva antes do hospital.', 'NÃO cortar nem fazer torniquete.'],
      fr: ['NE PAS retirer le bandage compressif avant d\'être en salle de réanimation avec l\'antivenin prêt.']
    },
    antivenomWindow: {
      es: 'Crítica (< 1 a 2 horas tras la mordedura)',
      en: 'Critical (< 1 to 2 hours post-bite)',
      pt: 'Crítica (< 1 a 2 horas)',
      fr: 'Urgence absolue (< 1 à 2 heures)'
    },
    regionalOccurrence: {
      es: 'Australia (zonas áridas del interior de Queensland y Australia Meridional)',
      en: 'Arid interior channel country of Australia (Queensland, South Australia)',
      pt: 'Austrália interior árida',
      fr: 'Régions arides d\'Australie centrale'
    },
    dangerTag: {
      es: 'Paradoxina & Taipoxina (El Veneno Más Potente en Tierra)',
      en: 'Paradoxin & Taipoxin (Most Potent Terrestrial Snake Venom)',
      pt: 'Taipoxina Neurotóxica Fatal',
      fr: 'Paradoxine et Taïpoxine Extrêmement Toxiques'
    },
    emergencyCallRecommended: true
  },
  {
    id: 'fauna_black_mamba',
    category: 'Reptile',
    scientificName: 'Dendroaspis polylepis',
    commonName: {
      es: 'Mamba Negra',
      en: 'Black Mamba',
      pt: 'Mamba-negra',
      fr: 'Mamba noir'
    },
    riskLevel: 'CRITICAL',
    visualKeyPoints: {
      es: ['Serpiente muy rápida de 2.5 a 4 metros, color gris metálico o marrón oliva (el interior de la boca es de color negro tinta azabache)', 'Postura defensiva levantando un tercio del cuerpo y abriendo la boca negra'],
      en: ['Long slender 2.5-4m snake, metallic gray/brownish body, inky jet-black interior of the mouth displayed during threat display', 'Strikes repeatedly with great speed'],
      pt: ['Serpente longa de até 4 metros com interior da boca negro como tinta'],
      fr: ['Grand serpent rapide de 2,5 à 4 m, robe grisâtre/olive, intérieur de la gueule noir d\'encre caractéristique']
    },
    characteristicSymptoms: {
      es: ['Sabor metálico en la boca, ptosis palpebral (caída de párpados), disartria, parálisis respiratoria completa y colapso cardiovascular en 20 a 45 minutos (Dendrotoxinas)'],
      en: ['Metallic taste, tingling, drooping eyelids (ptosis), slurred speech, rapid respiratory arrest, and cardiotoxicity in 20-45 minutes (Dendrotoxins / Calciseptine)'],
      pt: ['Ptose palpebral rápida, salivação, paralisia respiratória em menos de 1 hora'],
      fr: ['Goût métallique, ptosis, paralysie respiratoire fulgurante et arrêt cardiaque en moins d\'une heure']
    },
    firstAidDos: {
      es: ['Aplicar vendaje de PRESIÓN-INMOVILIZACIÓN (PIB) con firmeza e inmovilizar la extremidad.', 'Mantener al paciente inmóvil y tranquilo.', 'Prepararse para dar ventilación boca a mascarilla.', 'Traslado urgente al hospital más cercano con antiveneno polivalente sudafricano (SAIMR).'],
      en: ['Apply firm Pressure Immobilization Bandage (PIB) and splint.', 'Strict immobility and psychological reassurance.', 'Be ready to deliver rescue ventilations.', 'Urgent ambulance transport for SAIMR polyvalent antivenom.'],
      pt: ['Bandagem compressiva PIB no membro.', 'Manter o paciente deitado e calmo.', 'Transporte de emergência com suporte ventilatório.'],
      fr: ['Bandage compressif d\'immobilisation (PIB).', 'Immobilité stricte et surveillance respiratoire.', 'Transfert d\'urgence avec antivenin polyvalent SAIMR.']
    },
    firstAidDonts: {
      es: ['PROHIBIDO torniquetes arteriales apretados que corten la circulación distal.', 'NO hacer incisiones ni succionar el veneno.'],
      en: ['DO NOT apply arterial tourniquets.', 'DO NOT cut, suction, or burn.'],
      pt: ['NÃO fazer torniquete arterial.', 'NÃO cortar.'],
      fr: ['NE PAS poser de garrot artériel.', 'NE PAS inciser.']
    },
    antivenomWindow: {
      es: 'Extremadamente urgente (< 30 a 60 minutos)',
      en: 'Extremely critical (< 30 to 60 minutes)',
      pt: 'Urgência máxima (< 30 a 60 minutos)',
      fr: 'Urgence vitale immédiate (< 30 à 60 minutes)'
    },
    regionalOccurrence: {
      es: 'África Subsahariana (sabanas, colinas rocosas, bosques abiertos)',
      en: 'Sub-Saharan Africa (savannas, rocky hills, open woodlands)',
      pt: 'África Subsaariana (savanas e matas)',
      fr: 'Afrique subsaharienne (savanes, collines rocheuses)'
    },
    dangerTag: {
      es: 'Dendrotoxinas & Cardiotoxinas de Acción Fulminante',
      en: 'Dendrotoxins & Rapid Neuro-Cardiotoxic Cocktails',
      pt: 'Dendrotoxina e Cardiotoxina Fulminante',
      fr: 'Dendrotoxines et Cardiotoxines Foudroyantes'
    },
    emergencyCallRecommended: true
  },
  {
    id: 'fauna_king_cobra',
    category: 'Reptile',
    scientificName: 'Ophiophagus hannah / Naja spp.',
    commonName: {
      es: 'Cobra Real / Cobra Escupidora',
      en: 'King Cobra / Spitting Cobra',
      pt: 'Cobra-real / Naja-cuspideira',
      fr: 'Cobra royal / Cobra cracheur'
    },
    riskLevel: 'CRITICAL',
    visualKeyPoints: {
      es: ['Serpiente venenosa más larga del mundo (hasta 5.5 m), despliega una capucha ancha en el cuello y emite un silbido gutural profundo', 'Las cobras escupidoras pueden proyectar chorros de veneno a los ojos hasta 2-3 metros de distancia'],
      en: ['World\'s longest venomous snake (up to 5.5m), expands broad neck hood and emits a deep growl-like hiss', 'Spitting cobras can spray venom accurately into eyes up to 2-3 meters away'],
      pt: ['Capelo largo no pescoço e postura ereta; espécies cuspideiras lançam veneno nos olhos'],
      fr: ['Plus grand serpent venimeux (jusqu\'à 5,5 m), coiffe étalée et sifflement sourd. Les cobras cracheurs projettent le venin à 2-3 mètres']
    },
    characteristicSymptoms: {
      es: ['Mordedura: parálisis respiratoria rápida, ptosis, coma y paro cardíaco por gran volumen de veneno. Envenenamiento ocular (escupido): dolor ocular quemante agudo, edema conjuntival y ceguera corneal permanente si no se lava'],
      en: ['Bite: rapid neuroparalytic respiratory failure and cardiac arrest due to massive venom yield. Ocular venom spray: severe chemical burning, corneal ulceration, and potential blindness'],
      pt: ['Mordida: paralisia respiratória rápida. Veneno nos olhos: queimação severa e risco de cegueira'],
      fr: ['Morsure : paralysie respiratoire rapide et arrêt cardiaque. Projection oculaire : brûlure chimique et cécité cornéenne']
    },
    firstAidDos: {
      es: ['Si el veneno fue escupido a los ojos: LAVAR DE INMEDIATO con abundante agua corriente, solución salina o leche durante al menos 15-20 minutos continuos sin frotar.', 'Si hubo mordedura: Vendaje de presión e inmovilización (PIB), reposo absoluto y traslado urgente a urgencias para antiveneno específico y soporte ventilatorio.'],
      en: ['If venom sprayed into eyes: IMMEDIATELY IRRIGATE EYES continuously with large amounts of clean water, saline, or milk for 15-20 minutes without rubbing.', 'If bitten: Apply firm Pressure Immobilization Bandage (PIB), keep patient immobile, and call emergency for King Cobra antivenom.'],
      pt: ['Veneno nos olhos: LAVAR IMEDIATAMENTE com água limpa em abundância por 15 a 20 minutos.', 'Mordedura: Bandagem compressiva PIB e transporte hospitalar urgente.'],
      fr: ['Projection oculaire : RINCER IMMÉDIATEMENT à grande eau courante ou au sérum physiologique pendant 15 à 20 minutes.', 'Morsure : Bandage compressif (PIB) et antivenin spécifique.']
    },
    firstAidDonts: {
      es: ['NUNCA frotarse los ojos si cayó veneno escupido.', 'NO cortar la herida ni succionar.'],
      en: ['DO NOT rub the eyes if venom was sprayed.', 'DO NOT cut, lance, or suck bite wound.'],
      pt: ['NÃO esfregar os olhos após projeção de veneno.'],
      fr: ['NE PAS frotter les yeux contaminés.', 'NE PAS inciser la morsure.']
    },
    antivenomWindow: {
      es: 'Crítica (< 1 a 2 horas)',
      en: 'Critical (< 1 to 2 hours)',
      pt: 'Crítica (< 1 a 2 horas)',
      fr: 'Urgence vitale (< 1 à 2 heures)'
    },
    regionalOccurrence: {
      es: 'Sur y Sudeste Asiático (selvas, campos de cultivo, plantaciones de té/caucho)',
      en: 'South and Southeast Asia (forests, agricultural fields, bamboo groves)',
      pt: 'Sul e Sudeste Asiático',
      fr: 'Asie du Sud et du Sud-Est (forêts tropicales, plantations)'
    },
    dangerTag: {
      es: 'Neurotoxinas Postsinápticas Masivas & Oftalmotoxinas',
      en: 'Massive Postsynaptic Neurotoxins & Ophthalmic Toxins',
      pt: 'Neurotoxina Potente e Toxina Ocular',
      fr: 'Neurotoxines Post-Synaptiques et Toxines Oculaires'
    },
    emergencyCallRecommended: true
  },
  {
    id: 'fauna_vipera_berus',
    category: 'Reptile',
    scientificName: 'Vipera berus / Vipera aspis / Vipera ammodytes',
    commonName: {
      es: 'Víbora Común Europea / Víbora Áspid / Víbora Cornuda',
      en: 'Common European Adder / Aspic Viper / Horned Viper',
      pt: 'Víbora-europeia / Víbora-áspide',
      fr: 'Vipère péliade / Vipère aspic / Vipère ammodyte'
    },
    riskLevel: 'HIGH',
    visualKeyPoints: {
      es: ['Cuerpo rechoncho de 50 a 80 cm, cabeza triangular bien diferenciada con pupilas verticales, patrón dorsal característico en zigzag continuo oscuro', 'Dos marcas de colmillos separadas por 6 a 10 mm'],
      en: ['Stout 50-80cm body, distinct triangular head, vertical slit pupils, characteristic dark zigzag dorsal pattern along back', 'Two puncture fang marks 6-10mm apart'],
      pt: ['Corpo curto e grosso com padrão em zigue-zague no dorso e pupilas verticais'],
      fr: ['Corps trapu de 50 à 80 cm, tête triangulaire distincte, pupilles verticales et motif dorsal en zigzag']
    },
    characteristicSymptoms: {
      es: ['Dolor agudo con edema inflamatorio rápido que progresa por la extremidad, equimosis y flictenas (ampollas), hipotensión, náuseas, vómitos y choque anafilactoide en casos graves'],
      en: ['Intense burning pain, rapidly progressive swelling and purple bruising traveling up limb, nausea, hypotension, diarrhea, and anaphylactoid collapse in severe envenomation'],
      pt: ['Inchaço rápido e arroxeado no membro com dor intensa e náuseas'],
      fr: ['Douleur vive avec œdème extensif rapide, ecchymoses, nausées, vomissements et hypotension']
    },
    firstAidDos: {
      es: ['Inmovilizar la extremidad con una férula y mantenerla en posición anatómica de reposo a nivel del corazón.', 'Retirar anillos, relojes y calzado ajustado antes de que aumente el edema.', 'Tranquilizar a la persona y trasladar en vehículo a un centro hospitalario para valoración de antiveneno europeo (Viperfav / Viperatab).'],
      en: ['Immobilize the limb with a splint at heart level.', 'Remove rings, bracelets, and tight clothing before swelling expands.', 'Keep patient calm and transport by vehicle to emergency room for Viper antivenom evaluation (Viperfav/Viperatab).'],
      pt: ['Imobilizar o membro e retirar anéis e pulseiras.', 'Manter o paciente em repouso e levar ao pronto-socorro.'],
      fr: ['Immobiliser le membre avec une attelle au niveau du cœur.', 'Retirer bagues, montres et vêtements serrés.', 'Transférer à l\'hôpital pour surveillance et sérum antivenimeux (Viperfav).']
    },
    firstAidDonts: {
      es: ['PROHIBIDO poner torniquetes (provoca necrosis masiva).', 'NO hacer incisiones, succión ni aplicar hielo directo.'],
      en: ['DO NOT apply tourniquets (causes severe local ischemia and tissue necrosis).', 'DO NOT cut, suck, or apply ice packs directly.'],
      pt: ['NUNCA fazer torniquete ou garrote.', 'NÃO cortar a ferida.'],
      fr: ['NE JAMAIS poser de garrot (risque de nécrose sévère).', 'NE PAS inciser, aspirer ou appliquer de glace.']
    },
    antivenomWindow: {
      es: 'Primeras 4 a 12 horas si hay progresión del edema o signos sistémicos',
      en: 'First 4 to 12 hours for progressing edema or systemic symptoms',
      pt: 'Primeiras 4 a 12 horas',
      fr: 'Premières 4 à 12 heures en cas d\'œdème extensif (grade 2 ou 3)'
    },
    regionalOccurrence: {
      es: 'Europa (España, Francia, Reino Unido, Alemania, Italia, Balcanes, Escandinavia)',
      en: 'Across Europe (UK, France, Spain, Germany, Italy, Balkans, Scandinavia)',
      pt: 'Europa e bacia mediterrânea',
      fr: 'Toute l\'Europe (campagnes, sous-bois, montagnes, rocailles)'
    },
    dangerTag: {
      es: 'Citotoxinas, Enzimas Proteolíticas & Hemolisinas',
      en: 'Proteolytic Enzymes, Cytotoxins & Hemolysins',
      pt: 'Enzimas Proteolíticas e Hemotoxinas',
      fr: 'Enzymes Protéolytiques, Cytotoxines et Hémolysines'
    },
    emergencyCallRecommended: true
  },
  {
    id: 'fauna_daboia',
    category: 'Reptile',
    scientificName: 'Daboia russelii / Echis carinatus',
    commonName: {
      es: 'Víbora de Russell / Víbora de Escamas Aserradas',
      en: 'Russell\'s Viper / Saw-scaled Viper',
      pt: 'Víbora-de-russell',
      fr: 'Vipère de Russell / Échide carénée'
    },
    riskLevel: 'CRITICAL',
    visualKeyPoints: {
      es: ['Cuerpo robusto marrón dorado con tres filas longitudinales de manchas oceladas redondeadas u ovaladas ribeteadas de negro y blanco, emite un silbido estridente al sentirse acorralada'],
      en: ['Heavy golden-brown body with three chains of distinct dark circular blotches with white borders, produces a loud high-pitched hiss like a pressure cooker'],
      pt: ['Padrão de manchas circulares oceladas no dorso com som de silbido alto'],
      fr: ['Corps robuste brun-doré avec 3 rangées de taches ocellées cerclées de blanc, sifflement strident très puissant']
    },
    characteristicSymptoms: {
      es: ['Coagulopatía de consumo masiva con sangrado espontáneo por encías, nariz y heridas previas, insuficiencia renal aguda fulminante por necrosis tubular y necrosis tisular local'],
      en: ['Profound venom-induced consumptive coagulopathy (spontaneous bleeding from gums, nose, urine), severe acute renal failure, and local necrosis'],
      pt: ['Sangramento espontâneo gengival e nasal, falência renal aguda e choque'],
      fr: ['Coagulopathie de consommation majeure (saignements diffus), insuffisance rénale aiguë et nécrose']
    },
    firstAidDos: {
      es: ['Inmovilizar la extremidad con una férula ligera sin comprimir los vasos sanguíneos.', 'Mantener reposo absoluto para retrasar la difusión del veneno.', 'Traslado hospitalario URGENTE para infusión de antiveneno polivalente y soporte hemodinámico/renal.'],
      en: ['Immobilize limb with a padded splint without tight constrictions.', 'Absolute physical rest.', 'URGENT emergency transport for polyvalent antivenom and kidney function monitoring/dialysis preparedness.'],
      pt: ['Imobilizar o membro e manter a vítima deitada em repouso.', 'Levar ao hospital imediatamente para soro antiveneno e monitoramento renal.'],
      fr: ['Immobiliser le membre avec une attelle matelassée sans compression.', 'Repos complet et transfert d\'urgence pour antivenin et surveillance rénale.']
    },
    firstAidDonts: {
      es: ['PROHIBIDO torniquete.', 'NO administrar aspirina, ibuprofeno ni analgésicos que alteren la coagulación.'],
      en: ['DO NOT apply tourniquets.', 'DO NOT administer aspirin, NSAIDs, or antiplatelet drugs (aggravates fatal hemorrhages).'],
      pt: ['NÃO fazer torniquete.', 'NÃO dar aspirina ou anti-inflamatórios.'],
      fr: ['NE PAS poser de garrot.', 'NE PAS donner d\'aspirine ou d\'AINS (aggrave l\'hémorragie).']
    },
    antivenomWindow: {
      es: 'Crítica (< 2 a 4 horas para evitar daño renal irreversible)',
      en: 'Critical (< 2 to 4 hours to prevent permanent renal cortical necrosis)',
      pt: 'Crítica (< 2 a 4 horas)',
      fr: 'Urgence majeure (< 2 à 4 heures pour préserver la fonction rénale)'
    },
    regionalOccurrence: {
      es: 'Subcontinente Indio, Sudeste Asiático, Taiwán, China meridional (arrozales, zonas rurales)',
      en: 'Indian Subcontinent, Southeast Asia, Southern China (rice paddies, farm fields)',
      pt: 'Índia e Sudeste Asiático (campos agrícolas)',
      fr: 'Sous-continent indien et Asie du Sud-Est (rizières, zones rurales)'
    },
    dangerTag: {
      es: 'Procoagulantes, Nefrotoxinas & Hemorraginas Letales',
      en: 'Procoagulant Factor X/V Activators & Lethal Nephrotoxins',
      pt: 'Coagulotoxina e Nefrotoxina Fatal',
      fr: 'Coagulotoxines et Néphrotoxines Majeures'
    },
    emergencyCallRecommended: true
  },
  {
    id: 'fauna_lonomia',
    category: 'Insect',
    scientificName: 'Lonomia obliqua / Lonomia achelous',
    commonName: {
      es: 'Oruga Asesina / Taturana Oblicua',
      en: 'Assassin Caterpillar / Giant Silkworm Moth Larva',
      pt: 'Lagarta Taturana / Lonomia',
      fr: 'Chenille assassine d\'Amérique du Sud'
    },
    riskLevel: 'CRITICAL',
    visualKeyPoints: {
      es: ['Orugas de 4 a 7 cm cubiertas de cerdas o espinas ramificadas en forma de pino ("árbol de navidad"), color marrón verdoso con líneas longitudinales y una mancha en "U" blanca en el dorso, se agrupan en troncos de árboles'],
      en: ['4-7cm caterpillars covered in branching pine tree-like venomous spines, greenish-brown with a white "U" or "V" mark on back, clustered in colonies on tree trunks'],
      pt: ['Lagartas em colônias em troncos com espinhos ramificados em forma de pinheiro', 'Padrão em U/V branco no dorso'],
      fr: ['Chenilles grégaires en groupes sur les troncs, couvertes d\'épines ramifiées en forme de sapin']
    },
    characteristicSymptoms: {
      es: ['Dolor y ardor local inicial seguido (horas a días después) de síndrome hemorrágico sistémico: hematomas espontáneos gigantes, hemorragia gingival, hematuria (orina con sangre) y riesgo mortal de hemorragia cerebral y fallo renal agudo (Lonomismo)'],
      en: ['Initial local burning pain followed 12-72h later by catastrophic consumptive coagulopathy: widespread bruises, gum bleeding, dark bloody urine, fatal intracerebral hemorrhage, and acute renal failure (Lonomism)'],
      pt: ['Dor em queimação seguida de sangramento na gengiva, urina escura, hematomas e hemorragia cerebral'],
      fr: ['Brûlure initiale suivie après 12-48h d\'un syndrome hémorragique diffus (hématomes, saignements muqueux, hémorragie méningée)']
    },
    firstAidDos: {
      es: ['Lavar el área de contacto con agua fría y jabón sin frotar.', 'Aplicar compresas frías para calmar el dolor inicial.', 'Si es posible, fotografiar o recolectar con pinzas la oruga en un frasco para confirmación de especie.', 'Acudir DE INMEDIATO a un hospital con suero específico antilonómico (Soro Antilonômico / SALon).'],
      en: ['Wash contact site gently with cold water and soap (do not scrub).', 'Apply cold compress for initial discomfort.', 'Safely photograph or collect a specimen in a jar using tweezers for species confirmation.', 'Seek URGENT hospital care for specific Antilonomic Serum (SALon antivenom).'],
      pt: ['Lavar com água fria e sabão.', 'Compressas frias para alívio da dor.', 'Levar a lagarta (com cuidado em pote) ou foto ao hospital para administração de Soro Antilonômico (SALon).'],
      fr: ['Laver à l\'eau froide et au savon sans frotter.', 'Appliquer du froid.', 'Consulter d\'urgence pour administration du sérum antilonomique (SALon).']
    },
    firstAidDonts: {
      es: ['PROHIBIDO tomar aspirina, anticoagulantes o antiinflamatorios (desencadena hemorragias mortales).', 'NO frotar las cerdas sobre la piel.'],
      en: ['STRICTLY DO NOT take aspirin, NSAIDs, or anticoagulants (triggers fatal bleeding).', 'DO NOT rub broken spines into skin.'],
      pt: ['NUNCA tomar aspirina ou anti-inflamatórios.', 'NÃO esfregar a pele.'],
      fr: ['NE JAMAIS prendre d\'aspirine ou d\'anticoagulants.', 'NE PAS frotter les soies sur la peau.']
    },
    antivenomWindow: {
      es: 'Primeras 12 a 48 horas (Soro Antilonômico producido por Instituto Butantan)',
      en: 'First 12 to 48 hours (Butantan Institute Antilonomic Serum)',
      pt: 'Primeiras 12 a 48 horas (Soro Antilonômico do Instituto Butantan)',
      fr: 'Premières 12 à 48 heures (Sérum antilonomique Butantan)'
    },
    regionalOccurrence: {
      es: 'América del Sur (Sur de Brasil, Argentina, Paraguay, Uruguay, selvas tropicales)',
      en: 'South America (Southern Brazil, Argentina, Paraguay, Uruguay, humid forests)',
      pt: 'Brasil (Sul e Sudeste, pomares, troncos de árvores)',
      fr: 'Amérique du Sud (Brésil, Argentine, forêts tropicales)'
    },
    dangerTag: {
      es: 'Lonomina / Procoagulante Desfibrinogenante Letal',
      en: 'Lonomic Consumptive Defibrinogenating Toxin',
      pt: 'Toxina Desfibrinante e Hemorrágica',
      fr: 'Toxine Défibrinogénante et Hémorragique Majeure'
    },
    emergencyCallRecommended: true
  },
  {
    id: 'fauna_scolopendra',
    category: 'Myriapod',
    scientificName: 'Scolopendra gigantea / Scolopendra cingulata',
    commonName: {
      es: 'Ciempiés Gigante / Escolopendra Venenosa',
      en: 'Giant Centipede / Scolopendra',
      pt: 'Lacraia-gigante / Centopeia',
      fr: 'Scolopendre géante / Mille-pattes venimeux'
    },
    riskLevel: 'HIGH',
    visualKeyPoints: {
      es: ['Cuerpo articulado aplanado de 15 a 30 cm de largo con 21 a 23 pares de patas, color rojizo, amarillo o negro con antenas largas y dos forcípulas (uñas venenosas) delanteras poderosas'],
      en: ['Long flattened segmented body (15-30cm) with 21-23 pairs of yellow/orange legs, large modified front venomous claws (forcipules)'],
      pt: ['Corpo segmentado com dois ferrões dianteiros (forcípulas) e pernas amarelas'],
      fr: ['Corps articulé de 15 à 30 cm, pinces venimeuses antérieures puissantes (forcipules)']
    },
    characteristicSymptoms: {
      es: ['Dolor quemante lacerante instantáneo e intenso, dos marcas de punción con halo eritematoso violáceo, edema importante del miembro, cefalea, ansiedad y en casos raros isquemia miocárdica'],
      en: ['Immediate excruciating burning pain, two distinct puncture marks with surrounding purple redness and substantial swelling, headache, anxiety, palpitations'],
      pt: ['Dor em queimação aguda instantânea, inchaço local e vermelhidão intensa'],
      fr: ['Douleur cuisante très vive, deux points de piqûre nets, œdème marqué et anxiété']
    },
    firstAidDos: {
      es: ['Inmersión en AGUA CALIENTE tolerable (o compresas tibias) durante 20-30 minutos: el calor ayuda a inactivar los péptidos tóxicos termolábiles del ciempiés.', 'Lavar la herida con agua y jabón antiséptico.', 'Aplicar frío local posteriormente si persiste la inflamación.', 'Consultar médico si el dolor no cede o si hay signos de infección.'],
      en: ['Immerse in HOT WATER (tolerably hot, ~43°C) or apply warm compresses for 20-30 minutes to help relieve pain from heat-labile venom components.', 'Wash puncture wounds with soap and antiseptic.', 'Apply cold pack afterwards if swelling persists.', 'Seek medical care for severe pain or secondary infection.'],
      pt: ['Lavar com água e sabão e aplicar compressa morna para alívio da dor.', 'Procurar atendimento médico se a dor persistir.'],
      fr: ['Appliquer des compresses chaudes pour neutraliser la toxine thermolabile.', 'Nettoyer à l\'eau et au savon.', 'Consulter si douleur intense ou surinfection.']
    },
    firstAidDonts: {
      es: ['NO hacer incisiones sobre las marcas de forcípulas.', 'NO aplicar torniquetes.'],
      en: ['DO NOT make incisions over puncture marks.', 'DO NOT apply tourniquets.'],
      pt: ['NÃO cortar ou espremer a ferida.'],
      fr: ['NE PAS inciser la piqûre.', 'NE PAS poser de garrot.']
    },
    antivenomWindow: {
      es: 'Tratamiento sintomático, calor local y analgesia médica',
      en: 'Symptomatic hot water therapy & clinical analgesia',
      pt: 'Analgesia clínica e compressas',
      fr: 'Antalgiques et soins locaux'
    },
    regionalOccurrence: {
      es: 'Regiones tropicales y subtropicales, Cuenca del Mediterráneo, América del Sur, Centroamérica',
      en: 'Tropical and subtropical zones, Mediterranean basin, Caribbean, South/Central America',
      pt: 'Regiões tropicais e subtropicais (sob pedras, troncos e casas)',
      fr: 'Bassin méditerranéen, Antilles, Amérique du Sud et régions tropicales'
    },
    dangerTag: {
      es: 'Scolopendratoxinas (Péptidos Neurotóxicos y Citolíticos)',
      en: 'Scolopendratoxins (Neurotoxic & Cytolytic Peptides)',
      pt: 'Scolopendratoxinas Dolorosas',
      fr: 'Scolopendratoxines Neurotoxiques'
    },
    emergencyCallRecommended: false
  },
  {
    id: 'fauna_ornithorhynchus',
    category: 'Other',
    scientificName: 'Ornithorhynchus anatinus (Macho)',
    commonName: {
      es: 'Ornitorrinco Macho (Espolón Venenoso)',
      en: 'Male Platypus (Venomous Calcaneal Spur)',
      pt: 'Ornitorrinco-macho',
      fr: 'Ornithorynque mâle'
    },
    riskLevel: 'MODERATE',
    visualKeyPoints: {
      es: ['Mamífero monotrema semiacuático con pico de pato y cola de castor. Los machos poseen un espolón rígido y afilado de 1.5 cm en los talones de las patas traseras conectado a glándulas venenosas'],
      en: ['Semi-aquatic duck-billed mammal. Adult males feature a sharp 1.5cm calcaneal spur on the inside of each hind ankle linked to venom glands'],
      pt: ['Esporão afiado no calcanhar das patas traseiras dos machos adultos'],
      fr: ['Éperon calcanéen de 1,5 cm sur les pattes arrière des mâles']
    },
    characteristicSymptoms: {
      es: ['Dolor fulgurante incapacitante e intolerable que no responde a la morfina convencional (hiperalgesia de larga duración), edema rápido y rigidez muscular de semanas'],
      en: ['Instant agonizing hyperalgesic pain refractory to conventional opioids/morphine, rapid severe local edema, muscle wasting and hyper-sensitivity lasting weeks'],
      pt: ['Dor intolerável resistente a morfina e inchaço grave no membro'],
      fr: ['Douleur intolérable hyperalgésique réfractaire aux opioïdes, œdème important']
    },
    firstAidDos: {
      es: ['Inmovilizar y elevar el miembro afectado.', 'Lavar la herida por punción con antiséptico.', 'Traslado a urgencias hospitalarias para BLOQUEO NERVIOSO REGIONAL con anestésicos locales (el único tratamiento eficaz contra el dolor de espolón de ornitorrinco).'],
      en: ['Immobilize and elevate affected limb.', 'Wash puncture wound with antiseptic.', 'Transport to emergency hospital for REGIONAL NERVE BLOCK anesthesia (the primary effective therapy for platypus venom pain).'],
      pt: ['Imobilizar o membro e buscar pronto-socorro para bloqueio anestésico regional.'],
      fr: ['Immobiliser le membre et consulter d\'urgence pour bloc anesthésique nerveux régional.']
    },
    firstAidDonts: {
      es: ['NUNCA intentar manipular ornitorrincos salvajes tomándolos por las patas traseras.', 'NO confiar únicamente en analgésicos orales estándar.'],
      en: ['NEVER grab wild platypuses around hind legs or tail.', 'DO NOT rely on standard OTC painkillers.'],
      pt: ['NUNCA segurar ornitorrincos pelas patas traseiras.'],
      fr: ['NE JAMAIS saisir un ornithorynque sauvage par l\'arrière.']
    },
    antivenomWindow: {
      es: 'Bloqueo anestésico regional hospitalario',
      en: 'Hospital nerve block anesthesia & symptom support',
      pt: 'Bloqueio anestésico médico',
      fr: 'Bloc nerveux anesthésique en milieu hospitalier'
    },
    regionalOccurrence: {
      es: 'Este de Australia y Tasmania (arroyos y ríos de agua dulce)',
      en: 'Eastern Australia and Tasmania (freshwater creeks and rivers)',
      pt: 'Leste da Austrália e Tasmânia',
      fr: 'Australie orientale et Tasmanie'
    },
    dangerTag: {
      es: 'Péptidos Algesigénicos (Inductores de Hiperalgesia Intensa)',
      en: 'Algesic Peptides (Intense Opioid-Resistant Hyperalgesia)',
      pt: 'Peptídeos Hiperalgésicos',
      fr: 'Peptides Hyperalgiques Réfractaires'
    },
    emergencyCallRecommended: true
  }
];
