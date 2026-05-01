const questions = [
  {
    id: 1,
    category: "English Grammar",
    question_en: "Choose the correct antonym of 'Expand'.",
    question_hi: "'Expand' का सही विलोम चुनिए।",
    options_en: ["Increase", "Develop", "Contract", "Enhance"],
    correct_option: 2
  },
  {
    id: 2,
    category: "English Grammar",
    question_en: "Fill in the blank: She is good ___ mathematics.",
    question_hi: "रिक्त स्थान भरिए: She is good ___ mathematics.",
    options_en: ["in", "at", "on", "for"],
    correct: 1
  },
  {
    id: 3,
    category: "English Grammar",
question_en: "Choose the correct voice: Someone has stolen my bag.",
  question_hi: "सही कर्मवाच्य चुनिए: Someone has stolen my bag.",
  options_en: [
    "My bag has been stolen",
    "My bag is stolen",
    "My bag was stolen",
    "My bag had stolen"
  ],
    correct: 0
  },
  {
    id: 4,
    category: "English Grammar",
  question_en: "Choose the correct one-word substitution: A place where books are kept.",
  question_hi: "एक शब्द में उत्तर दें: जहाँ किताबें रखी जाती हैं।",
  options_en: ["Bookstall", "Library", "Store", "Cabinet"],
    correct: 1
  },
  {
    id: 5,
    category: "English Grammar",
  question_en: "Choose the correctly punctuated sentence.",
  question_hi: "सही विराम चिह्न वाला वाक्य चुनिए।",
  options_en: [
    "Yes I have done it",
    "Yes, I have done it.",
    "Yes I, have done it",
    "Yes, I have done it"
  ],
    correct: 1
  },
  {
    id: 6,
    category: "English Grammar",
  question_en: "Choose the correct modal: You ___ obey traffic rules.",
  question_hi: "सही सहायक क्रिया चुनिए: You ___ obey traffic rules.",
  options_en: ["may", "can", "must", "might"],
    correct: 2
  },
  {
    id: 7,
    category: "English Grammar",
  question_en: "Choose the correct sentence in reported speech.",
  question_hi: "अप्रत्यक्ष कथन में सही वाक्य चुनिए।",
  options_en: [
    "He asked me where was I going",
    "He asked me where I was going",
    "He asked me where am I going",
    "He asked me where I am going"
  ],
    correct: 1
  },
  {
    id: 8,
    category: "English Grammar",
  question_en: "Choose the correct form: She prefers tea ___ coffee.",
  question_hi: "सही रूप चुनिए: She prefers tea ___ coffee.",
  options_en: ["than", "from", "to", "over"],
    correct: 3
  },
  {
    id: 9,
    category: "English Grammar",
  question_en: "Choose the correct meaning of the idiom 'once in a blue moon'.",
  question_hi: "'once in a blue moon' का सही अर्थ चुनिए।",
  options_en: ["Very often", "Rarely", "Suddenly", "Immediately"],
    correct: 2
  },
  {
    id: 10,
    category: "English Grammar",
  question_en: "Choose the correct sentence.",
  question_hi: "सही वाक्य चुनिए।",
  options_en: [
    "No sooner did he arrive than it started raining",
    "No sooner he arrived than it started raining",
    "No sooner had he arrive than it started raining",
    "No sooner did he arrived than it started raining"
  ],
    correct: 1
  },
  {
    id: 11,
    category: "English Grammar",
    question_en: "Choose the correct suffix to form a noun from 'happy'.",
  question_hi: "'happy' से संज्ञा बनाने के लिए सही प्रत्यय चुनिए।",
  options_en: ["-ness", "-ful", "-ly", "-ment"],
    correct: 0
  },
  {
    id: 12,
    category: "English Grammar",
  question_en: "Fill in the blank: He is afraid ___ dogs.",
  question_hi: "रिक्त स्थान भरिए: He is afraid ___ dogs.",
  options_en: ["from", "with", "of", "at"],
    correct: 2
  },
  {
    id: 13,
    category: "English Grammar",
  question_en: "Choose the correct form of the verb: Each of the boys ___ given a prize.",
  question_hi: "क्रिया का सही रूप चुनिए: Each of the boys ___ given a prize.",
  options_en: ["are", "were", "is", "was"],
    correct: 3
  },
  {
    id: 14,
    category: "English Grammar",
  question_en: "Choose the correct indirect narration: She said, 'I will help you.'",
  question_hi: "सही अप्रत्यक्ष कथन चुनिए: She said, 'I will help you.'",
  options_en: [
    "She said that she will help you",
    "She said that she would help me",
    "She said that she would help you",
    "She says that she would help you"
  ],
    correct: 2
  },
  {
    id: 15,
    category: "English Grammar",
  question_en: "Choose the correct homophone of 'pair'.",
  question_hi: "'pair' का सही समोच्चारण शब्द चुनिए।",
  options_en: ["Pare", "Pear", "Both A and B", "None"],
    correct: 2
  },
  {
    id: 16,
    category: "Hindi Grammar",
  question_en: "Choose the correct synonym of 'परिश्रम'.",
  question_hi: "'परिश्रम' का सही पर्यायवाची चुनिए।",
  options_en: ["मेहनत", "आलस्य", "विश्राम", "क्रीड़ा"],
  correct: 0
  },
  {
    id: 17,
    category: "Hindi Grammar",
  question_en: "Choose the correct antonym of 'उदय'.",
  question_hi: "'उदय' का विलोम शब्द चुनिए।",
  options_en: ["विकास", "प्रगति", "अस्त", "उन्नति"],
  correct: 3
  },
  {
    id: 18,
    category: "Hindi Grammar",
  question_en: "Which of the following is a तत्सम शब्द?",
  question_hi: "निम्नलिखित में से कौन-सा तत्सम शब्द है?",
  options_en: ["अग्नि", "आग", "पानी", "हाथ"],
  correct: 0
  },
  {
    id: 19,
    category: "Hindi Grammar",
  question_en: "‘जो दूसरों का भला करता है’ के लिए सही एक शब्द चुनिए।",
  question_hi: "‘जो दूसरों का भला करता है’ के लिए सही एक शब्द चुनिए।",
  options_en: ["परोपकारी", "स्वार्थी", "निर्दयी", "कंजूस"],
  correct: 0
  },
  {
    id: 20,
    category: "Hindi Grammar",
  question_en: "‘राम ने फल खाया।’ वाक्य में कर्ता कौन है?",
  question_hi: "‘राम ने फल खाया।’ वाक्य में कर्ता कौन है?",
  options_en: ["राम", "फल", "खाया", "ने"],
  correct: 0
  },
    {
    id: 21,
    category: "Hindi Grammar",
  question_en: "‘विद्या’ शब्द का बहुवचन क्या होगा?",
  question_hi: "‘विद्या’ शब्द का बहुवचन क्या होगा?",
  options_en: ["विद्याएँ", "विद्याओं", "विद्याएं", "विद्या"],
  correct: 0
  },
  {
    id: 22,
    category: "Hindi Grammar",
  question_en: "किस वाक्य में अशुद्धि है?",
  question_hi: "किस वाक्य में अशुद्धि है?",
  options_en: [
    "वह स्कूल जाता है।",
    "मैंने पुस्तक पढ़ी।",
    "उसने मुझे बुलाया।",
    "वह खाना खाती है।"
  ],
  correct: 3
  },
  {
    id: 23,
    category: "Hindi Grammar",
  question_en: "‘जल्दी-जल्दी’ शब्द में कौन-सा समास है?",
  question_hi: "‘जल्दी-जल्दी’ शब्द में कौन-सा समास है?",
  options_en: ["द्वंद्व समास", "कर्मधारय समास", "अव्ययीभाव समास", "बहुव्रीहि समास"],
  correct: 0
  },
  {
    id: 24,
    category: "Hindi Grammar",
  question_en: "‘रामायण’ के रचयिता कौन हैं?",
  question_hi: "‘रामायण’ के रचयिता कौन हैं?",
  options_en: ["तुलसीदास", "वाल्मीकि", "कबीर", "सूरदास"],
  correct_: 1
  },
  {
    id: 25,
    category: "Hindi Grammar",
  question_en: "‘जो कभी न मरे’ के लिए सही शब्द चुनिए।",
  question_hi: "‘जो कभी न मरे’ के लिए सही शब्द चुनिए।",
  options_en: ["अमर", "नश्वर", "मृत", "क्षयशील"],
  correct: 0
  },
  {
    id: 26,
    category: "Hindi Grammar",
  question_en: "‘मधुर’ शब्द का विलोम क्या है?",
  question_hi: "‘मधुर’ शब्द का विलोम क्या है?",
  options_en: ["कठोर", "कटु", "कोमल", "सरल"],
  correct: 1
  },
  {
    id: 27,
    category: "Hindi Grammar",
  question_en: "किस शब्द में उपसर्ग है?",
  question_hi: "किस शब्द में उपसर्ग है?",
  options_en: ["अन्याय", "न्याय", "सत्य", "धर्म"],
  correct: 0
  },
  {
    id: 28,
    category: "Hindi Grammar",
  question_en: "‘गंगा’ किस प्रकार की संज्ञा है?",
  question_hi: "‘गंगा’ किस प्रकार की संज्ञा है?",
  options_en: ["जातिवाचक", "व्यक्तिवाचक", "भाववाचक", "समूहवाचक"],
  correct: 1
  },
  {
    id: 29,
    category: "Hindi Grammar",
  question_en: "‘अंधों में काना राजा’ मुहावरे का सही अर्थ क्या है?",
  question_hi: "‘अंधों में काना राजा’ मुहावरे का सही अर्थ क्या है?",
  options_en: [
    "सबसे बुद्धिमान व्यक्ति",
    "थोड़ी योग्यता वाला भी श्रेष्ठ",
    "राजा अंधा है",
    "नेत्रहीन व्यक्ति"
  ],
  correct: 1
  },
  {
    id: 30,
    category: "Hindi Grammar",
   question_en: "‘सुंदर’ शब्द का स्त्रीलिंग रूप क्या है?",
  question_hi: "‘सुंदर’ शब्द का स्त्रीलिंग रूप क्या है?",
  options_en: ["सुंदरी", "सुंदरता", "सौंदर्य", "सुंदर"],
  correct:0
  },
  {
    id: 31,
  category: "Ancient History",
  question_en: "Which site has yielded the earliest Acheulian tools in India?",
  question_hi: "भारत में अश्यूलियन उपकरणों का सबसे प्राचीन प्रमाण किस स्थल से मिला है?",
  options_en: ["Bhimbetka", "Hunsgi", "Attirampakkam", "Soan Valley"],
  options_hi: ["भीमबेटका", "हुन्सगी", "अत्तिरमपक्कम", "सोअन घाटी"],
  correct: 2
  },
  {
    id: 32,
   category: "Ancient History",
  question_en: "Mesolithic culture is best identified by:",
  question_hi: "मध्यपाषाण संस्कृति की पहचान किससे होती है?",
  options_en: ["Microliths", "Iron tools", "Pottery", "Urban life"],
  options_hi: ["सूक्ष्म पाषाण उपकरण", "लोहे के औजार", "मिट्टी के बर्तन", "नगरीय जीवन"],
    correct: 0
  },
  {
    id: 33,
  category: "Ancient History",
  question_en: "Which Harappan site had a dockyard?",
  question_hi: "किस हड़प्पा स्थल पर गोदी (डॉकयार्ड) मिली है?",
  options_en: ["Kalibangan", "Harappa", "Lothal", "Dholavira"],
  options_hi: ["कालीबंगा", "हड़प्पा", "लोथल", "धोलावीरा"],
    correct: 2
  },
  {
    id: 34,
  category: "Ancient History",
  question_en: "The Great Bath was mainly used for:",
  question_hi: "महान स्नानागार का प्रमुख उद्देश्य क्या था?",
  options_en: ["Drainage", "Ritual bathing", "Storage", "Recreation"],
  options_hi: ["निकास व्यवस्था", "धार्मिक स्नान", "भंडारण", "मनोरंजन"],
    correct: 1
  },
  {
    id: 35,
  category: "Medieval History",
  question_en: "Founder of the Delhi Sultanate was:",
  question_hi: "दिल्ली सल्तनत का संस्थापक कौन था?",
  options_en: ["Iltutmish", "Qutbuddin Aibak", "Balban", "Alauddin Khilji"],
  options_hi: ["इल्तुतमिश", "कुतुबुद्दीन ऐबक", "बलबन", "अलाउद्दीन खिलजी"],
    correct: 1
  },
  {
    id: 36,
  category: "Medieval History",
  question_en: "Blood and Iron policy was followed by:",
  question_hi: "रक्त और लौह की नीति किस सुल्तान ने अपनाई?",
  options_en: ["Balban", "Alauddin Khilji", "Firoz Shah", "Ghiyasuddin"],
  options_hi: ["बलबन", "अलाउद्दीन खिलजी", "फिरोज शाह", "गयासुद्दीन"],
    correct: 0
  },
  {
    id: 37,
   category: "Medieval History",
  question_en: "Market control system was introduced by:",
  question_hi: "बाजार नियंत्रण प्रणाली किसने लागू की?",
  options_en: ["Balban", "Alauddin Khilji", "Muhammad bin Tughlaq", "Firoz Shah"],
  options_hi: ["बलबन", "अलाउद्दीन खिलजी", "मोहम्मद बिन तुगलक", "फिरोज शाह"],
    correct: 1
  },
  {
    id: 38,
  category: "Medieval History",
  question_en: "Which experiment of Muhammad bin Tughlaq failed the most?",
  question_hi: "मोहम्मद बिन तुगलक का सबसे असफल प्रयोग कौन सा था?",
  options_en: ["Token currency", "Capital transfer", "Tax in Doab", "All of these"],
  options_hi: ["टोकन मुद्रा", "राजधानी परिवर्तन", "दोआब कर", "उपरोक्त सभी"],
    correct: 3
  },
  {
  id: 39,
  category: "Modern History",
  question_en: "Subsidiary Alliance was introduced by:",
  question_hi: "सहायक संधि प्रणाली किसने लागू की?",
  options_en: ["Warren Hastings", "Lord Wellesley", "Cornwallis", "Dalhousie"],
  options_hi: ["वॉरेन हेस्टिंग्स", "लॉर्ड वेलेजली", "कॉर्नवालिस", "डलहौजी"],
  correct: 1
},

  {
    id: 40,
  category: "Modern History",
  question_en: "Permanent Settlement was introduced in:",
  question_hi: "स्थायी बंदोबस्त कब लागू हुआ?",
  options_en: ["1773", "1793", "1813", "1858"],
  options_hi: ["1773", "1793", "1813", "1858"],
    correct: 1
  },
    {
    id: 41,
  category: "Modern History",
  question_en: "Founder of Indian National Congress was:",
  question_hi: "भारतीय राष्ट्रीय कांग्रेस की स्थापना किसने की?",
  options_en: ["A.O. Hume", "Dadabhai Naoroji", "Tilak", "Gokhale"],
  options_hi: ["ए.ओ. ह्यूम", "दादाभाई नौरोजी", "तिलक", "गोखले"],
    correct: 0
  },
  {
    id: 42,
  category: "Modern History",
  question_en: "Revolt of 1857 started from:",
  question_hi: "1857 की क्रांति कहाँ से शुरू हुई?",
  options_en: ["Delhi", "Kanpur", "Meerut", "Lucknow"],
  options_hi: ["दिल्ली", "कानपुर", "मेरठ", "लखनऊ"],
    correct: 2
  },
  {
    id: 43,
  category: "European History",
  question_en: "French Revolution began in:",
  question_hi: "फ्रांसीसी क्रांति कब प्रारंभ हुई?",
  options_en: ["1776", "1789", "1815", "1848"],
  options_hi: ["1776", "1789", "1815", "1848"],
    correct: 1
  },
  {
    id: 44,
  category: "European History",
  question_en: "Architect of German unification was:",
  question_hi: "जर्मनी के एकीकरण का शिल्पकार कौन था?",
  options_en: ["Bismarck", "Hitler", "Kaiser Wilhelm", "Napoleon"],
  options_hi: ["बिस्मार्क", "हिटलर", "कैसर विल्हेम", "नेपोलियन"],
    correct: 1
  },
  {
    id: 45,
  category: "European History",
  question_en: "Immediate cause of World War I was:",
  question_hi: "प्रथम विश्व युद्ध का तात्कालिक कारण क्या था?",
  options_en: ["Treaty of Versailles", "Assassination of Archduke Ferdinand", "Imperialism", "Militarism"],
  options_hi: ["वर्साय संधि", "आर्कड्यूक फर्डिनेंड की हत्या", "साम्राज्यवाद", "सैन्यवाद"],
    correct: 1
  },
  {
    id: 46,
  category: "European History",
  question_en: "League of Nations was formed after:",
  question_hi: "राष्ट्र संघ की स्थापना किसके बाद हुई?",
  options_en: ["WWI", "WWII", "Cold War", "Crimean War"],
  options_hi: ["प्रथम विश्व युद्ध", "द्वितीय विश्व युद्ध", "शीत युद्ध", "क्रीमिया युद्ध"],
    correct: 1
  },
  {
    id: 47,
    category: "Physical Geography",
    question_en: "Which theory explains the origin of the Earth as a result of condensation of a rotating nebula?",
    question_hi: "कौन-सा सिद्धांत पृथ्वी की उत्पत्ति को घूमती हुई निहारिका के संघनन का परिणाम बताता है?",
    options_en: ["Nebular Hypothesis", "Planetesimal Theory", "Tidal Theory", "Big Bang Theory"],
    options_hi: ["निहारिका सिद्धांत", "प्लैनेटेसिमल सिद्धांत", "ज्वारीय सिद्धांत", "बिग बैंग सिद्धांत"],
    correct:0
  },
  {
    id: 48,
    category: "Earth Movements",
    question_en: "The change of seasons on Earth is mainly due to:",
    question_hi: "पृथ्वी पर ऋतु परिवर्तन का मुख्य कारण क्या है?",
    options_en: ["Rotation of Earth", "Revolution of Earth", "Inclination of Earth’s axis", "Both B and C"],
    options_hi: ["पृथ्वी का घूर्णन", "पृथ्वी की परिक्रमा", "पृथ्वी की धुरी का झुकाव", "B और C दोनों"],
    correct: 3
  },
  {
    id: 49,
    category: "Latitudes and Longitudes",
    question_en: "Which latitude receives vertical rays of the sun on 21st June?",
    question_hi: "21 जून को सूर्य की सीधी किरणें किस अक्षांश पर पड़ती हैं?",
    options_en: ["Equator", "Tropic of Cancer", "Tropic of Capricorn", "Arctic Circle"],
    options_hi: ["भूमध्य रेखा", "कर्क रेखा", "मकर रेखा", "आर्कटिक वृत्त"],
    correct:1
  },
  {
    id: 50,
     category: "Earth Interior",
    question_en: "The most abundant element in the Earth’s crust is:",
    question_hi: "पृथ्वी की भू-पर्पटी में सबसे अधिक पाया जाने वाला तत्व कौन-सा है?",
    options_en: ["Iron", "Silicon", "Oxygen", "Aluminium"],
    options_hi: ["लोहा", "सिलिकॉन", "ऑक्सीजन", "एल्युमिनियम"],
    correct: 2
  },
  {
    id: 51,
    category: "Continental Drift",
    question_en: "According to Wegener, the supercontinent Pangaea was surrounded by:",
    question_hi: "वेगेनर के अनुसार पैंजिया किस महासागर से घिरा हुआ था?",
    options_en: ["Panthalassa", "Tethys", "Pacific", "Atlantic"],
    options_hi: ["पैंथालासा", "टेथिस", "प्रशांत", "अटलांटिक"],
    correct: 0
  },
  {
    id: 52,
    category: "Plate Tectonics",
    question_en: "Which type of plate boundary is responsible for the formation of fold mountains?",
    question_hi: "किस प्रकार की प्लेट सीमा से वलित पर्वत बनते हैं?",
    options_en: ["Divergent", "Transform", "Convergent", "Passive"],
    options_hi: ["अपसारी", "परिवर्तनशील", "अभिसारी", "निष्क्रिय"],
    correct: 2
  },
  {
    id: 53,
    category: "Earthquakes",
    question_en: "The point on Earth’s surface directly above the earthquake focus is called:",
    question_hi: "भूकंप के केंद्र के ठीक ऊपर पृथ्वी की सतह पर स्थित बिंदु को क्या कहते हैं?",
    options_en: ["Focus", "Epicenter", "Fault", "Seismic zone"],
    options_hi: ["केंद्र", "उपकेंद्र", "भ्रंश", "भूकंपीय क्षेत्र"],
    correct: 1
  },
  {
    id: 54,
    category: "Rocks",
    question_en: "Which rock is formed from the solidification of magma?",
    question_hi: "मैग्मा के ठंडा होकर ठोस बनने से कौन-सी चट्टान बनती है?",
    options_en: ["Sedimentary", "Metamorphic", "Igneous", "Residual"],
    options_hi: ["अवसादी", "कायांतरित", "आग्नेय", "अवशिष्ट"],
    correct: 2
  },
  {
    id: 55,
    category: "Agents of Gradation",
    question_en: "Which process involves the downslope movement of soil and rock under gravity?",
    question_hi: "गुरुत्वाकर्षण के कारण ढलान पर मिट्टी और चट्टानों के खिसकने की प्रक्रिया क्या कहलाती है?",
    options_en: ["Weathering", "Erosion", "Mass wasting", "Deposition"],
    options_hi: ["अपक्षय", "अपरदन", "द्रव्यमान अपक्षय", "निक्षेपण"],
    correct: 2
  },
  {
    id: 56,
    category: "Atmosphere",
    question_en: "Which gas plays the most significant role in greenhouse effect?",
    question_hi: "ग्रीनहाउस प्रभाव में सबसे महत्वपूर्ण भूमिका किस गैस की है?",
    options_en: ["Oxygen", "Nitrogen", "Carbon dioxide", "Argon"],
    options_hi: ["ऑक्सीजन", "नाइट्रोजन", "कार्बन डाइऑक्साइड", "आर्गन"],
    correct: 2
  },
  {
    id: 57,
    category: "Heat Budget",
    question_en: "Insolation refers to:",
    question_hi: "इन्सोलेशन का अर्थ है:",
    options_en: ["Outgoing radiation", "Incoming solar radiation", "Heat absorbed by Earth", "Heat lost by Earth"],
    options_hi: ["निर्गत विकिरण", "आगामी सौर विकिरण", "पृथ्वी द्वारा अवशोषित ऊष्मा", "पृथ्वी द्वारा खोई ऊष्मा"],
    correct: 1
  },
  {
    id: 58,
    category: "Atmospheric Circulation",
    question_en: "Trade winds blow from:",
    question_hi: "व्यापारिक पवनें किस दिशा से चलती हैं?",
    options_en: ["Equator to poles", "Subtropical highs to equatorial low", "Polar high to subpolar low", "Land to sea"],
    options_hi: ["भूमध्य रेखा से ध्रुवों की ओर", "उपोष्ण उच्च दाब से भूमध्य निम्न दाब की ओर", "ध्रुवीय उच्च से उपध्रुवीय निम्न की ओर", "स्थल से समुद्र की ओर"],
    correct: 1
  },
  {
    id: 59,
    category: "Oceanography",
    question_en: "Which factor mainly controls ocean salinity?",
    question_hi: "महासागरीय लवणता को मुख्य रूप से कौन नियंत्रित करता है?",
    options_en: ["Temperature", "Evaporation and precipitation", "Ocean currents", "Latitude"],
    options_hi: ["तापमान", "वाष्पीकरण और वर्षा", "महासागरीय धाराएँ", "अक्षांश"],
    correct: 1
  },
  {
    id: 60,
    category: "Indian Geography",
    question_en: "Which physiographic division of India is geologically the oldest?",
    question_hi: "भारत का कौन-सा भौतिक प्रदेश भूवैज्ञानिक रूप से सबसे प्राचीन है?",
    options_en: ["Himalayas", "Northern Plains", "Peninsular Plateau", "Coastal Plains"],
    options_hi: ["हिमालय", "उत्तर भारत का मैदान", "प्रायद्वीपीय पठार", "तटीय मैदान"],
    correct: 2
  },
  {
    id: 61,
    category: "Climate of India",
    question_en: "The retreating monsoon brings rainfall mainly to:",
    question_hi: "वापसी करती मानसून से मुख्य रूप से कहाँ वर्षा होती है?",
    options_en: ["Western Ghats", "Punjab plains", "Coromandel Coast", "Assam valley"],
    options_hi: ["पश्चिमी घाट", "पंजाब का मैदान", "कोरोमंडल तट", "असम घाटी"],
    correct: 2
  },
  {
  id: 62,
  category: "economics",
  question_en: "A normative economic statement is one that",
  question_hi: "मानक आर्थिक कथन वह है जो",
  options_en: ["States facts", "Uses value judgement", "Uses data only", "Is always true"],
  options_hi: ["तथ्य बताता है", "मूल्य निर्णय करता है", "केवल आंकड़े उपयोग करता है", "हमेशा सत्य होता है"],
  correct: 1
},
{
  id: 63,
  category: "economics",
  question_en: "Microeconomics mainly studies",
  question_hi: "सूक्ष्म अर्थशास्त्र मुख्य रूप से अध्ययन करता है",
  options_en: ["National income", "General price level", "Individual units", "Economic development"],
  options_hi: ["राष्ट्रीय आय", "सामान्य मूल्य स्तर", "व्यक्तिगत इकाइयाँ", "आर्थिक विकास"],
  correct: 2
},
{
  id: 64,
  category: "economics",
  question_en: "The central problem of an economy does not include",
  question_hi: "अर्थव्यवस्था की केंद्रीय समस्या में कौन शामिल नहीं है",
  options_en: ["What to produce", "How to produce", "For whom to produce", "How much to export"],
  options_hi: ["क्या उत्पादन करें", "कैसे उत्पादन करें", "किसके लिए उत्पादन करें", "कितना निर्यात करें"],
  correct: 3
},
{
  id: 65,
  category: "economics",
  question_en: "Opportunity cost refers to",
  question_hi: "अवसर लागत का अर्थ है",
  options_en: ["Accounting cost", "Explicit cost", "Next best alternative forgone", "Total cost"],
  options_hi: ["लेखा लागत", "प्रत्यक्ष लागत", "त्याग किया गया सर्वोत्तम विकल्प", "कुल लागत"],
  correct: 2
},
{
  id: 66,
  category: "economics",
  question_en: "A rightward shift of PPC shows",
  question_hi: "PPC का दाईं ओर खिसकना दर्शाता है",
  options_en: ["Unemployment", "Economic growth", "Inefficiency", "Scarcity"],
  options_hi: ["बेरोजगारी", "आर्थिक वृद्धि", "अकुशलता", "अभाव"],
  correct: 1
},
{
  id: 67,
  category: "economics",
  question_en: "Giffen goods violate the law of demand due to",
  question_hi: "गिफन वस्तुएं मांग के नियम का उल्लंघन क्यों करती हैं",
  options_en: ["Substitution effect", "Income effect", "Bandwagon effect", "Demonstration effect"],
  options_hi: ["प्रतिस्थापन प्रभाव", "आय प्रभाव", "अनुकरण प्रभाव", "प्रदर्शन प्रभाव"],
  correct: 1
},
{
  id: 68,
  category: "economics",
  question_en: "Law of diminishing marginal utility explains",
  question_hi: "ह्रासमान सीमांत उपयोगिता का नियम समझाता है",
  options_en: ["Consumer surplus", "Downward demand curve", "Price elasticity", "Inferior goods"],
  options_hi: ["उपभोक्ता अधिशेष", "ढलती मांग वक्र", "मूल्य लोच", "हीन वस्तुएं"],
  correct: 1
},
{
  id: 69,
  category: "economics",
  question_en: "Perfectly inelastic demand curve is",
  question_hi: "पूर्णतः अलोचशील मांग वक्र होता है",
  options_en: ["Horizontal", "Vertical", "Downward sloping", "Upward sloping"],
  options_hi: ["क्षैतिज", "ऊर्ध्वाधर", "ढलानयुक्त", "ऊपर की ओर"],
  correct: 1
},
{
  id: 70,
  category: "economics",
  question_en: "Law of supply states that price and supply",
  question_hi: "आपूर्ति का नियम बताता है कि मूल्य और आपूर्ति",
  options_en: ["Move oppositely", "Move together", "Are unrelated", "Remain constant"],
  options_hi: ["विपरीत चलते हैं", "साथ चलते हैं", "असंबंधित हैं", "स्थिर रहते हैं"],
  correct: 1
},
{
  id: 71,
  category: "economics",
  question_en: "Backward bending supply curve is related to",
  question_hi: "पीछे की ओर मुड़ी आपूर्ति वक्र संबंधित है",
  options_en: ["Land", "Capital", "Labour", "Money"],
  options_hi: ["भूमि", "पूंजी", "श्रम", "मुद्रा"],
  correct: 2
},
{
  id: 72,
  category: "economics",
  question_en: "Marginal cost means",
  question_hi: "सीमांत लागत का अर्थ है",
  options_en: ["Total cost", "Average cost", "Extra cost of one unit", "Fixed cost"],
  options_hi: ["कुल लागत", "औसत लागत", "एक अतिरिक्त इकाई की लागत", "स्थिर लागत"],
  correct: 2
},
{
  id: 73,
  category: "economics",
  question_en: "Under perfect competition MR equals",
  question_hi: "पूर्ण प्रतियोगिता में MR बराबर होता है",
  options_en: ["AR only", "Price only", "AR and price", "Total revenue"],
  options_hi: ["केवल AR", "केवल मूल्य", "AR और मूल्य", "कुल राजस्व"],
  correct: 2
},
{
  id: 74,
  category: "economics",
  question_en: "Kinked demand curve is found in",
  question_hi: "किंक्ड मांग वक्र पाया जाता है",
  options_en: ["Monopoly", "Perfect competition", "Oligopoly", "Monopolistic competition"],
  options_hi: ["एकाधिकार", "पूर्ण प्रतियोगिता", "अल्पाधिकार", "एकाधिकार प्रतियोगिता"],
  correct: 2
},
{
  id: 75,
  category: "economics",
  question_en: "Price discrimination requires",
  question_hi: "मूल्य भेदभाव के लिए आवश्यक है",
  options_en: ["Same elasticity", "Different elasticity", "Perfect competition", "Single market"],
  options_hi: ["समान लोच", "भिन्न लोच", "पूर्ण प्रतियोगिता", "एक बाजार"],
  correct: 1
},
{
  id: 76,
  category: "economics",
  question_en: "GDP at factor cost equals",
  question_hi: "कारक लागत पर GDP बराबर होती है",
  options_en: ["Market GDP plus tax", "Market GDP minus net indirect tax", "GNP minus depreciation", "NNP plus subsidy"],
  options_hi: ["बाजार GDP प्लस कर", "बाजार GDP माइनस शुद्ध अप्रत्यक्ष कर", "GNP माइनस अपक्षय", "NNP प्लस सब्सिडी"],
  correct: 1
},
  {
  id: 77,
  category: "political",
  question_en: "Justice as fairness is associated with which thinker?",
  question_hi: "न्याय के रूप में निष्पक्षता किस विचारक से संबंधित है?",
  options_en: ["Plato", "John Rawls", "Aristotle", "Karl Marx"],
  options_hi: ["प्लेटो", "जॉन रॉल्स", "अरस्तू", "कार्ल मार्क्स"],
  correct: 1
},
{
  id: 78,
  category: "political",
  question_en: "Which concept is central to Marxist theory?",
  question_hi: "मार्क्सवादी सिद्धांत की केंद्रीय अवधारणा कौन-सी है?",
  options_en: ["Social contract", "Class struggle", "Rule of law", "Individual liberty"],
  options_hi: ["सामाजिक अनुबंध", "वर्ग संघर्ष", "कानून का शासन", "व्यक्तिगत स्वतंत्रता"],
  correct: 1
},
{
  id: 79,
  category: "political",
  question_en: "Protective discrimination is based on which idea of equality?",
  question_hi: "सुरक्षात्मक भेदभाव किस प्रकार की समानता पर आधारित है?",
  options_en: ["Formal equality", "Political equality", "Substantive equality", "Natural equality"],
  options_hi: ["औपचारिक समानता", "राजनीतिक समानता", "वस्तुगत समानता", "प्राकृतिक समानता"],
  correct: 2
},
{
  id: 80,
  category: "political",
  question_en: "Indian secularism primarily means:",
  question_hi: "भारतीय धर्मनिरपेक्षता का मुख्य अर्थ क्या है?",
  options_en: ["No religion", "Equal respect to all religions", "State religion", "Religious dominance"],
  options_hi: ["कोई धर्म नहीं", "सभी धर्मों का समान सम्मान", "राज्य धर्म", "धार्मिक प्रभुत्व"],
  correct: 1
},
{
  id: 81,
  category: "political",
  question_en: "The Constituent Assembly was formed under which plan?",
  question_hi: "संविधान सभा का गठन किस योजना के अंतर्गत हुआ था?",
  options_en: ["Cripps Mission", "Cabinet Mission", "Simon Commission", "Mountbatten Plan"],
  options_hi: ["क्रिप्स मिशन", "कैबिनेट मिशन", "साइमन कमीशन", "माउंटबेटन योजना"],
  correct: 1
},
{
  id: 82,
  category: "political",
  question_en: "Which part of the Constitution contains Fundamental Rights?",
  question_hi: "संविधान के किस भाग में मौलिक अधिकार हैं?",
  options_en: ["Part II", "Part III", "Part IV", "Part V"],
  options_hi: ["भाग II", "भाग III", "भाग IV", "भाग V"],
  correct: 1
},
{
  id: 83,
  category: "political",
  question_en: "Directive Principles of State Policy are borrowed from:",
  question_hi: "राज्य के नीति निर्देशक तत्व किस देश से लिए गए हैं?",
  options_en: ["USA", "Ireland", "UK", "France"],
  options_hi: ["अमेरिका", "आयरलैंड", "ब्रिटेन", "फ्रांस"],
  correct: 1
},
{
  id: 84,
  category: "political",
  question_en: "The real executive authority in India lies with:",
  question_hi: "भारत में वास्तविक कार्यपालिका शक्ति किसके पास होती है?",
  options_en: ["President", "Prime Minister", "Speaker", "Chief Justice"],
  options_hi: ["राष्ट्रपति", "प्रधानमंत्री", "स्पीकर", "मुख्य न्यायाधीश"],
  correct: 1
},
{
  id: 85,
  category: "political",
  question_en: "Judicial Review in India is borrowed from which country?",
  question_hi: "भारत में न्यायिक समीक्षा किस देश से ली गई है?",
  options_en: ["UK", "USA", "Ireland", "France"],
  options_hi: ["ब्रिटेन", "अमेरिका", "आयरलैंड", "फ्रांस"],
  correct: 1
},
{
  id: 86,
  category: "political",
  question_en: "Who presents the Union Budget in Parliament?",
  question_hi: "संसद में केंद्रीय बजट कौन प्रस्तुत करता है?",
  options_en: ["Prime Minister", "Finance Minister", "President", "Speaker"],
  options_hi: ["प्रधानमंत्री", "वित्त मंत्री", "राष्ट्रपति", "स्पीकर"],
  correct: 1
},
{
  id: 87,
  category: "political",
  question_en: "The Election Commission of India is a:",
  question_hi: "भारत का निर्वाचन आयोग है:",
  options_en: ["Statutory body", "Constitutional body", "Judicial body", "Political body"],
  options_hi: ["वैधानिक संस्था", "संवैधानिक संस्था", "न्यायिक संस्था", "राजनीतिक संस्था"],
  correct: 1
},
{
  id: 88,
  category: "political",
  question_en: "The Anti-Defection Law was added by which amendment?",
  question_hi: "दल-बदल विरोधी कानून किस संशोधन द्वारा जोड़ा गया?",
  options_en: ["42nd", "44th", "52nd", "61st"],
  options_hi: ["42वां", "44वां", "52वां", "61वां"],
  correct: 2
},
{
  id: 89,
  category: "political",
  question_en: "National Emergency is declared under which article?",
  question_hi: "राष्ट्रीय आपातकाल किस अनुच्छेद के अंतर्गत घोषित किया जाता है?",
  options_en: ["Article 352", "Article 356", "Article 360", "Article 370"],
  options_hi: ["अनुच्छेद 352", "अनुच्छेद 356", "अनुच्छेद 360", "अनुच्छेद 370"],
  correct: 0
},
{
  id: 90,
  category: "political",
  question_en: "The Finance Commission is constituted under which article?",
  question_hi: "वित्त आयोग का गठन किस अनुच्छेद के अंतर्गत होता है?",
  options_en: ["Article 110", "Article 280", "Article 148", "Article 356"],
  options_hi: ["अनुच्छेद 110", "अनुच्छेद 280", "अनुच्छेद 148", "अनुच्छेद 356"],
  correct: 1
},
{
  id: 91,
  category: "political",
  question_en: "Who appoints the Comptroller and Auditor General of India?",
  question_hi: "भारत के नियंत्रक एवं महालेखा परीक्षक की नियुक्ति कौन करता है?",
  options_en: ["Prime Minister", "Parliament", "President", "Supreme Court"],
  options_hi: ["प्रधानमंत्री", "संसद", "राष्ट्रपति", "सुप्रीम कोर्ट"],
  correct: 2
},
 {
  id: 92,
  category: "public administration",
  question_en: "Public Administration is mainly concerned with:",
  question_hi: "सार्वजनिक प्रशासन मुख्य रूप से किससे संबंधित है?",
  options_en: ["Policy formulation", "Policy implementation", "Judicial interpretation", "Political ideology"],
  options_hi: ["नीति निर्माण", "नीति कार्यान्वयन", "न्यायिक व्याख्या", "राजनीतिक विचारधारा"],
  correct: 1
},
{
  id: 93,
  category: "public administration",
  question_en: "Decision-making as the core of administration was emphasized by:",
  question_hi: "प्रशासन के केंद्र में निर्णय-निर्माण पर किसने बल दिया?",
  options_en: ["Max Weber", "Herbert Simon", "F W Taylor", "Elton Mayo"],
  options_hi: ["मैक्स वेबर", "हर्बर्ट साइमन", "एफ डब्ल्यू टेलर", "एल्टन मेयो"],
  correct: 1
},
{
  id: 94,
  category: "public administration",
  question_en: "Coordination is essential in administration to:",
  question_hi: "प्रशासन में समन्वय आवश्यक है ताकि:",
  options_en: ["Increase hierarchy", "Avoid duplication of work", "Centralize authority", "Delay decisions"],
  options_hi: ["पदानुक्रम बढ़े", "कार्य की पुनरावृत्ति रोकी जाए", "अधिकार केंद्रीकृत हों", "निर्णय में देरी हो"],
  correct: 1
},
{
  id: 95,
  category: "public administration",
  question_en: "The constitutional provision for All India Services is under:",
  question_hi: "अखिल भारतीय सेवाओं का संवैधानिक प्रावधान किस अनुच्छेद में है?",
  options_en: ["Article 280", "Article 312", "Article 320", "Article 324"],
  options_hi: ["अनुच्छेद 280", "अनुच्छेद 312", "अनुच्छेद 320", "अनुच्छेद 324"],
  correct: 1
},
{
  id: 96,
  category: "public administration",
  question_en: "UPSC submits its annual report to:",
  question_hi: "यूपीएससी अपनी वार्षिक रिपोर्ट किसे प्रस्तुत करता है?",
  options_en: ["Prime Minister", "President of India", "Parliament", "Home Minister"],
  options_hi: ["प्रधानमंत्री", "भारत के राष्ट्रपति", "संसद", "गृह मंत्री"],
  correct: 1
},
{
  id: 97,
  category: "public administration",
  question_en: "CAG of India audits:",
  question_hi: "भारत का नियंत्रक एवं महालेखा परीक्षक किसका लेखा परीक्षण करता है?",
  options_en: ["Only Union accounts", "Only State accounts", "Union and State accounts", "Private sector accounts"],
  options_hi: ["केवल केंद्र के खाते", "केवल राज्य के खाते", "केंद्र और राज्य के खाते", "निजी क्षेत्र के खाते"],
  correct: 2
},
{
  id: 98,
  category: "public administration",
  question_en: "Lokpal institution deals with:",
  question_hi: "लोकपाल संस्था किससे संबंधित है?",
  options_en: ["Electoral disputes", "Administrative corruption", "Financial planning", "Judicial appointments"],
  options_hi: ["चुनावी विवाद", "प्रशासनिक भ्रष्टाचार", "वित्तीय योजना", "न्यायिक नियुक्तियाँ"],
  correct: 1
},
{
  id: 99,
  category: "public administration",
  question_en: "RTI Act 2005 strengthens:",
  question_hi: "आरटीआई अधिनियम 2005 किसे मजबूत करता है?",
  options_en: ["Secrecy", "Transparency", "Centralization", "Discretion"],
  options_hi: ["गोपनीयता", "पारदर्शिता", "केंद्रीकरण", "विवेकाधिकार"],
  correct: 1
},
{
  id: 100,
  category: "public administration",
  question_en: "Scientific Management focuses mainly on:",
  question_hi: "वैज्ञानिक प्रबंधन मुख्य रूप से किस पर केंद्रित है?",
  options_en: ["Human relations", "Work efficiency", "Administrative ethics", "Leadership style"],
  options_hi: ["मानव संबंध", "कार्य दक्षता", "प्रशासनिक नैतिकता", "नेतृत्व शैली"],
  correct: 1
},
{
  id: 101,
  category: "public administration",
  question_en: "Bureaucratic model emphasizes:",
  question_hi: "नौकरशाही मॉडल किस पर बल देता है?",
  options_en: ["Charisma", "Rules and hierarchy", "Informal relations", "Flexibility"],
  options_hi: ["करिश्मा", "नियम और पदानुक्रम", "अनौपचारिक संबंध", "लचीलापन"],
  correct: 1
},
{
  id: 102,
  category: "public administration",
  question_en: "Development Administration aims at:",
  question_hi: "विकास प्रशासन का उद्देश्य है:",
  options_en: ["Status quo", "Socio-economic development", "Judicial control", "Military discipline"],
  options_hi: ["यथास्थिति", "सामाजिक-आर्थिक विकास", "न्यायिक नियंत्रण", "सैन्य अनुशासन"],
  correct: 1
},
{
  id: 103,
  category: "public administration",
  question_en: "NITI Aayog primarily functions as:",
  question_hi: "नीति आयोग मुख्य रूप से किस रूप में कार्य करता है?",
  options_en: ["Planning authority", "Policy think tank", "Financial regulator", "Audit body"],
  options_hi: ["योजना प्राधिकरण", "नीति थिंक टैंक", "वित्तीय नियामक", "लेखा परीक्षण निकाय"],
  correct: 1
},
{
  id: 104,
  category: "public administration",
  question_en: "73rd Constitutional Amendment relates to:",
  question_hi: "73वां संविधान संशोधन किससे संबंधित है?",
  options_en: ["Municipalities", "Panchayati Raj", "Judiciary", "Civil services"],
  options_hi: ["नगरपालिकाएँ", "पंचायती राज", "न्यायपालिका", "सिविल सेवाएँ"],
  correct: 1
},
{
  id: 105,
  category: "public administration",
  question_en: "Good governance emphasizes:",
  question_hi: "सुशासन किस पर बल देता है?",
  options_en: ["Opacity", "Accountability and participation", "Authoritarianism", "Centralization"],
  options_hi: ["अपारदर्शिता", "जवाबदेही और सहभागिता", "सत्तावाद", "केंद्रीकरण"],
  correct: 1
},
{
  id: 106,
  category: "public administration",
  question_en: "NHRC of India deals with:",
  question_hi: "भारत का राष्ट्रीय मानवाधिकार आयोग किससे संबंधित है?",
  options_en: ["Environmental issues", "Human rights violations", "Financial disputes", "Administrative reforms"],
  options_hi: ["पर्यावरणीय मुद्दे", "मानवाधिकार उल्लंघन", "वित्तीय विवाद", "प्रशासनिक सुधार"],
  correct: 1
},
 {
  id: 107,
  category: "sociology",
  question_en: "Who is regarded as the father of Sociology?",
  question_hi: "समाजशास्त्र के जनक किसे माना जाता है?",
  options_en: ["Karl Marx", "Auguste Comte", "Max Weber", "Durkheim"],
  options_hi: ["कार्ल मार्क्स", "ऑगस्ट कॉम्ट", "मैक्स वेबर", "दुर्कीम"],
  correct: 1
},
{
  id: 108,
  category: "sociology",
  question_en: "The concept of Social Facts was given by:",
  question_hi: "सामाजिक तथ्य की अवधारणा किसने दी?",
  options_en: ["Weber", "Marx", "Durkheim", "Comte"],
  options_hi: ["वेबर", "मार्क्स", "दुर्कीम", "कॉम्ट"],
  correct: 2
},
{
  id: 109,
  category: "sociology",
  question_en: "Which concept is central to Max Weber’s sociology?",
  question_hi: "मैक्स वेबर के समाजशास्त्र का केंद्रीय विचार क्या है?",
  options_en: ["Class struggle", "Social action", "Social solidarity", "Positivism"],
  options_hi: ["वर्ग संघर्ष", "सामाजिक क्रिया", "सामाजिक एकजुटता", "प्रत्यक्षवाद"],
  correct: 1
},
{
  id: 110,
  category: "sociology",
  question_en: "Primary groups theory was given by:",
  question_hi: "प्राथमिक समूहों का सिद्धांत किसने दिया?",
  options_en: ["Cooley", "Durkheim", "Parsons", "Weber"],
  options_hi: ["कूली", "दुर्कीम", "पार्सन्स", "वेबर"],
  correct: 0
},
{
  id: 111,
  category: "sociology",
  question_en: "Which is an achieved status?",
  question_hi: "निम्न में से कौन-सी अर्जित स्थिति है?",
  options_en: ["Caste", "Gender", "Occupation", "Age"],
  options_hi: ["जाति", "लिंग", "व्यवसाय", "आयु"],
  correct: 2
},
{
  id: 112,
  category: "sociology",
  question_en: "Socialization mainly refers to:",
  question_hi: "समाजीकरण मुख्य रूप से किससे संबंधित है?",
  options_en: ["Biological growth", "Cultural learning", "Economic exchange", "Political process"],
  options_hi: ["जैविक विकास", "सांस्कृतिक सीख", "आर्थिक विनिमय", "राजनीतिक प्रक्रिया"],
  correct: 1
},
{
  id: 113,
  category: "sociology",
  question_en: "India is called a plural society due to:",
  question_hi: "भारत को बहुल समाज क्यों कहा जाता है?",
  options_en: ["Single culture", "Cultural diversity", "Economic equality", "Political unity"],
  options_hi: ["एक संस्कृति", "सांस्कृतिक विविधता", "आर्थिक समानता", "राजनीतिक एकता"],
  correct: 1
},
{
  id: 114,
  category: "sociology",
  question_en: "Endogamy means marriage within:",
  question_hi: "अंतर्विवाह का अर्थ है विवाह:",
  options_en: ["Same group", "Different group", "Same village", "Same profession"],
  options_hi: ["एक ही समूह", "भिन्न समूह", "एक ही गांव", "एक ही पेशा"],
  correct: 0
},
{
  id: 115,
  category: "sociology",
  question_en: "Which movement focuses on social equality?",
  question_hi: "कौन-सा आंदोलन सामाजिक समानता पर केंद्रित है?",
  options_en: ["Green movement", "Dalit movement", "Labour movement", "Peasant movement"],
  options_hi: ["हरित आंदोलन", "दलित आंदोलन", "श्रमिक आंदोलन", "किसान आंदोलन"],
  correct: 1
},
{
  id: 116,
  category: "sociology",
  question_en: "Communalism is primarily based on:",
  question_hi: "सांप्रदायिकता मुख्यतः किस पर आधारित है?",
  options_en: ["Caste", "Religion", "Region", "Language"],
  options_hi: ["जाति", "धर्म", "क्षेत्र", "भाषा"],
  correct: 1
},
{
  id: 117,
  category: "sociology",
  question_en: "Which method uses numerical data?",
  question_hi: "कौन-सी विधि संख्यात्मक आंकड़ों का प्रयोग करती है?",
  options_en: ["Qualitative", "Case study", "Quantitative", "Observation"],
  options_hi: ["गुणात्मक", "केस अध्ययन", "मात्रात्मक", "अवलोकन"],
  correct: 2
},
{
  id: 118,
  category: "sociology",
  question_en: "Ecology studies the relationship between:",
  question_hi: "पारिस्थितिकी किसके बीच संबंध का अध्ययन करती है?",
  options_en: ["Society and economy", "Organisms and environment", "Culture and society", "Population and migration"],
  options_hi: ["समाज और अर्थव्यवस्था", "जीव और पर्यावरण", "संस्कृति और समाज", "जनसंख्या और प्रवासन"],
  correct: 1
},
{
  id: 119,
  category: "sociology",
  question_en: "Global warming is caused mainly by:",
  question_hi: "वैश्विक तापन मुख्य रूप से किस कारण होता है?",
  options_en: ["Urbanization", "Greenhouse gases", "Migration", "Deforestation only"],
  options_hi: ["शहरीकरण", "ग्रीनहाउस गैसें", "प्रवासन", "केवल वनों की कटाई"],
  correct: 1
},
{
  id: 120,
  category: "sociology",
  question_en: "Malthus related population growth with:",
  question_hi: "माल्थस ने जनसंख्या वृद्धि को किससे जोड़ा?",
  options_en: ["Industry", "Food supply", "Education", "Technology"],
  options_hi: ["उद्योग", "खाद्य आपूर्ति", "शिक्षा", "प्रौद्योगिकी"],
  correct: 1
},
{
  id: 121,
  category: "sociology",
  question_en: "Optimum population means:",
  question_hi: "इष्टतम जनसंख्या का अर्थ है:",
  options_en: ["Maximum population", "Minimum population", "Balanced population", "Declining population"],
  options_hi: ["अधिकतम जनसंख्या", "न्यूनतम जनसंख्या", "संतुलित जनसंख्या", "घटती जनसंख्या"],
  correct: 2
},
 {
  id: 122,
  category: "gk",
  question_en: "Which river is known as the lifeline of Himachal Pradesh?",
  question_hi: "हिमाचल प्रदेश की जीवन रेखा किस नदी को कहा जाता है?",
  options_en: ["Beas", "Chenab", "Sutlej", "Ravi"],
  options_hi: ["ब्यास", "चिनाब", "सतलुज", "रावी"],
  correct: 2
},
{
  id: 123,
  category: "gk",
  question_en: "Which district of Himachal Pradesh has the lowest population density?",
  question_hi: "हिमाचल प्रदेश का सबसे कम जनसंख्या घनत्व वाला जिला कौन सा है?",
  options_en: ["Kinnaur", "Chamba", "Lahaul-Spiti", "Kullu"],
  options_hi: ["किन्नौर", "चंबा", "लाहौल-स्पीति", "कुल्लू"],
  correct: 2
},
{
  id: 124,
  category: "gk",
  question_en: "Which pass connects Kullu with Lahaul?",
  question_hi: "कुल्लू को लाहौल से जोड़ने वाला दर्रा कौन सा है?",
  options_en: ["Baralacha La", "Rohtang Pass", "Zoji La", "Shipki La"],
  options_hi: ["बरालाचा ला", "रोहतांग दर्रा", "जोजी ला", "शिपकी ला"],
  correct: 1
},
{
  id: 125,
  category: "gk",
  question_en: "Which wildlife park is famous for Snow Leopard in Himachal Pradesh?",
  question_hi: "हिमाचल प्रदेश में हिम तेंदुए के लिए प्रसिद्ध पार्क कौन सा है?",
  options_en: ["Great Himalayan NP", "Pin Valley NP", "Pong Dam", "Kalatop"],
  options_hi: ["ग्रेट हिमालयन", "पिन वैली", "पोंग डैम", "कालाटोप"],
  correct: 1
},
{
  id: 126,
  category: "gk",
  question_en: "Which monastery is the largest in Himachal Pradesh?",
  question_hi: "हिमाचल प्रदेश का सबसे बड़ा मठ कौन सा है?",
  options_en: ["Key", "Dhankar", "Tabo", "Rewalsar"],
  options_hi: ["की", "धनकर", "ताबो", "रेवालसर"],
  correct: 2
},
{
  id: 127,
  category: "gk",
  question_en: "Which district of Himachal Pradesh shares border with China?",
  question_hi: "हिमाचल प्रदेश का कौन सा जिला चीन से सीमा साझा करता है?",
  options_en: ["Chamba", "Kinnaur", "Una", "Hamirpur"],
  options_hi: ["चंबा", "किन्नौर", "ऊना", "हमीरपुर"],
  correct: 1
},
{
  id: 128,
  category: "gk",
  question_en: "Which bird is the state bird of Himachal Pradesh?",
  question_hi: "हिमाचल प्रदेश का राज्य पक्षी कौन सा है?",
  options_en: ["Monal", "Peacock", "Western Tragopan", "Snow Partridge"],
  options_hi: ["मोनाल", "मोर", "पश्चिमी ट्रैगोपैन", "हिम तीतर"],
  correct: 2
},
{
  id: 129,
  category: "gk",
  question_en: "Which is the highest peak of Himachal Pradesh?",
  question_hi: "हिमाचल प्रदेश की सबसे ऊँची चोटी कौन सी है?",
  options_en: ["Indrasan", "Shilla", "Reo Purgyil", "Hanuman Tibba"],
  options_hi: ["इंद्रासन", "शिल्ला", "रियो पुरग्यिल", "हनुमान टिब्बा"],
  correct: 2
},
{
  id: 130,
  category: "gk",
  question_en: "Which year did Himachal Pradesh attain full statehood?",
  question_hi: "हिमाचल प्रदेश को पूर्ण राज्य का दर्जा किस वर्ष मिला?",
  options_en: ["1966", "1970", "1971", "1972"],
  options_hi: ["1966", "1970", "1971", "1972"],
  correct: 2
},
{
  id: 131,
  category: "gk",
  question_en: "Which fort is also known as Rang Mahal?",
  question_hi: "कौन सा किला रंग महल के नाम से जाना जाता है?",
  options_en: ["Kangra Fort", "Nurpur Fort", "Arki Fort", "Nadaun Fort"],
  options_hi: ["कांगड़ा", "नूरपुर", "अर्की", "नादौन"],
  correct: 1
},
{
  id: 132,
  category: "gk",
  question_en: "Which lake is the largest natural lake in Himachal Pradesh?",
  question_hi: "हिमाचल प्रदेश की सबसे बड़ी प्राकृतिक झील कौन सी है?",
  options_en: ["Rewalsar", "Suraj Tal", "Chandra Tal", "Renuka Lake"],
  options_hi: ["रेवालसर", "सूरज ताल", "चंद्रताल", "रेणुका"],
  correct: 3
},
{
  id: 133,
  category: "gk",
  question_en: "Which festival marks the beginning of winter in Himachal Pradesh?",
  question_hi: "हिमाचल प्रदेश में सर्दियों की शुरुआत किस त्योहार से होती है?",
  options_en: ["Phagli", "Halda", "Lohri", "Losar"],
  options_hi: ["फागली", "हल्दा", "लोहड़ी", "लोसार"],
  correct: 1
},
{
  id: 134,
  category: "gk",
  question_en: "Which district is famous for Chamba Rumal?",
  question_hi: "चंबा रूमाल के लिए प्रसिद्ध जिला कौन सा है?",
  options_en: ["Kangra", "Mandi", "Chamba", "Una"],
  options_hi: ["कांगड़ा", "मंडी", "चंबा", "ऊना"],
  correct: 2
},
{
  id: 135,
  category: "gk",
  question_en: "Which dam is built on Ravi river in Himachal Pradesh?",
  question_hi: "हिमाचल प्रदेश में रावी नदी पर कौन सा बांध है?",
  options_en: ["Pong", "Bhakra", "Chamera", "Kol"],
  options_hi: ["पोंग", "भाखड़ा", "चमेरा", "कोल"],
  correct: 2
},
{
  id: 136,
  category: "gk",
  question_en: "Which town is famous for Shoolini Fair?",
  question_hi: "शूलिनी मेले के लिए प्रसिद्ध नगर कौन सा है?",
  options_en: ["Nahan", "Solan", "Bilaspur", "Una"],
  options_hi: ["नाहन", "सोलन", "बिलासपुर", "ऊना"],
  correct: 1
},
 {
  id: 137,
  category: "current affairs",
  question_en: "Which country officially joined BRICS as a full member in 2024?",
  question_hi: "कौन-सा देश 2024 में ब्रिक्स का पूर्ण सदस्य बना?",
  options_en: ["Argentina", "Saudi Arabia", "Iran", "Turkey"],
  options_hi: ["अर्जेंटीना", "सऊदी अरब", "ईरान", "तुर्की"],
  correct: 2
},
{
  id: 138,
  category: "current affairs",
  question_en: "Which ISRO mission is designed to study the Sun from L1 point?",
  question_hi: "L1 बिंदु से सूर्य का अध्ययन करने वाला इसरो मिशन कौन-सा है?",
  options_en: ["Astrosat", "Aditya-L1", "Chandrayaan-3", "Gaganyaan"],
  options_hi: ["एस्ट्रोसैट", "आदित्य-L1", "चंद्रयान-3", "गगनयान"],
  correct: 1
},
{
  id: 139,
  category: "current affairs",
  question_en: "Which city hosted the G20 Leaders’ Summit 2023?",
  question_hi: "G20 शिखर सम्मेलन 2023 की मेजबानी किस शहर ने की?",
  options_en: ["Mumbai", "New Delhi", "Bengaluru", "Jaipur"],
  options_hi: ["मुंबई", "नई दिल्ली", "बेंगलुरु", "जयपुर"],
  correct: 1
},
{
  id: 140,
  category: "current affairs",
  question_en: "Who among the following received Bharat Ratna in 2024?",
  question_hi: "निम्न में से किसे 2024 में भारत रत्न मिला?",
  options_en: ["Karpoori Thakur", "MS Swaminathan", "LK Advani", "All of these"],
  options_hi: ["कर्पूरी ठाकुर", "एम एस स्वामीनाथन", "एल के आडवाणी", "ये सभी"],
  correct: 3
},
{
  id: 141,
  category: "current affairs",
  question_en: "Which country assumed G20 presidency after India?",
  question_hi: "भारत के बाद G20 की अध्यक्षता किस देश ने संभाली?",
  options_en: ["Japan", "Brazil", "South Africa", "Indonesia"],
  options_hi: ["जापान", "ब्राज़ील", "दक्षिण अफ्रीका", "इंडोनेशिया"],
  correct: 1
},
{
  id: 142,
  category: "current affairs",
  question_en: "Which Indian aircraft carrier is the first indigenously built?",
  question_hi: "भारत का पहला स्वदेशी विमानवाहक पोत कौन-सा है?",
  options_en: ["INS Viraat", "INS Vikramaditya", "INS Vikrant", "INS Vishal"],
  options_hi: ["आईएनएस विराट", "आईएनएस विक्रमादित्य", "आईएनएस विक्रांत", "आईएनएस विशाल"],
  correct: 2
},
{
  id: 143,
  category: "current affairs",
  question_en: "Which payment system allows offline digital transactions?",
  question_hi: "कौन-सी भुगतान प्रणाली ऑफलाइन डिजिटल लेन-देन की सुविधा देती है?",
  options_en: ["IMPS", "RTGS", "UPI Lite", "NEFT"],
  options_hi: ["आईएमपीएस", "आरटीजीएस", "यूपीआई लाइट", "एनईएफटी"],
  correct: 2
},
{
  id: 144,
  category: "current affairs",
  question_en: "Which missile is India’s first MIRV-capable missile?",
  question_hi: "भारत की पहली MIRV सक्षम मिसाइल कौन-सी है?",
  options_en: ["Agni-II", "Agni-III", "Agni-V", "Prithvi-II"],
  options_hi: ["अग्नि-II", "अग्नि-III", "अग्नि-V", "पृथ्वी-II"],
  correct: 2
},
{
  id: 145,
  category: "current affairs",
  question_en: "Which organization released the World Economic Outlook report?",
  question_hi: "विश्व आर्थिक आउटलुक रिपोर्ट कौन जारी करता है?",
  options_en: ["World Bank", "IMF", "UNDP", "WTO"],
  options_hi: ["विश्व बैंक", "आईएमएफ", "यूएनडीपी", "डब्ल्यूटीओ"],
  correct: 1
},
{
  id: 146,
  category: "current affairs",
  question_en: "Which festival of India was included in UNESCO ICH list?",
  question_hi: "कौन-सा भारतीय त्योहार यूनेस्को की अमूर्त विरासत सूची में शामिल हुआ?",
  options_en: ["Bihu", "Onam", "Durga Puja", "Pongal"],
  options_hi: ["बिहू", "ओणम", "दुर्गा पूजा", "पोंगल"],
  correct: 2
},
{
  id: 147,
  category: "current affairs",
  question_en: "Which country launched the world’s first wooden satellite?",
  question_hi: "दुनिया का पहला लकड़ी का उपग्रह किस देश ने लॉन्च किया?",
  options_en: ["USA", "China", "Japan", "Russia"],
  options_hi: ["अमेरिका", "चीन", "जापान", "रूस"],
  correct: 2
},
{
  id: 148,
  category: "current affairs",
  question_en: "Which Indian city has consistently ranked as the cleanest city?",
  question_hi: "कौन-सा भारतीय शहर लगातार सबसे स्वच्छ शहर रहा है?",
  options_en: ["Surat", "Indore", "Bhopal", "Ahmedabad"],
  options_hi: ["सूरत", "इंदौर", "भोपाल", "अहमदाबाद"],
  correct: 1
},
{
  id: 149,
  category: "current affairs",
  question_en: "Which boxer won World Championship gold in 2023?",
  question_hi: "2023 में विश्व चैंपियनशिप स्वर्ण किस मुक्केबाज़ ने जीता?",
  options_en: ["Mary Kom", "Lovlina", "Nikhat Zareen", "Sarita Devi"],
  options_hi: ["मैरी कॉम", "लवलीना", "निखत ज़रीन", "सरिता देवी"],
  correct: 2
},
{
  id: 150,
  category: "current affairs",
  question_en: "Which Indian river is known as the Sorrow of Bihar?",
  question_hi: "कौन-सी नदी को बिहार का शोक कहा जाता है?",
  options_en: ["Ganga", "Son", "Kosi", "Gandak"],
  options_hi: ["गंगा", "सोन", "कोसी", "गंडक"],
  correct: 2
},
{
  id: 151,
  category: "current affairs",
  question_en: "Which organization included African Union as permanent member?",
  question_hi: "किस संगठन ने अफ्रीकी संघ को स्थायी सदस्य बनाया?",
  options_en: ["UN", "BRICS", "G20", "ASEAN"],
  options_hi: ["संयुक्त राष्ट्र", "ब्रिक्स", "G20", "आसियान"],
  correct: 2
},
 {
  id: 152,
  category: "BEd",
  question_en: "According to Erikson, the central conflict of adolescence is:",
  question_hi: "एरिकसन के अनुसार किशोरावस्था का मुख्य संघर्ष क्या है?",
  options_en: ["Trust vs Mistrust", "Industry vs Inferiority", "Identity vs Role Confusion", "Intimacy vs Isolation"],
  options_hi: ["विश्वास बनाम अविश्वास", "परिश्रम बनाम हीनता", "पहचान बनाम भूमिका भ्रम", "निकटता बनाम अलगाव"],
  correct: 2
},
{
  id: 153,
  category: "BEd",
  question_en: "Piaget’s stage characterized by abstract thinking is:",
  question_hi: "पियाजे का वह चरण जिसमें अमूर्त चिंतन होता है:",
  options_en: ["Sensorimotor", "Pre-operational", "Concrete Operational", "Formal Operational"],
  options_hi: ["संवेदी-प्रेरक", "पूर्व संक्रियात्मक", "मूर्त संक्रियात्मक", "औपचारिक संक्रियात्मक"],
  correct: 3
},
{
  id: 154,
  category: "BEd",
  question_en: "The main objective of the Right to Education Act, 2009 is:",
  question_hi: "शिक्षा का अधिकार अधिनियम 2009 का मुख्य उद्देश्य है:",
  options_en: ["Adult literacy", "Free and compulsory education (6–14 years)", "Higher education reform", "Teacher recruitment"],
  options_hi: ["प्रौढ़ शिक्षा", "6–14 वर्ष के बच्चों के लिए निःशुल्क एवं अनिवार्य शिक्षा", "उच्च शिक्षा सुधार", "शिक्षक भर्ती"],
  correct: 1
},
{
  id: 155,
  category: "BEd",
  question_en: "Constructivist learning emphasizes:",
  question_hi: "संरचनावादी अधिगम किस पर बल देता है?",
  options_en: ["Passive listening", "Teacher dominance", "Learner’s active role", "Rote memorization"],
  options_hi: ["निष्क्रिय श्रवण", "शिक्षक प्रभुत्व", "अधिगमकर्ता की सक्रिय भूमिका", "रटंत याद"],
  correct: 2
},
{
  id: 156,
  category: "BEd",
  question_en: "Scaffolding is a concept given by:",
  question_hi: "स्कैफोल्डिंग की अवधारणा किसने दी?",
  options_en: ["Piaget", "Vygotsky", "Skinner", "Thorndike"],
  options_hi: ["पियाजे", "वाइगोत्स्की", "स्किनर", "थॉर्नडाइक"],
  correct: 1
},
{
  id: 157,
  category: "BEd",
  question_en: "Formative assessment mainly aims at:",
  question_hi: "गठनात्मक मूल्यांकन का मुख्य उद्देश्य है:",
  options_en: ["Ranking students", "Improving learning process", "Final certification", "Punishment"],
  options_hi: ["छात्रों की रैंकिंग", "अधिगम प्रक्रिया में सुधार", "अंतिम प्रमाणन", "दंड"],
  correct: 1
},
{
  id: 158,
  category: "BEd",
  question_en: "Continuous and Comprehensive Evaluation focuses on:",
  question_hi: "सतत एवं व्यापक मूल्यांकन का केंद्र बिंदु है:",
  options_en: ["Only academics", "Holistic development", "Annual exams", "Competition"],
  options_hi: ["केवल शैक्षणिक", "समग्र विकास", "वार्षिक परीक्षा", "प्रतिस्पर्धा"],
  correct: 1
},
{
  id: 159,
  category: "BEd",
  question_en: "Drama in education primarily helps in:",
  question_hi: "शिक्षा में नाटक मुख्य रूप से किसमें सहायक है?",
  options_en: ["Rote learning", "Emotional and social development", "Exam preparation", "Note-taking"],
  options_hi: ["रटंत अधिगम", "भावनात्मक एवं सामाजिक विकास", "परीक्षा तैयारी", "नोट बनाना"],
  correct: 1
},
{
  id: 160,
  category: "BEd",
  question_en: "Curriculum is best described as:",
  question_hi: "पाठ्यक्रम का सर्वोत्तम वर्णन है:",
  options_en: ["Textbook only", "Planned learning experiences", "Exam syllabus", "Teacher notes"],
  options_hi: ["केवल पाठ्यपुस्तक", "नियोजित अधिगम अनुभव", "परीक्षा पाठ्यक्रम", "शिक्षक नोट्स"],
  correct: 1
},
{
  id: 161,
  category: "BEd",
  question_en: "Hidden curriculum refers to:",
  question_hi: "छिपा हुआ पाठ्यक्रम किसे कहते हैं?",
  options_en: ["Official syllabus", "Unwritten norms and values", "Textbook content", "Examination scheme"],
  options_hi: ["आधिकारिक पाठ्यक्रम", "अलिखित मूल्य और मानदंड", "पाठ्यपुस्तक सामग्री", "परीक्षा योजना"],
  correct: 1
},
{
  id: 162,
  category: "BEd",
  question_en: "Gender is primarily a:",
  question_hi: "लिंग मुख्यतः क्या है?",
  options_en: ["Biological concept", "Social construct", "Genetic trait", "Natural instinct"],
  options_hi: ["जैविक अवधारणा", "सामाजिक संरचना", "आनुवंशिक गुण", "प्राकृतिक प्रवृत्ति"],
  correct: 1
},
{
  id: 163,
  category: "BEd",
  question_en: "Inclusive education means:",
  question_hi: "समावेशी शिक्षा का अर्थ है:",
  options_en: ["Separate schools", "Education for all learners together", "Special schools only", "Exclusion of diversity"],
  options_hi: ["अलग विद्यालय", "सभी शिक्षार्थियों के लिए एक साथ शिक्षा", "केवल विशेष विद्यालय", "विविधता का बहिष्कार"],
  correct: 1
},
{
  id: 164,
  category: "BEd",
  question_en: "ICT integration mainly supports:",
  question_hi: "ICT समेकन मुख्य रूप से किसका समर्थन करता है?",
  options_en: ["Teacher monopoly", "Interactive learning", "Rote teaching", "Chalk-only method"],
  options_hi: ["शिक्षक एकाधिकार", "परस्पर संवादात्मक अधिगम", "रटंत शिक्षण", "केवल चॉक विधि"],
  correct: 1
},
{
  id: 165,
  category: "BEd",
  question_en: "Self-awareness mainly helps teachers in:",
  question_hi: "आत्म-जागरूकता शिक्षकों को किसमें सहायता करती है?",
  options_en: ["Authority control", "Professional growth", "Discipline enforcement", "Content completion"],
  options_hi: ["अधिकार नियंत्रण", "व्यावसायिक विकास", "अनुशासन लागू करना", "पाठ्यक्रम समाप्ति"],
  correct: 1
},
{
  id: 166,
  category: "BEd",
  question_en: "Vocational education aims at:",
  question_hi: "व्यावसायिक शिक्षा का उद्देश्य है:",
  options_en: ["Theoretical knowledge only", "Skill development for livelihood", "Academic ranking", "Memorization"],
  options_hi: ["केवल सैद्धांतिक ज्ञान", "जीविकोपार्जन हेतु कौशल विकास", "शैक्षणिक रैंकिंग", "रटंत"],
  correct: 1
},
  {
  id: 167,
  category: "Logical reasoning",
  question_en: "If A is taller than B but shorter than C, who is the tallest?",
  question_hi: "यदि A, B से लंबा है लेकिन C से छोटा है, तो सबसे लंबा कौन है?",
  options_en: ["A", "B", "C", "Cannot be determined"],
  options_hi: ["A", "B", "C", "निर्धारित नहीं किया जा सकता"],
  correct: 2
},
{
  id: 168,
  category: "Logical reasoning",
  question_en: "Find the missing number: 2, 6, 12, 20, ?",
  question_hi: "लुप्त संख्या ज्ञात करें: 2, 6, 12, 20, ?",
  options_en: ["24", "28", "30", "32"],
  options_hi: ["24", "28", "30", "32"],
  correct: 1
},
{
  id: 169,
  category: "Logical reasoning",
  question_en: "Which one is the odd one out?",
  question_hi: "असंगत चुनिए।",
  options_en: ["Circle", "Triangle", "Square", "Sphere"],
  options_hi: ["वृत्त", "त्रिभुज", "वर्ग", "गोला"],
  correct: 3
},
{
  id: 170,
  category: "Logical reasoning",
  question_en: "If CAT = 24 and DOG = 26, then BAT = ?",
  question_hi: "यदि CAT = 24 और DOG = 26 है, तो BAT = ?",
  options_en: ["21", "22", "23", "24"],
  options_hi: ["21", "22", "23", "24"],
  correct: 2
},
{
  id: 171,
  category: "Logical reasoning",
  question_en: "Find the next letter: A, C, F, J, O, ?",
  question_hi: "अगला अक्षर ज्ञात करें: A, C, F, J, O, ?",
  options_en: ["S", "T", "U", "V"],
  options_hi: ["S", "T", "U", "V"],
  correct: 2
},
{
  id: 172,
  category: "Logical reasoning",
  question_en: "Which number does not belong to the group?",
  question_hi: "कौन-सी संख्या समूह से संबंधित नहीं है?",
  options_en: ["121", "144", "169", "196"],
  options_hi: ["121", "144", "169", "196"],
  correct: 1
},
{
  id: 173,
  category: "Logical reasoning",
  question_en: "If today is Monday, what day will it be after 61 days?",
  question_hi: "यदि आज सोमवार है, तो 61 दिनों बाद कौन-सा दिन होगा?",
  options_en: ["Tuesday", "Wednesday", "Thursday", "Friday"],
  options_hi: ["मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार"],
  correct: 2
},
{
  id: 174,
  category: "Logical reasoning",
  question_en: "Find the missing term: 1, 4, 9, 16, ?",
  question_hi: "लुप्त पद ज्ञात करें: 1, 4, 9, 16, ?",
  options_en: ["20", "24", "25", "36"],
  options_hi: ["20", "24", "25", "36"],
  correct: 2
},
{
  id: 175,
  category: "Logical reasoning",
  question_en: "Which word is different from the rest?",
  question_hi: "कौन-सा शब्द भिन्न है?",
  options_en: ["Pen", "Pencil", "Eraser", "Book"],
  options_hi: ["पेन", "पेंसिल", "रबर", "किताब"],
  correct: 3
},
{
  id: 176,
  category: "Logical reasoning",
  question_en: "A man walks 10 m north, then 10 m east, then 10 m south. How far is he from start?",
  question_hi: "एक व्यक्ति 10 मीटर उत्तर, फिर 10 मीटर पूर्व और फिर 10 मीटर दक्षिण चलता है। प्रारंभिक बिंदु से दूरी?",
  options_en: ["0 m", "10 m", "20 m", "30 m"],
  options_hi: ["0 मी", "10 मी", "20 मी", "30 मी"],
  correct: 1
},
{
  id: 177,
  category: "Logical reasoning",
  question_en: "Choose the correct analogy: Book : Reading :: Food : ?",
  question_hi: "सही समानता चुनिए: Book : Reading :: Food : ?",
  options_en: ["Cooking", "Eating", "Hunger", "Taste"],
  options_hi: ["पकाना", "खाना", "भूख", "स्वाद"],
  correct: 1
},
{
  id: 178,
  category: "Logical reasoning",
  question_en: "Find the missing number: 5, 10, 20, 40, ?",
  question_hi: "लुप्त संख्या ज्ञात करें: 5, 10, 20, 40, ?",
  options_en: ["60", "70", "80", "100"],
  options_hi: ["60", "70", "80", "100"],
  correct: 2
},
{
  id: 179,
  category: "Logical reasoning",
  question_en: "Which pair is odd?",
  question_hi: "कौन-सा युग्म असंगत है?",
  options_en: ["2-4", "3-9", "4-16", "5-20"],
  options_hi: ["2-4", "3-9", "4-16", "5-20"],
  correct: 3
},
{
  id: 180,
  category: "Logical reasoning",
  question_en: "Find the next number: 7, 14, 28, 56, ?",
  question_hi: "अगली संख्या ज्ञात करें: 7, 14, 28, 56, ?",
  options_en: ["84", "98", "112", "120"],
  options_hi: ["84", "98", "112", "120"],
  correct: 2
},
{
  id: 181,
  category: "Logical reasoning",
  question_en: "Which one is different?",
  question_hi: "कौन-सा भिन्न है?",
  options_en: ["Iron", "Gold", "Silver", "Plastic"],
  options_hi: ["लोहा", "सोना", "चाँदी", "प्लास्टिक"],
  correct: 3
},
{
  id: 182,
  category: "science",
  question_en: "Which part of the brain controls balance and posture?",
  question_hi: "मस्तिष्क का कौन-सा भाग संतुलन और शरीर की मुद्रा को नियंत्रित करता है?",
  options_en: ["Cerebrum", "Medulla", "Cerebellum", "Spinal cord"],
  options_hi: ["सेरिब्रम", "मेडुला", "सेरिबेलम", "स्पाइनल कॉर्ड"],
  correct: 2
},
{
  id: 183,
  category: "science",
  question_en: "The chemical formula of washing soda is:",
  question_hi: "वाशिंग सोडा का रासायनिक सूत्र क्या है?",
  options_en: ["NaHCO3", "Na2CO3·10H2O", "NaCl", "CaCO3"],
  options_hi: ["NaHCO3", "Na2CO3·10H2O", "NaCl", "CaCO3"],
  correct: 1
},
{
  id: 184,
  category: "science",
  question_en: "Which mirror is used in vehicles as rear view mirror?",
  question_hi: "वाहनों में रियर व्यू मिरर के रूप में कौन-सा दर्पण प्रयोग किया जाता है?",
  options_en: ["Concave mirror", "Convex mirror", "Plane mirror", "Cylindrical mirror"],
  options_hi: ["अवतल दर्पण", "उत्तल दर्पण", "समतल दर्पण", "बेलनाकार दर्पण"],
  correct: 1
},
{
  id: 185,
  category: "science",
  question_en: "Which gas is released during photosynthesis?",
  question_hi: "प्रकाश संश्लेषण के दौरान कौन-सी गैस निकलती है?",
  options_en: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"],
  options_hi: ["कार्बन डाइऑक्साइड", "ऑक्सीजन", "नाइट्रोजन", "हाइड्रोजन"],
  correct: 1
},
{
  id: 186,
  category: "science",
  question_en: "What is the SI unit of electric current?",
  question_hi: "विद्युत धारा की SI इकाई क्या है?",
  options_en: ["Volt", "Ohm", "Ampere", "Watt"],
  options_hi: ["वोल्ट", "ओम", "एम्पियर", "वाट"],
  correct: 2
},
{
  id: 187,
  category: "science",
  question_en: "Which acid is present in vinegar?",
  question_hi: "सिरके में कौन-सा अम्ल पाया जाता है?",
  options_en: ["Citric acid", "Lactic acid", "Acetic acid", "Formic acid"],
  options_hi: ["साइट्रिक अम्ल", "लैक्टिक अम्ल", "एसीटिक अम्ल", "फॉर्मिक अम्ल"],
  correct: 2
},
{
  id: 188,
  category: "science",
  question_en: "Which organ purifies blood in human body?",
  question_hi: "मानव शरीर में रक्त को शुद्ध करने वाला अंग कौन-सा है?",
  options_en: ["Heart", "Lungs", "Kidney", "Liver"],
  options_hi: ["हृदय", "फेफड़े", "गुर्दा", "यकृत"],
  correct: 2
},
{
  id: 189,
  category: "science",
  question_en: "The focal length of a plane mirror is:",
  question_hi: "समतल दर्पण की फोकस दूरी होती है:",
  options_en: ["Zero", "Infinity", "Equal to radius", "Half of radius"],
  options_hi: ["शून्य", "अनंत", "त्रिज्या के बराबर", "त्रिज्या का आधा"],
  correct: 1
},
{
  id: 190,
  category: "science",
  question_en: "Which metal is liquid at room temperature?",
  question_hi: "कमरे के तापमान पर कौन-सी धातु द्रव होती है?",
  options_en: ["Iron", "Mercury", "Sodium", "Aluminium"],
  options_hi: ["लोहा", "पारा", "सोडियम", "एल्युमिनियम"],
  correct: 1
},
{
  id: 191,
  category: "science",
  question_en: "Which part of the plant conducts prepared food?",
  question_hi: "पौधे का कौन-सा भाग तैयार भोजन का परिवहन करता है?",
  options_en: ["Xylem", "Phloem", "Root", "Stem"],
  options_hi: ["जाइलम", "फ्लोएम", "जड़", "तना"],
  correct: 1
},
{
  id: 192,
  category: "sociology",
  question_en: "Sustainable development focuses on:",
  question_hi: "सतत विकास किस पर केंद्रित है?",
  options_en: ["Present needs only", "Future needs only", "Present and future needs", "Economic growth only"],
  options_hi: ["केवल वर्तमान आवश्यकताएँ", "केवल भविष्य की आवश्यकताएँ", "वर्तमान व भविष्य दोनों", "केवल आर्थिक विकास"],
  correct: 2
},
{
  id: 193,
  category: "sociology",
  question_en: "Sacred and profane concepts were given by:",
  question_hi: "पवित्र और अपवित्र की अवधारणा किसने दी?",
  options_en: ["Weber", "Marx", "Durkheim", "Parsons"],
  options_hi: ["वेबर", "मार्क्स", "दुर्कीम", "पार्सन्स"],
  correct: 2
},
{
  id: 194,
  category: "sociology",
  question_en: "Marriage is considered as:",
  question_hi: "विवाह को किस रूप में माना जाता है?",
  options_en: ["Legal contract", "Social institution", "Economic exchange", "Political system"],
  options_hi: ["कानूनी अनुबंध", "सामाजिक संस्था", "आर्थिक विनिमय", "राजनीतिक व्यवस्था"],
  correct: 1
},
{
  id: 195,
  category: "sociology",
  question_en: "Social stratification is based on:",
  question_hi: "सामाजिक स्तरीकरण किस पर आधारित है?",
  options_en: ["Equality", "Hierarchy", "Similarity", "Uniformity"],
  options_hi: ["समानता", "क्रमबद्धता", "समानता", "एकरूपता"],
  correct: 1
},
{
  id: 196,
  category: "economics",
  question_en: "Primary function of money is",
  question_hi: "मुद्रा का प्राथमिक कार्य है",
  options_en: ["Store of value", "Unit of account", "Medium of exchange", "Deferred payment"],
  options_hi: ["मूल्य संचय", "लेखा इकाई", "विनिमय का माध्यम", "स्थगित भुगतान"],
  correct: 2
},
{
  id: 197,
  category: "economics",
  question_en: "Repo rate is a tool of",
  question_hi: "रेपो दर किसका उपकरण है",
  options_en: ["Fiscal policy", "Credit control", "Trade policy", "Income policy"],
  options_hi: ["राजकोषीय नीति", "साख नियंत्रण", "व्यापार नीति", "आय नीति"],
  correct: 1
},
{
  id: 198,
  category: "BEd",
  question_en: "Peace education mainly promotes:",
  question_hi: "शांति शिक्षा मुख्य रूप से किसे बढ़ावा देती है?",
  options_en: ["Violence", "Conflict resolution", "Competition", "Isolation"],
  options_hi: ["हिंसा", "संघर्ष समाधान", "प्रतिस्पर्धा", "एकाकीपन"],
  correct: 1
},
{
  id: 199,
  category: "BEd",
  question_en: "Guidance is preventive in nature because it:",
  question_hi: "मार्गदर्शन निवारक प्रकृति का होता है क्योंकि यह:",
  options_en: ["Solves problems later", "Prevents problems", "Punishes students", "Ignores needs"],
  options_hi: ["बाद में समस्या हल करता है", "समस्याओं को रोकता है", "छात्रों को दंड देता है", "आवश्यकताओं की अनदेखी करता है"],
  correct: 1
},
{
  id: 200,
  category: "gk",
  question_en: "Which river forms the largest delta in the world?",
  question_hi: "विश्व का सबसे बड़ा डेल्टा किस नदी द्वारा बनाया गया है?",
  options_en: ["Amazon", "Nile", "Ganga-Brahmaputra", "Mississippi"],
  options_hi: ["अमेज़न", "नील", "गंगा-ब्रह्मपुत्र", "मिसिसिपी"],
  correct: 2
}



  
];

export default questions;








// const questions = [
//   {
//     id: 1,
//     category: "English Grammar",
//     question_en: "Which part of speech is 'before' in the sentence: He came before the appointed time?",
//     question_hi: "वाक्य में 'before' कौन सा part of speech है?",
//     options_en: ["Adverb", "Adjective", "Preposition", "Noun"],
//     options_hi: ["क्रिया विशेषण", "विशेषण", "संबंध सूचक अव्यय", "संज्ञा"],
//     correct: 2
//   },
//   {
//     id: 2,
//     category: "English Grammar",
//     question_en: "The clause 'that he is dead' is:",
//     question_hi: "'कि वह मर चुका है' कौन सा उपवाक्य है?",
//     options_en: ["Co-ordinate clause", "Noun clause", "Adverb clause", "Adjective clause"],
//     options_hi: ["समन्वयी", "संज्ञा उपवाक्य", "क्रिया विशेषण उपवाक्य", "विशेषण उपवाक्य"],
//     correct: 1
//   },
//   {
//     id: 3,
//     category: "Hindi Grammar",
//     question_en: "—",
//     question_hi: "‘लड़का तेज़ दौड़ता है।’ में ‘तेज़’ कौन सा शब्द भेद है?",
//     options_en: ["—", "—", "—", "—"],
//     options_hi: ["संज्ञा", "विशेषण", "क्रिया विशेषण", "सर्वनाम"],
//     correct: 2
//   },
//   {
//     id: 4,
//     category: "Hindi Grammar",
//     question_en: "—",
//     question_hi: "‘राम ने फल खाया।’ में कर्ता कौन है?",
//     options_en: ["—", "—", "—", "—"],
//     options_hi: ["राम", "फल", "खाया", "ने"],
//     correct: 0
//   },
//   {
//     id: 5,
//     category: "English Grammar",
//     question_en: "Identify the tense: She has finished her work.",
//     question_hi: "She has finished her work. यह कौन सा काल है?",
//     options_en: ["Simple Present", "Present Continuous", "Present Perfect", "Past Perfect"],
//     options_hi: ["सामान्य वर्तमान", "वर्तमान अपूर्ण", "वर्तमान पूर्ण", "भूत पूर्ण"],
//     correct: 2
//   },

//   {
//     id: 6,
//     category: "Hindi Grammar",
//     question_en: "—",
//     question_hi: "‘पुस्तकें’ शब्द का वचन क्या है?",
//     options_en: ["—", "—", "—", "—"],
//     options_hi: ["एकवचन", "बहुवचन", "उत्तम पुरुष", "मध्यम पुरुष"],
//     correct: 1
//   },
//   {
//     id: 7,
//     category: "English Grammar",
//     question_en: "Choose the correct passive voice: He wrote a letter.",
//     question_hi: "He wrote a letter का सही passive voice चुनिए।",
//     options_en: [
//       "A letter is written by him",
//       "A letter was written by him",
//       "A letter has written by him",
//       "A letter had written by him"
//     ],
//     options_hi: [
//       "पत्र उसके द्वारा लिखा जाता है",
//       "पत्र उसके द्वारा लिखा गया",
//       "पत्र उसके द्वारा लिखा है",
//       "पत्र उसके द्वारा लिखा जा चुका था"
//     ],
//     correct: 1
//   },
//   {
//     id: 8,
//     category: "Hindi Grammar",
//     question_en: "—",
//     question_hi: "‘जो लड़का खड़ा है, वह मेरा भाई है।’ में कौन सा उपवाक्य है?",
//     options_en: ["—", "—", "—", "—"],
//     options_hi: ["संज्ञा उपवाक्य", "विशेषण उपवाक्य", "क्रिया विशेषण उपवाक्य", "समन्वयी उपवाक्य"],
//     correct: 1
//   },
//   {
//     id: 9,
//     category: "English Grammar",
//     question_en: "Choose the correct article: ___ honest man is respected.",
//     question_hi: "___ honest man is respected. सही article चुनिए।",
//     options_en: ["A", "An", "The", "No article"],
//     options_hi: ["A", "An", "The", "कोई नहीं"],
//     correct: 1
//   },
//   {
//     id: 10,
//     category: "Hindi Grammar",
//     question_en: "—",
//     question_hi: "‘सुंदर’ शब्द का विलोम क्या है?",
//     options_en: ["—", "—", "—", "—"],
//     options_hi: ["कुरूप", "भव्य", "आकर्षक", "मनोहर"],
//     correct: 0
//   },

//   {
//     id: 11,
//     category: "English Grammar",
//     question_en: "Choose the correct synonym of 'Rapid'.",
//     question_hi: "'Rapid' का सही पर्यायवाची चुनिए।",
//     options_en: ["Slow", "Fast", "Weak", "Late"],
//     options_hi: ["धीमा", "तेज़", "कमज़ोर", "देर"],
//     correct: 1
//   },
//   {
//     id: 12,
//     category: "Hindi Grammar",
//     question_en: "—",
//     question_hi: "‘विद्यालय’ शब्द कौन सा है?",
//     options_en: ["—", "—", "—", "—"],
//     options_hi: ["संज्ञा", "सर्वनाम", "क्रिया", "विशेषण"],
//     correct: 0
//   },
//   {
//     id: 13,
//     category: "English Grammar",
//     question_en: "Identify the correct indirect speech: He said, “I am tired.”",
//     question_hi: "He said, “I am tired.” का सही indirect speech चुनिए।",
//     options_en: [
//       "He said that he is tired",
//       "He said that I was tired",
//       "He said that he was tired",
//       "He says that he was tired"
//     ],
//     options_hi: [
//       "उसने कहा कि वह थका है",
//       "उसने कहा कि मैं थका था",
//       "उसने कहा कि वह थका था",
//       "वह कहता है कि वह थका था"
//     ],
//     correct: 2
//   },
//   {
//     id: 14,
//     category: "Hindi Grammar",
//     question_en: "—",
//     question_hi: "‘खाना’ शब्द किस प्रकार की क्रिया है?",
//     options_en: ["—", "—", "—", "—"],
//     options_hi: ["सकर्मक", "अकर्मक", "संयुक्त", "प्रेरणार्थक"],
//     correct: 0
//   },
//   {
//     id: 15,
//     category: "English Grammar",
//     question_en: "Choose the correct preposition: He is fond ___ music.",
//     question_hi: "He is fond ___ music. सही preposition चुनिए।",
//     options_en: ["of", "for", "with", "to"],
//     options_hi: ["का", "के लिए", "के साथ", "को"],
//     correct: 0
//   },

//   {
//     id: 16,
//     category: "Hindi Grammar",
//     question_en: "—",
//     question_hi: "‘मैं, तुम, वह’ किस भेद के उदाहरण हैं?",
//     options_en: ["—", "—", "—", "—"],
//     options_hi: ["संज्ञा", "सर्वनाम", "विशेषण", "क्रिया"],
//     correct: 1
//   },
//   {
//     id: 17,
//     category: "English Grammar",
//     question_en: "Choose the correct plural of 'Child'.",
//     question_hi: "'Child' का बहुवचन चुनिए।",
//     options_en: ["Childs", "Children", "Childrens", "Childes"],
//     options_hi: ["—", "—", "—", "—"],
//     correct: 1
//   },
//   {
//     id: 18,
//     category: "Hindi Grammar",
//     question_en: "—",
//     question_hi: "‘धीरे-धीरे’ कौन सा शब्द है?",
//     options_en: ["—", "—", "—", "—"],
//     options_hi: ["संज्ञा", "विशेषण", "क्रिया विशेषण", "सर्वनाम"],
//     correct: 2
//   },
//   {
//     id: 19,
//     category: "English Grammar",
//     question_en: "Identify the kind of sentence: Please help me.",
//     question_hi: "Please help me. यह कौन सा वाक्य है?",
//     options_en: ["Assertive", "Interrogative", "Imperative", "Exclamatory"],
//     options_hi: ["कथनात्मक", "प्रश्नवाचक", "आज्ञार्थक", "विस्मयादिबोधक"],
//     correct: 2
//   },
//   {
//     id: 20,
//     category: "Hindi Grammar",
//     question_en: "—",
//     question_hi: "‘भारत हमारा देश है।’ में विधेय कौन है?",
//     options_en: ["—", "—", "—", "—"],
//     options_hi: ["भारत", "हमारा", "देश है", "देश"],
//     correct: 2
//   },
//   {
//     id: 21,
//     category: "HP GK",
//     question_en: "The first hydroelectric project in the Western Himalayas was located at?",
//     question_hi: "पश्चिमी हिमालय में पहला जलविद्युत परियोजना कहाँ स्थित थी?",
//     options_en: ["Mandi", "Joginder Nagar", "Pandoh", "Bilaspur"],
//     options_hi: ["मंडी", "जोगिंदर नगर", "पंडोह", "बिलासपुर"],
//     correct: 1
//   },
//   {
//     id: 22,
//     category: "HP GK",
//     question_en: "Which district is the largest apple producer in Himachal Pradesh?",
//     question_hi: "हिमाचल प्रदेश का सर्वाधिक सेब उत्पादक जिला कौन-सा है?",
//     options_en: ["Kinnaur", "Kullu", "Shimla", "Mandi"],
//     options_hi: ["किन्नौर", "कुल्लू", "शिमला", "मंडी"],
//     correct: 2
//   },
//   {
//     id: 23,
//     category: "Education",
//     question_en: "SCERT of Himachal Pradesh is located at?",
//     question_hi: "हिमाचल प्रदेश की SCERT कहाँ स्थित है?",
//     options_en: ["Shimla", "Mandi", "Dharamshala", "Solan"],
//     options_hi: ["शिमला", "मंडी", "धर्मशाला", "सोलन"],
//     correct: 0
//   },
//   {
//     id: 24,
//     category: "Current Affairs",
//     question_en: "Who was the first Himachali associated with the West?",
//     question_hi: "पश्चिम से संबंधित पहला हिमाचलवासी कौन था?",
//     options_en: ["Kala Ram", "Khushwant Singh", "Dr. Y.S. Parmar", "Dr. D.R. Sanna"],
//     options_hi: ["काला राम", "खुशवंत सिंह", "डॉ. वाई. एस. परमार", "डॉ. डी. आर. सन्ना"],
//     correct: 1
//   },
//   {
//     id: 25,
//     category: "Census",
//     question_en: "According to Census 2011, population density of Himachal Pradesh is?",
//     question_hi: "जनगणना 2011 के अनुसार हिमाचल प्रदेश का जनसंख्या घनत्व कितना है?",
//     options_en: ["109", "110", "121", "123"],
//     options_hi: ["109", "110", "121", "123"],
//     correct: 0
//   },

//   {
//     id: 26,
//     category: "Ancient History",
//     question_en: "Who founded the Kuka Movement?",
//     question_hi: "कूका आंदोलन के संस्थापक कौन थे?",
//     options_en: ["Baba Ram Singh", "Maharaja Dalip Singh", "Bhagat Singh", "Abdul Wahid"],
//     options_hi: ["बाबा राम सिंह", "महाराजा दलिप सिंह", "भगत सिंह", "अब्दुल वाहिद"],
//     correct: 0
//   },
//   {
//     id: 27,
//     category: "Modern History",
//     question_en: "Where was Bal Gangadhar Tilak imprisoned in 1908?",
//     question_hi: "1908 में बाल गंगाधर तिलक को कहाँ कारावास हुआ?",
//     options_en: ["Naini Jail", "Mandlay Jail", "Aligarh Jail", "Singapore"],
//     options_hi: ["नैनी जेल", "मांडले जेल", "अलीगढ़ जेल", "सिंगापुर"],
//     correct: 1
//   },
//   {
//     id: 28,
//     category: "Ancient History",
//     question_en: "Indus Valley Civilization is believed to have existed till?",
//     question_hi: "सिंधु घाटी सभ्यता का समय-काल माना जाता है?",
//     options_en: ["800 BC", "1000 BC", "1200 BC", "1400 BC"],
//     options_hi: ["800 ई.पू.", "1000 ई.पू.", "1200 ई.पू.", "1400 ई.पू."],
//     correct: 3
//   },
//   {
//     id: 29,
//     category: "Ancient History",
//     question_en: "Major deity of Sangam Age was?",
//     question_hi: "संगम युग के प्रमुख देव कौन थे?",
//     options_en: ["Vishnu", "Murugan", "Shiva", "Indra"],
//     options_hi: ["विष्णु", "मुरुगन", "शिव", "इंद्र"],
//     correct: 1
//   },
//   {
//     id: 30,
//     category: "Ancient History",
//     question_en: "Which religion uses the Triratna symbol?",
//     question_hi: "त्रिरत्न प्रतीक किस धर्म से संबंधित है?",
//     options_en: ["Hinduism", "Buddhism", "Jainism", "Islam"],
//     options_hi: ["हिंदू धर्म", "बौद्ध धर्म", "जैन धर्म", "इस्लाम"],
//     correct: 1
//   },

//   {
//     id: 31,
//     category: "Medieval History",
//     question_en: "Who defeated Humayun in the Battle of Chausa (1539)?",
//     question_hi: "1539 की चौसा की लड़ाई में हुमायूँ को किसने हराया?",
//     options_en: ["Sher Shah Suri", "Akbar", "Babur", "Ibrahim Lodi"],
//     options_hi: ["शेरशाह सूरी", "अकबर", "बाबर", "इब्राहिम लोदी"],
//     correct: 0
//   },
//   {
//     id: 32,
//     category: "Modern History",
//     question_en: "In which year did the East India Company establish its factory in Bengal?",
//     question_hi: "ईस्ट इंडिया कंपनी ने बंगाल में फैक्टरी किस वर्ष स्थापित की?",
//     options_en: ["1650", "1651", "1652", "1649"],
//     options_hi: ["1650", "1651", "1652", "1649"],
//     correct: 1
//   },
//   {
//     id: 33,
//     category: "Ancient History",
//     question_en: "Which Mauryan site is not related to architecture?",
//     question_hi: "निम्न में से कौन मौर्य काल की स्थापत्य कला से संबंधित नहीं है?",
//     options_en: ["Tamralipti", "Bharhut", "Sanchi", "Vedas"],
//     options_hi: ["ताम्रलिप्ति", "भारहुत", "सांची", "वेद"],
//     correct: 3
//   },
//   {
//     id: 34,
//     category: "Ancient History",
//     question_en: "Meaning of 'Nibandh' in Sanskrit is?",
//     question_hi: "संस्कृत में ‘निबंध’ का अर्थ क्या है?",
//     options_en: ["Stories of Gods", "Essay on a topic", "Social customs", "Vedic history"],
//     options_hi: ["ईश्वर कथाएँ", "एक विषय पर लेख", "रीति-रिवाज", "वैदिक इतिहास"],
//     correct: 1
//   },
//   {
//     id: 35,
//     category: "Ancient History",
//     question_en: "Which element is not represented by Triratna symbol?",
//     question_hi: "त्रिरत्न प्रतीक किसे प्रदर्शित नहीं करता?",
//     options_en: ["Dharma", "Nirvana", "Sangha", "Buddha"],
//     options_hi: ["धर्म", "निर्वाण", "संघ", "बुद्ध"],
//     correct: 1
//   },

//   {
//     id: 36,
//     category: "HP GK",
//     question_en: "Who fought the Battle of Rohtang in Chamba?",
//     question_hi: "चम्बा में रोहतांग की लड़ाई किसने लड़ी?",
//     options_en: ["Veer Singh", "Jaychand Singh", "Sahil Varman", "Lakshman Varman"],
//     options_hi: ["वीर सिंह", "जयचंद सिंह", "साहिल वर्मन", "लक्ष्मण वर्मन"],
//     correct: 0
//   },
//   {
//     id: 37,
//     category: "HP GK",
//     question_en: "Bangana was established by Guru Gobind Singh and which ruler?",
//     question_hi: "बंगाणा की स्थापना गुरु गोविंद सिंह और किस राजा ने की?",
//     options_en: ["Bilaspur", "Kangra", "Mandi", "Nalagarh"],
//     options_hi: ["बिलासपुर", "कांगड़ा", "मंडी", "नालागढ़"],
//     correct: 0
//   },
//   {
//     id: 38,
//     category: "HP GK",
//     question_en: "Chamba state came under British rule in which year?",
//     question_hi: "चम्बा राज्य किस वर्ष ब्रिटिश आधिपत्य में आया?",
//     options_en: ["1815", "1858", "1905", "1935"],
//     options_hi: ["1815", "1858", "1905", "1935"],
//     correct: 3
//   },
//   {
//     id: 39,
//     category: "HP GK",
//     question_en: "Shobha Singh Katlwadi is located at?",
//     question_hi: "शोभा सिंह कतलवादी कहाँ स्थित है?",
//     options_en: ["Nadaun", "Nurpur", "Manali", "Ambeta"],
//     options_hi: ["नादौन", "नूरपुर", "मनाली", "अंबेटा"],
//     correct: 3
//   },
//   {
//     id: 40,
//     category: "HP GK",
//     question_en: "Himachal Pradesh Secretariat is located in which historic building?",
//     question_hi: "हिमाचल प्रदेश का राज्य सचिवालय किस ऐतिहासिक भवन में स्थित है?",
//     options_en: ["Buck House", "Ellis", "Bank House", "None"],
//     options_hi: ["बक हाउस", "एलिस", "बैंक हाउस", "कोई नहीं"],
//     correct: 1
//   },
//   {
//     id: 41,
//     category: "Polity",
//     question_en: "Which body is called the guardian of the Constitution of India?",
//     question_hi: "भारत के संविधान का संरक्षक किसे कहा जाता है?",
//     options_en: ["President", "Prime Minister", "Supreme Court", "Parliament"],
//     options_hi: ["राष्ट्रपति", "प्रधानमंत्री", "सर्वोच्च न्यायालय", "संसद"],
//     correct: 2
//   },
//   {
//     id: 42,
//     category: "Polity",
//     question_en: "Who decides whether a bill is a Money Bill or not?",
//     question_hi: "कोई विधेयक धन विधेयक है या नहीं, यह कौन निर्णय करता है?",
//     options_en: ["President", "Prime Minister", "Speaker of Lok Sabha", "Supreme Court"],
//     options_hi: ["राष्ट्रपति", "प्रधानमंत्री", "लोकसभा अध्यक्ष", "सर्वोच्च न्यायालय"],
//     correct: 2
//   },
//   {
//     id: 43,
//     category: "Polity",
//     question_en: "Under which Article is the formation of Legislative Council mentioned?",
//     question_hi: "राज्य में विधान परिषद के गठन की प्रक्रिया किस अनुच्छेद में है?",
//     options_en: ["69", "169", "79", "249"],
//     options_hi: ["69", "169", "79", "249"],
//     correct: 1
//   },
//   {
//     id: 44,
//     category: "Polity",
//     question_en: "The Council of Ministers is collectively responsible to?",
//     question_hi: "मंत्री परिषद किसके प्रति उत्तरदायी होती है?",
//     options_en: ["President", "Prime Minister", "Lok Sabha", "Rajya Sabha"],
//     options_hi: ["राष्ट्रपति", "प्रधानमंत्री", "लोकसभा", "राज्यसभा"],
//     correct: 2
//   },
//   {
//     id: 45,
//     category: "Polity",
//     question_en: "73rd Constitutional Amendment relates to?",
//     question_hi: "73वाँ संविधान संशोधन किससे संबंधित है?",
//     options_en: ["Municipalities", "Panchayati Raj", "Fundamental Rights", "Emergency"],
//     options_hi: ["नगरपालिका", "पंचायती राज", "मौलिक अधिकार", "आपातकाल"],
//     correct: 1
//   },

//   {
//     id: 46,
//     category: "Geography",
//     question_en: "Which is the largest ocean on Earth?",
//     question_hi: "पृथ्वी का सबसे बड़ा महासागर कौन-सा है?",
//     options_en: ["Indian Ocean", "Atlantic Ocean", "Pacific Ocean", "Arctic Ocean"],
//     options_hi: ["हिन्द महासागर", "अटलांटिक महासागर", "प्रशांत महासागर", "आर्कटिक महासागर"],
//     correct: 2
//   },
//   {
//     id: 47,
//     category: "Geography",
//     question_en: "Tropic of Cancer passes through how many Indian states?",
//     question_hi: "कर्क रेखा भारत के कितने राज्यों से गुजरती है?",
//     options_en: ["6", "7", "8", "9"],
//     options_hi: ["6", "7", "8", "9"],
//     correct: 2
//   },
//   {
//     id: 48,
//     category: "Geography",
//     question_en: "Which state has the longest coastline in India?",
//     question_hi: "भारत का सबसे लंबा समुद्री तट किस राज्य का है?",
//     options_en: ["Tamil Nadu", "Maharashtra", "Andhra Pradesh", "Gujarat"],
//     options_hi: ["तमिलनाडु", "महाराष्ट्र", "आंध्र प्रदेश", "गुजरात"],
//     correct: 3
//   },
//   {
//     id: 49,
//     category: "Geography",
//     question_en: "Indian Standard Time is based on which longitude?",
//     question_hi: "भारतीय मानक समय किस देशांतर पर आधारित है?",
//     options_en: ["80°30′E", "82°30′E", "85°30′E", "90°30′E"],
//     options_hi: ["80°30′ पूर्व", "82°30′ पूर्व", "85°30′ पूर्व", "90°30′ पूर्व"],
//     correct: 1
//   },
//   {
//     id: 50,
//     category: "Geography",
//     question_en: "Which place receives the highest rainfall in India?",
//     question_hi: "भारत में सर्वाधिक वर्षा वाला स्थान कौन-सा है?",
//     options_en: ["Darjeeling", "Mawsynram", "Shillong", "Kodaikanal"],
//     options_hi: ["दार्जिलिंग", "मासिनराम", "शिलांग", "कोडाइकनाल"],
//     correct: 1
//   },

//   {
//     id: 51,
//     category: "Economics",
//     question_en: "Who is known as the father of Green Revolution in India?",
//     question_hi: "भारत में हरित क्रांति का जनक किसे कहा जाता है?",
//     options_en: ["Norman Borlaug", "M.S. Swaminathan", "Verghese Kurien", "C. Subramaniam"],
//     options_hi: ["नॉर्मन बोरलॉग", "एम. एस. स्वामीनाथन", "वर्गीज़ कुरियन", "सी. सुब्रमण्यम"],
//     correct: 1
//   },
//   {
//     id: 52,
//     category: "Economics",
//     question_en: "Which crop is mainly associated with Green Revolution?",
//     question_hi: "हरित क्रांति मुख्यतः किस फसल से संबंधित है?",
//     options_en: ["Rice", "Wheat", "Maize", "Jowar"],
//     options_hi: ["चावल", "गेहूँ", "मक्का", "ज्वार"],
//     correct: 1
//   },
//   {
//     id: 53,
//     category: "Economics",
//     question_en: "White Revolution is related to which sector?",
//     question_hi: "श्वेत क्रांति किस क्षेत्र से संबंधित है?",
//     options_en: ["Agriculture", "Milk Production", "Industry", "Fisheries"],
//     options_hi: ["कृषि", "दूध उत्पादन", "उद्योग", "मत्स्य पालन"],
//     correct: 1
//   },
//   {
//     id: 54,
//     category: "Economics",
//     question_en: "Which state is the largest coffee producer in India?",
//     question_hi: "भारत का सबसे बड़ा कॉफी उत्पादक राज्य कौन-सा है?",
//     options_en: ["Kerala", "Tamil Nadu", "Karnataka", "Andhra Pradesh"],
//     options_hi: ["केरल", "तमिलनाडु", "कर्नाटक", "आंध्र प्रदेश"],
//     correct: 2
//   },
//   {
//     id: 55,
//     category: "Economics",
//     question_en: "Which institution replaced the Planning Commission?",
//     question_hi: "योजना आयोग का स्थान किस संस्था ने लिया?",
//     options_en: ["Finance Commission", "NITI Aayog", "RBI", "Economic Council"],
//     options_hi: ["वित्त आयोग", "नीति आयोग", "आरबीआई", "आर्थिक परिषद"],
//     correct: 1
//   },

//   {
//     id: 56,
//     category: "Sociology",
//     question_en: "Which concept refers to coexistence in society?",
//     question_hi: "समाज में सह-अस्तित्व की अवधारणा किससे संबंधित है?",
//     options_en: ["Conflict", "Competition", "Coexistence", "Exploitation"],
//     options_hi: ["संघर्ष", "प्रतिस्पर्धा", "सह-अस्तित्व", "शोषण"],
//     correct: 2
//   },
//   {
//     id: 57,
//     category: "Sociology",
//     question_en: "Which institution is the primary unit of society?",
//     question_hi: "समाज की प्राथमिक इकाई कौन-सी है?",
//     options_en: ["School", "State", "Family", "Market"],
//     options_hi: ["विद्यालय", "राज्य", "परिवार", "बाज़ार"],
//     correct: 2
//   },
//   {
//     id: 58,
//     category: "Sociology",
//     question_en: "Who is considered the father of Sociology?",
//     question_hi: "समाजशास्त्र का जनक किसे माना जाता है?",
//     options_en: ["Karl Marx", "Auguste Comte", "Max Weber", "Durkheim"],
//     options_hi: ["कार्ल मार्क्स", "ऑगस्ट कॉम्टे", "मैक्स वेबर", "दुर्कीम"],
//     correct: 1
//   },
//   {
//     id: 59,
//     category: "Sociology",
//     question_en: "Which term refers to rules and customs of society?",
//     question_hi: "समाज के नियमों और रीति-रिवाजों को क्या कहा जाता है?",
//     options_en: ["Norms", "Culture", "Values", "Status"],
//     options_hi: ["मानदंड", "संस्कृति", "मूल्य", "स्थिति"],
//     correct: 0
//   },
//   {
//     id: 60,
//     category: "Sociology",
//     question_en: "Which process transfers culture from one generation to another?",
//     question_hi: "संस्कृति को एक पीढ़ी से दूसरी पीढ़ी में स्थानांतरित करने की प्रक्रिया क्या कहलाती है?",
//     options_en: ["Globalization", "Socialization", "Modernization", "Westernization"],
//     options_hi: ["वैश्वीकरण", "सामाजीकरण", "आधुनिकीकरण", "पाश्चात्यकरण"],
//     correct: 1
//   },
//   {
//     id: 61,
//     category: "Modern History",
//     question_en: "Who founded the Kuka Movement?",
//     question_hi: "कूका आंदोलन के संस्थापक कौन थे?",
//     options_en: ["Baba Ram Singh", "Maharaja Dalip Singh", "Bhagat Singh", "Lala Lajpat Rai"],
//     options_hi: ["बाबा राम सिंह", "महाराजा दलिप सिंह", "भगत सिंह", "लाला लाजपत राय"],
//     correct: 0
//   },
//   {
//     id: 62,
//     category: "Modern History",
//     question_en: "In which jail was Bal Gangadhar Tilak imprisoned in 1908?",
//     question_hi: "1908 में बाल गंगाधर तिलक को किस जेल में बंद किया गया था?",
//     options_en: ["Naini Jail", "Mandlay Jail", "Yerwada Jail", "Alipore Jail"],
//     options_hi: ["नैनी जेल", "मांडले जेल", "येरवाड़ा जेल", "अलीपुर जेल"],
//     correct: 1
//   },
//   {
//     id: 63,
//     category: "Geography",
//     question_en: "Sun rays always fall obliquely in which part of India?",
//     question_hi: "भारत के किस भाग में सूर्य की किरणें हमेशा तिरछी पड़ती हैं?",
//     options_en: ["Southern India", "Northern India", "Central India", "Eastern India"],
//     options_hi: ["दक्षिण भारत", "उत्तर भारत", "मध्य भारत", "पूर्वी भारत"],
//     correct: 1
//   },
//   {
//     id: 64,
//     category: "Geography",
//     question_en: "Terrace farming is mainly practiced in which region?",
//     question_hi: "सीढ़ीदार खेती मुख्यतः किस क्षेत्र में की जाती है?",
//     options_en: ["Northern Himalayas", "Deccan Plateau", "Coastal Plains", "Desert Region"],
//     options_hi: ["उत्तरी हिमालय", "दक्कन पठार", "तटीय मैदान", "मरुस्थलीय क्षेत्र"],
//     correct: 0
//   },
//   {
//     id: 65,
//     category: "Geography",
//     question_en: "Indus-Ganga plains are examples of which type of plains?",
//     question_hi: "सिंधु–गंगा मैदान किस प्रकार के मैदानों के उदाहरण हैं?",
//     options_en: ["Structural plains", "Depositional plains", "Erosional plains", "Delta plains"],
//     options_hi: ["संरचनात्मक मैदान", "निक्षेपित मैदान", "अपरदन मैदान", "डेल्टा मैदान"],
//     correct: 1
//   },
//   {
//     id: 66,
//     category: "Geography",
//     question_en: "Which river forms the largest delta in India?",
//     question_hi: "भारत में सबसे बड़ा डेल्टा कौन-सी नदी बनाती है?",
//     options_en: ["Krishna", "Mahanadi", "Godavari", "Ganga"],
//     options_hi: ["कृष्णा", "महानदी", "गोदावरी", "गंगा"],
//     correct: 3
//   },
//   {
//     id: 67,
//     category: "Philosophy",
//     question_en: "Materialism is mainly based on which approach?",
//     question_hi: "भौतिकवाद मुख्यतः किस दृष्टिकोण पर आधारित है?",
//     options_en: ["Spiritual", "Scientific", "Mythological", "Traditional"],
//     options_hi: ["आध्यात्मिक", "वैज्ञानिक", "पौराणिक", "पारंपरिक"],
//     correct: 1
//   },
//   {
//     id: 68,
//     category: "Economics",
//     question_en: "Which is the most important oil producing state in India?",
//     question_hi: "भारत का सबसे महत्वपूर्ण तेल उत्पादक राज्य कौन-सा है?",
//     options_en: ["Rajasthan", "Assam", "Gujarat", "Bihar"],
//     options_hi: ["राजस्थान", "असम", "गुजरात", "बिहार"],
//     correct: 1
//   },
//   {
//     id: 69,
//     category: "Economics",
//     question_en: "Coal in Jharkhand is mainly used for?",
//     question_hi: "झारखंड में कोयला मुख्यतः किस लिए उपयोग किया जाता है?",
//     options_en: ["Textile industry", "Energy production", "Cement industry", "Chemical industry"],
//     options_hi: ["वस्त्र उद्योग", "ऊर्जा उत्पादन", "सीमेंट उद्योग", "रासायनिक उद्योग"],
//     correct: 1
//   },
//   {
//     id: 70,
//     category: "Agriculture",
//     question_en: "Intensive agriculture is related to which type of land?",
//     question_hi: "शस्य गहन कृषि किस प्रकार की भूमि से संबंधित है?",
//     options_en: ["Shifting cultivation land", "Permanent cultivation land", "Tribal land", "Dry land"],
//     options_hi: ["स्थानांतरी खेती", "स्थानबद्ध खेती", "आदिवासी भूमि", "शुष्क भूमि"],
//     correct: 1
//   },
//   {
//     id: 71,
//     category: "Science",
//     question_en: "Which gas is known as laughing gas?",
//     question_hi: "किस गैस को हँसाने वाली गैस कहा जाता है?",
//     options_en: ["Carbon dioxide", "Nitrogen", "Nitrous oxide", "Oxygen"],
//     options_hi: ["कार्बन डाइऑक्साइड", "नाइट्रोजन", "नाइट्रस ऑक्साइड", "ऑक्सीजन"],
//     correct: 2
//   },
//   {
//     id: 72,
//     category: "Science",
//     question_en: "Which metal is found in liquid state at room temperature?",
//     question_hi: "निम्न में से कौन-सी धातु सामान्य ताप पर द्रव अवस्था में पाई जाती है?",
//     options_en: ["Sodium", "Mercury", "Iron", "Copper"],
//     options_hi: ["सोडियम", "पारा", "लोहा", "तांबा"],
//     correct: 1
//   },
//   {
//     id: 73,
//     category: "Science",
//     question_en: "Where does most of the digestion take place in the human body?",
//     question_hi: "मानव शरीर में पाचन की अधिकांश प्रक्रिया कहाँ होती है?",
//     options_en: ["Stomach", "Large intestine", "Small intestine", "Mouth"],
//     options_hi: ["आमाशय", "बड़ी आँत", "छोटी आँत", "मुख"],
//     correct: 2
//   },
//   {
//     id: 74,
//     category: "Science",
//     question_en: "How many pairs of ribs are present in the human body?",
//     question_hi: "मानव शरीर में पसलियों के कितने जोड़े होते हैं?",
//     options_en: ["10", "11", "12", "13"],
//     options_hi: ["10", "11", "12", "13"],
//     correct: 2
//   },
//   {
//     id: 75,
//     category: "Science",
//     question_en: "What is the pH value of pure water?",
//     question_hi: "शुद्ध जल का pH मान क्या होता है?",
//     options_en: ["5", "6", "7", "8"],
//     options_hi: ["5", "6", "7", "8"],
//     correct: 2
//   },

//   {
//     id: 76,
//     category: "Science",
//     question_en: "Which of the following is a renewable source of energy?",
//     question_hi: "निम्न में से कौन-सा ऊर्जा का नवीकरणीय स्रोत है?",
//     options_en: ["Coal", "Petroleum", "Wind energy", "Natural gas"],
//     options_hi: ["कोयला", "पेट्रोलियम", "पवन ऊर्जा", "प्राकृतिक गैस"],
//     correct: 2
//   },
//   {
//     id: 77,
//     category: "Science",
//     question_en: "What is the SI unit of speed?",
//     question_hi: "गति का SI मात्रक क्या है?",
//     options_en: ["Meter", "Meter/second", "Second", "Newton"],
//     options_hi: ["मीटर", "मीटर/सेकंड", "सेकंड", "न्यूटन"],
//     correct: 1
//   },
//   {
//     id: 78,
//     category: "Science",
//     question_en: "Which planet is known as the Red Planet?",
//     question_hi: "किस ग्रह को लाल ग्रह कहा जाता है?",
//     options_en: ["Venus", "Saturn", "Mars", "Mercury"],
//     options_hi: ["शुक्र", "शनि", "मंगल", "बुध"],
//     correct: 2
//   },
//   {
//     id: 79,
//     category: "Science",
//     question_en: "What is the SI unit of electric current?",
//     question_hi: "विद्युत धारा की SI इकाई क्या है?",
//     options_en: ["Volt", "Ohm", "Ampere", "Watt"],
//     options_hi: ["वोल्ट", "ओम", "एम्पियर", "वाट"],
//     correct: 2
//   },
//   {
//     id: 80,
//     category: "Science",
//     question_en: "What is the chemical formula of water?",
//     question_hi: "जल का रासायनिक सूत्र क्या है?",
//     options_en: ["H₂O", "CO₂", "O₂", "H₂SO₄"],
//     options_hi: ["H₂O", "CO₂", "O₂", "H₂SO₄"],
//     correct: 0
//   },

//   {
//     id: 81,
//     category: "Science",
//     question_en: "What is the normal body temperature of a human?",
//     question_hi: "मनुष्य का सामान्य शरीर तापमान कितना होता है?",
//     options_en: ["36°C", "37°C", "38°C", "39°C"],
//     options_hi: ["36°C", "37°C", "38°C", "39°C"],
//     correct: 1
//   },
//   {
//     id: 82,
//     category: "Science",
//     question_en: "Which of the following is a metalloid?",
//     question_hi: "निम्न में से कौन-सा उपधातु है?",
//     options_en: ["Sodium", "Silicon", "Copper", "Silver"],
//     options_hi: ["सोडियम", "सिलिकॉन", "तांबा", "चाँदी"],
//     correct: 1
//   },
//   {
//     id: 83,
//     category: "Science",
//     question_en: "Speed of light in vacuum is approximately?",
//     question_hi: "निर्वात में प्रकाश का वेग लगभग कितना है?",
//     options_en: ["3×10⁶ m/s", "3×10⁷ m/s", "3×10⁸ m/s", "3×10⁹ m/s"],
//     options_hi: ["3×10⁶ मी/से", "3×10⁷ मी/से", "3×10⁸ मी/से", "3×10⁹ मी/से"],
//     correct: 2
//   },
//   {
//     id: 84,
//     category: "Science",
//     question_en: "Which blood cells carry oxygen in the human body?",
//     question_hi: "मानव शरीर में ऑक्सीजन का वहन कौन करता है?",
//     options_en: ["Plasma", "WBC", "RBC", "Platelets"],
//     options_hi: ["प्लाज्मा", "श्वेत रक्त कण", "लाल रक्त कण", "प्लेटलेट्स"],
//     correct: 2
//   },
//   {
//     id: 85,
//     category: "Science",
//     question_en: "Which is the hardest natural substance?",
//     question_hi: "सबसे कठोर प्राकृतिक पदार्थ कौन-सा है?",
//     options_en: ["Gold", "Diamond", "Iron", "Platinum"],
//     options_hi: ["सोना", "हीरा", "लोहा", "प्लेटिनम"],
//     correct: 1
//   },

//   {
//     id: 86,
//     category: "Science",
//     question_en: "Sound waves are which type of waves?",
//     question_hi: "ध्वनि तरंगें किस प्रकार की तरंगें होती हैं?",
//     options_en: ["Transverse", "Longitudinal", "Electromagnetic", "Light"],
//     options_hi: ["अनुप्रस्थ", "अनुदैर्ध्य", "विद्युत चुम्बकीय", "प्रकाश"],
//     correct: 1
//   },
//   {
//     id: 87,
//     category: "Science",
//     question_en: "Which vitamin is related to eyesight?",
//     question_hi: "निम्न में से कौन-सा विटामिन आँखों से संबंधित है?",
//     options_en: ["Vitamin B", "Vitamin C", "Vitamin D", "Vitamin A"],
//     options_hi: ["विटामिन B", "विटामिन C", "विटामिन D", "विटामिन A"],
//     correct: 3
//   },
//   {
//     id: 88,
//     category: "Science",
//     question_en: "Which acid is found in lemon?",
//     question_hi: "नींबू में कौन-सा अम्ल पाया जाता है?",
//     options_en: ["Tartaric acid", "Acetic acid", "Citric acid", "Lactic acid"],
//     options_hi: ["टार्टरिक अम्ल", "एसिटिक अम्ल", "साइट्रिक अम्ल", "लैक्टिक अम्ल"],
//     correct: 2
//   },
//   {
//     id: 89,
//     category: "Science",
//     question_en: "Which lens is also called a converging lens?",
//     question_hi: "किस लेंस को अभिसारी लेंस भी कहा जाता है?",
//     options_en: ["Concave lens", "Convex lens", "Plane lens", "None"],
//     options_hi: ["अवतल लेंस", "उत्तल लेंस", "समतल लेंस", "कोई नहीं"],
//     correct: 1
//   },
//   {
//     id: 90,
//     category: "Science",
//     question_en: "Which metal is mostly used for electric wiring?",
//     question_hi: "विद्युत तार बनाने में किस धातु का प्रयोग अधिक किया जाता है?",
//     options_en: ["Aluminium", "Copper", "Iron", "Silver"],
//     options_hi: ["एल्युमिनियम", "तांबा", "लोहा", "चाँदी"],
//     correct: 1
//   },

//   {
//     id: 91,
//     category: "Science",
//     question_en: "Which gas is called life-saving gas?",
//     question_hi: "किस गैस को जीवन रक्षक गैस कहा जाता है?",
//     options_en: ["Nitrogen", "Oxygen", "Carbon dioxide", "Hydrogen"],
//     options_hi: ["नाइट्रोजन", "ऑक्सीजन", "कार्बन डाइऑक्साइड", "हाइड्रोजन"],
//     correct: 1
//   },
//   {
//     id: 92,
//     category: "Science",
//     question_en: "Which protein is mainly found in milk?",
//     question_hi: "दूध में पाया जाने वाला मुख्य प्रोटीन कौन-सा है?",
//     options_en: ["Albumin", "Casein", "Globulin", "Keratin"],
//     options_hi: ["एल्बुमिन", "केसिन", "ग्लोब्युलिन", "केराटिन"],
//     correct: 1
//   },
//   {
//     id: 93,
//     category: "Science",
//     question_en: "Why cannot sound travel in vacuum?",
//     question_hi: "ध्वनि निर्वात में क्यों नहीं चल सकती?",
//     options_en: ["High speed", "No medium", "Low energy", "Gravity"],
//     options_hi: ["वेग अधिक होने से", "माध्यम के अभाव में", "ऊर्जा की कमी से", "गुरुत्व के कारण"],
//     correct: 1
//   },
//   {
//     id: 94,
//     category: "Science",
//     question_en: "Which part of the plant absorbs water?",
//     question_hi: "पौधों में जल का अवशोषण मुख्यतः कहाँ से होता है?",
//     options_en: ["Stem", "Leaves", "Root hairs", "Flowers"],
//     options_hi: ["तना", "पत्तियाँ", "जड़ रोम", "फूल"],
//     correct: 2
//   },
//   {
//     id: 95,
//     category: "Science",
//     question_en: "Which planet has rings around it?",
//     question_hi: "किस ग्रह के चारों ओर छल्ले पाए जाते हैं?",
//     options_en: ["Mars", "Saturn", "Jupiter", "Venus"],
//     options_hi: ["मंगल", "शनि", "बृहस्पति", "शुक्र"],
//     correct: 1
//   },
//   {
//     id: 96,
//     category: "Science",
//     question_en: "Sound intensity depends on which factor?",
//     question_hi: "ध्वनि की तीव्रता किस पर निर्भर करती है?",
//     options_en: ["Frequency", "Wavelength", "Amplitude", "Speed"],
//     options_hi: ["आवृत्ति", "तरंगदैर्ध्य", "आयाम", "वेग"],
//     correct: 2
//   },
//   {
//     id: 97,
//     category: "Science",
//     question_en: "How long does Earth take to complete one revolution around the Sun?",
//     question_hi: "पृथ्वी सूर्य के चारों ओर एक चक्कर कितने समय में लगाती है?",
//     options_en: ["360 days", "364 days", "365 days", "366 days"],
//     options_hi: ["360 दिन", "364 दिन", "365 दिन", "366 दिन"],
//     correct: 2
//   },
//   {
//     id: 98,
//     category: "Science",
//     question_en: "Which gas is called laughing gas?",
//     question_hi: "किस गैस को हँसाने वाली गैस कहा जाता है?",
//     options_en: ["Nitrogen", "Nitrous Oxide", "Carbon Dioxide", "Oxygen"],
//     options_hi: ["नाइट्रोजन", "नाइट्रस ऑक्साइड", "कार्बन डाइऑक्साइड", "ऑक्सीजन"],
//     correct: 1
//   },
//   {
//     id: 99,
//     category: "Science",
//     question_en: "Which metal is liquid at room temperature?",
//     question_hi: "कौन-सी धातु सामान्य ताप पर द्रव अवस्था में होती है?",
//     options_en: ["Iron", "Mercury", "Copper", "Aluminium"],
//     options_hi: ["लोहा", "पारा", "तांबा", "एल्युमिनियम"],
//     correct: 1
//   },
//   {
//     id: 100,
//     category: "Biology",
//     question_en: "Where does maximum digestion occur in the human body?",
//     question_hi: "मानव शरीर में अधिकतम पाचन कहाँ होता है?",
//     options_en: ["Stomach", "Small intestine", "Large intestine", "Mouth"],
//     options_hi: ["आमाशय", "छोटी आँत", "बड़ी आँत", "मुख"],
//     correct: 1
//   },
//   {
//     id: 101,
//     category: "General Knowledge",
//     question_en: "Which is the national animal of India?",
//     question_hi: "भारत का राष्ट्रीय पशु कौन-सा है?",
//     options_en: ["Elephant", "Lion", "Tiger", "Leopard"],
//     options_hi: ["हाथी", "शेर", "बाघ", "तेंदुआ"],
//     correct: 2
//   },
//   {
//     id: 102,
//     category: "General Knowledge",
//     question_en: "Who gave the slogan 'Jai Jawan Jai Kisan'?",
//     question_hi: "‘जय जवान जय किसान’ का नारा किसने दिया था?",
//     options_en: ["Mahatma Gandhi", "Lal Bahadur Shastri", "Jawaharlal Nehru", "Subhash Chandra Bose"],
//     options_hi: ["महात्मा गांधी", "लाल बहादुर शास्त्री", "जवाहरलाल नेहरू", "सुभाष चंद्र बोस"],
//     correct: 1
//   },
//   {
//     id: 103,
//     category: "General Knowledge",
//     question_en: "Which is the longest dam in India?",
//     question_hi: "भारत का सबसे लंबा बाँध कौन-सा है?",
//     options_en: ["Bhakra Nangal", "Hirakud", "Tehri", "Sardar Sarovar"],
//     options_hi: ["भाखड़ा नांगल", "हीराकुंड", "टिहरी", "सरदार सरोवर"],
//     correct: 1
//   },
//   {
//     id: 104,
//     category: "General Knowledge",
//     question_en: "Which is the national bird of India?",
//     question_hi: "भारत का राष्ट्रीय पक्षी कौन-सा है?",
//     options_en: ["Parrot", "Peacock", "Pigeon", "Crow"],
//     options_hi: ["तोता", "मोर", "कबूतर", "कौआ"],
//     correct: 1
//   },
//   {
//     id: 105,
//     category: "General Knowledge",
//     question_en: "Which is the largest public sector bank in India?",
//     question_hi: "भारत का सबसे बड़ा सार्वजनिक क्षेत्र का बैंक कौन-सा है?",
//     options_en: ["PNB", "Bank of India", "State Bank of India", "Union Bank"],
//     options_hi: ["पंजाब नेशनल बैंक", "बैंक ऑफ इंडिया", "स्टेट बैंक ऑफ इंडिया", "यूनियन बैंक"],
//     correct: 2
//   },

//   {
//     id: 106,
//     category: "General Knowledge",
//     question_en: "Which is the national flower of India?",
//     question_hi: "भारत का राष्ट्रीय फूल कौन-सा है?",
//     options_en: ["Rose", "Lotus", "Marigold", "Lily"],
//     options_hi: ["गुलाब", "कमल", "गेंदा", "लिली"],
//     correct: 1
//   },
//   {
//     id: 107,
//     category: "General Knowledge",
//     question_en: "Which vitamin deficiency causes night blindness?",
//     question_hi: "किस विटामिन की कमी से रतौंधी रोग होता है?",
//     options_en: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
//     options_hi: ["विटामिन A", "विटामिन B", "विटामिन C", "विटामिन D"],
//     correct: 0
//   },
//   {
//     id: 108,
//     category: "General Knowledge",
//     question_en: "Who was the first woman Prime Minister of India?",
//     question_hi: "भारत की पहली महिला प्रधानमंत्री कौन थीं?",
//     options_en: ["Pratibha Patil", "Sushma Swaraj", "Indira Gandhi", "Sarojini Naidu"],
//     options_hi: ["प्रतिभा पाटिल", "सुषमा स्वराज", "इंदिरा गांधी", "सरोजिनी नायडू"],
//     correct: 2
//   },
//   {
//     id: 109,
//     category: "General Knowledge",
//     question_en: "Which is the largest bone in the human body?",
//     question_hi: "मानव शरीर की सबसे बड़ी हड्डी कौन-सी है?",
//     options_en: ["Femur", "Humerus", "Tibia", "Fibula"],
//     options_hi: ["फीमर", "ह्यूमरस", "टिबिया", "फिबुला"],
//     correct: 0
//   },
//   {
//     id: 110,
//     category: "General Knowledge",
//     question_en: "Who wrote the Ramayana?",
//     question_hi: "‘रामायण’ के रचयिता कौन हैं?",
//     options_en: ["Tulsidas", "Ved Vyasa", "Valmiki", "Kalidasa"],
//     options_hi: ["तुलसीदास", "वेदव्यास", "वाल्मीकि", "कालिदास"],
//     correct: 2
//   },

//   {
//     id: 111,
//     category: "Current Affairs",
//     question_en: "World Environment Day is celebrated on which date?",
//     question_hi: "विश्व पर्यावरण दिवस कब मनाया जाता है?",
//     options_en: ["22 April", "5 June", "8 March", "16 October"],
//     options_hi: ["22 अप्रैल", "5 जून", "8 मार्च", "16 अक्टूबर"],
//     correct: 1
//   },
//   {
//     id: 112,
//     category: "Current Affairs",
//     question_en: "Who is known as the father of Green Revolution in India?",
//     question_hi: "भारत में हरित क्रांति के जनक कौन हैं?",
//     options_en: ["Norman Borlaug", "M.S. Swaminathan", "Verghese Kurien", "C. Subramaniam"],
//     options_hi: ["नॉर्मन बोरलॉग", "एम. एस. स्वामीनाथन", "वर्गीज़ कुरियन", "सी. सुब्रमण्यम"],
//     correct: 1
//   },
//   {
//     id: 113,
//     category: "Current Affairs",
//     question_en: "Which is the largest desert in India?",
//     question_hi: "भारत का सबसे बड़ा मरुस्थल कौन-सा है?",
//     options_en: ["Thar", "Sahara", "Gobi", "Kalahari"],
//     options_hi: ["थार", "सहारा", "गोबी", "कालाहारी"],
//     correct: 0
//   },
//   {
//     id: 114,
//     category: "Current Affairs",
//     question_en: "How many schedules are there in the Indian Constitution?",
//     question_hi: "भारतीय संविधान में कुल कितनी अनुसूचियाँ हैं?",
//     options_en: ["10", "11", "12", "13"],
//     options_hi: ["10", "11", "12", "13"],
//     correct: 2
//   },
//   {
//     id: 115,
//     category: "Current Affairs",
//     question_en: "Which is the largest planet in the solar system?",
//     question_hi: "सौरमंडल का सबसे बड़ा ग्रह कौन-सा है?",
//     options_en: ["Saturn", "Earth", "Jupiter", "Mars"],
//     options_hi: ["शनि", "पृथ्वी", "बृहस्पति", "मंगल"],
//     correct: 2
//   },

//   {
//     id: 116,
//     category: "Current Affairs",
//     question_en: "When was NITI Aayog established?",
//     question_hi: "नीति आयोग की स्थापना कब हुई?",
//     options_en: ["2013", "2014", "2015", "2016"],
//     options_hi: ["2013", "2014", "2015", "2016"],
//     correct: 2
//   },
//   {
//     id: 117,
//     category: "Current Affairs",
//     question_en: "Which is the busiest port in India?",
//     question_hi: "भारत का सबसे व्यस्त बंदरगाह कौन-सा है?",
//     options_en: ["Cochin", "Chennai", "Mumbai", "Kolkata"],
//     options_hi: ["कोचीन", "चेन्नई", "मुंबई", "कोलकाता"],
//     correct: 2
//   },
//   {
//     id: 118,
//     category: "Current Affairs",
//     question_en: "Which vitamin is water soluble?",
//     question_hi: "निम्न में से कौन-सा विटामिन पानी में घुलनशील है?",
//     options_en: ["Vitamin A", "Vitamin D", "Vitamin E", "Vitamin C"],
//     options_hi: ["विटामिन A", "विटामिन D", "विटामिन E", "विटामिन C"],
//     correct: 3
//   },
//   {
//     id: 119,
//     category: "Current Affairs",
//     question_en: "Which blood component helps in clotting?",
//     question_hi: "रक्त का थक्का जमाने में कौन सहायक होता है?",
//     options_en: ["RBC", "WBC", "Platelets", "Plasma"],
//     options_hi: ["लाल रक्त कण", "श्वेत रक्त कण", "प्लेटलेट्स", "प्लाज्मा"],
//     correct: 2
//   },
//   {
//     id: 120,
//     category: "Current Affairs",
//     question_en: "Which is the national tree of India?",
//     question_hi: "भारत का राष्ट्रीय वृक्ष कौन-सा है?",
//     options_en: ["Peepal", "Neem", "Banyan", "Ashoka"],
//     options_hi: ["पीपल", "नीम", "बरगद", "अशोक"],
//     correct: 2
//   },
//   {
//     id: 121,
//     category: "General Knowledge",
//     question_en: "Which is the longest river in India?",
//     question_hi: "भारत की सबसे लंबी नदी कौन-सी है?",
//     options_en: ["Yamuna", "Brahmaputra", "Ganga", "Godavari"],
//     options_hi: ["यमुना", "ब्रह्मपुत्र", "गंगा", "गोदावरी"],
//     correct: 2
//   },
//   {
//     id: 122,
//     category: "General Knowledge",
//     question_en: "Which is considered the national game of India?",
//     question_hi: "भारत का राष्ट्रीय खेल किसे माना जाता है?",
//     options_en: ["Cricket", "Hockey", "Kabaddi", "Football"],
//     options_hi: ["क्रिकेट", "हॉकी", "कबड्डी", "फुटबॉल"],
//     correct: 1
//   },
//   {
//     id: 123,
//     category: "Biology",
//     question_en: "Which is the smallest bone in the human body?",
//     question_hi: "मानव शरीर की सबसे छोटी हड्डी कौन-सी है?",
//     options_en: ["Stapes", "Malleus", "Incus", "Femur"],
//     options_hi: ["स्टेप्स", "मेलियस", "इन्कस", "फीमर"],
//     correct: 0
//   },
//   {
//     id: 124,
//     category: "Ancient History",
//     question_en: "Who wrote the Ramayana?",
//     question_hi: "रामायण के रचयिता कौन हैं?",
//     options_en: ["Tulsidas", "Valmiki", "Ved Vyasa", "Kalidasa"],
//     options_hi: ["तुलसीदास", "वाल्मीकि", "वेदव्यास", "कालिदास"],
//     correct: 1
//   },
//   {
//     id: 125,
//     category: "Economics",
//     question_en: "In which year was the Reserve Bank of India established?",
//     question_hi: "भारतीय रिज़र्व बैंक की स्थापना किस वर्ष हुई?",
//     options_en: ["1933", "1934", "1935", "1936"],
//     options_hi: ["1933", "1934", "1935", "1936"],
//     correct: 2
//   },

//   {
//     id: 126,
//     category: "General Knowledge",
//     question_en: "Which is the national bird of India?",
//     question_hi: "भारत का राष्ट्रीय पक्षी कौन-सा है?",
//     options_en: ["Sparrow", "Peacock", "Crow", "Eagle"],
//     options_hi: ["गौरैया", "मोर", "कौआ", "गरुड़"],
//     correct: 1
//   },
//   {
//     id: 127,
//     category: "Biology",
//     question_en: "Vulture is which type of animal?",
//     question_hi: "गिद्ध किस प्रकार का जीव है?",
//     options_en: ["Herbivore", "Carnivore", "Omnivore", "Insectivore"],
//     options_hi: ["शाकाहारी", "मांसाहारी", "सर्वाहारी", "कीटभक्षी"],
//     correct: 1
//   },
//   {
//     id: 128,
//     category: "Environment",
//     question_en: "World Environment Day is celebrated on?",
//     question_hi: "विश्व पर्यावरण दिवस कब मनाया जाता है?",
//     options_en: ["22 April", "5 June", "8 March", "16 October"],
//     options_hi: ["22 अप्रैल", "5 जून", "8 मार्च", "16 अक्टूबर"],
//     correct: 1
//   },
//   {
//     id: 129,
//     category: "Economics",
//     question_en: "Who is known as the father of Green Revolution in India?",
//     question_hi: "भारत में हरित क्रांति के जनक कौन हैं?",
//     options_en: ["Norman Borlaug", "M.S. Swaminathan", "Verghese Kurien", "C. Subramaniam"],
//     options_hi: ["नॉर्मन बोरलॉग", "एम. एस. स्वामीनाथन", "वर्गीज़ कुरियन", "सी. सुब्रमण्यम"],
//     correct: 1
//   },
//   {
//     id: 130,
//     category: "Geography",
//     question_en: "Which is the largest desert in India?",
//     question_hi: "भारत का सबसे बड़ा मरुस्थल कौन-सा है?",
//     options_en: ["Thar", "Sahara", "Gobi", "Kalahari"],
//     options_hi: ["थार", "सहारा", "गोबी", "कालाहारी"],
//     correct: 0
//   },
//   {
//     id: 141,
//     category: "Reasoning",
//     question_en: "Which of the following is an odd number?",
//     question_hi: "निम्न में से कौन-सी विषम संख्या है?",
//     options_en: ["64", "72", "81", "100"],
//     options_hi: ["64", "72", "81", "100"],
//     correct: 2
//   },
//   {
//     id: 142,
//     category: "Reasoning",
//     question_en: "If today is Wednesday, what day will it be after 14 days?",
//     question_hi: "यदि आज बुधवार है, तो 14 दिन बाद कौन-सा दिन होगा?",
//     options_en: ["Wednesday", "Tuesday", "Thursday", "Sunday"],
//     options_hi: ["बुधवार", "मंगलवार", "गुरुवार", "रविवार"],
//     correct: 0
//   },
//   {
//     id: 143,
//     category: "Reasoning",
//     question_en: "A soldier is 7th from the top and 5th from the bottom. How many students are there in the class?",
//     question_hi: "एक सैनिक ऊपर से सातवाँ और नीचे से पाँचवाँ है। कक्षा में कुल कितने विद्यार्थी हैं?",
//     options_en: ["31", "32", "33", "34"],
//     options_hi: ["31", "32", "33", "34"],
//     correct: 1
//   },
//   {
//     id: 144,
//     category: "Reasoning",
//     question_en: "Pointing to a boy, Mohan said: He is the son of my grandfather's only son. How is the boy related to Mohan?",
//     question_hi: "एक लड़के की ओर संकेत करते हुए मोहन ने कहा: वह मेरे दादाजी के इकलौते पुत्र का पुत्र है। वह मोहन से किस प्रकार संबंधित है?",
//     options_en: ["Uncle", "Brother", "Nephew", "Son"],
//     options_hi: ["चाचा", "भाई", "भतीजा", "पुत्र"],
//     correct: 1
//   },
//   {
//     id: 145,
//     category: "Reasoning",
//     question_en: "If A = 1, B = 2, then what will be the value of CAT?",
//     question_hi: "यदि A = 1, B = 2, तो CAT का मान क्या होगा?",
//     options_en: ["24", "26", "27", "28"],
//     options_hi: ["24", "26", "27", "28"],
//     correct: 2
//   },

//   {
//     id: 146,
//     category: "Maths",
//     question_en: "25% of a number is 50. What is the number?",
//     question_hi: "किसी संख्या का 25% = 50 है। संख्या क्या है?",
//     options_en: ["150", "175", "200", "225"],
//     options_hi: ["150", "175", "200", "225"],
//     correct: 2
//   },
//   {
//     id: 147,
//     category: "Maths",
//     question_en: "Father's age is three times the son's age. If their sum is 48 years, what is the father's age?",
//     question_hi: "पिता की आयु पुत्र की आयु से तीन गुनी है। यदि दोनों की आयु का योग 48 वर्ष है, तो पिता की आयु क्या है?",
//     options_en: ["30", "32", "36", "40"],
//     options_hi: ["30", "32", "36", "40"],
//     correct: 2
//   },
//   {
//     id: 148,
//     category: "Maths",
//     question_en: "Father is 24 years older than his son. If the son's age is 12 years, what is the father's age?",
//     question_hi: "पिता पुत्र से 24 वर्ष बड़ा है। यदि पुत्र की आयु 12 वर्ष है, तो पिता की आयु क्या है?",
//     options_en: ["32", "34", "36", "38"],
//     options_hi: ["32", "34", "36", "38"],
//     correct: 2
//   },
//   {
//     id: 149,
//     category: "Reasoning",
//     question_en: "If WATER is written as YCVGT, then how will HKTG be written?",
//     question_hi: "यदि WATER को YCVGT लिखा जाए, तो HKTG को कैसे लिखा जाएगा?",
//     options_en: ["IRFE", "FIRE", "REFI", "ERIF"],
//     options_hi: ["IRFE", "FIRE", "REFI", "ERIF"],
//     correct: 1
//   },
//   {
//     id: 150,
//     category: "Reasoning",
//     question_en: "How many meaningful English words can be formed using the 3rd, 5th, 7th and 9th letters of the word DOWNGRADED?",
//     question_hi: "DOWNGRADED शब्द के 3rd, 5th, 7th और 9th अक्षरों से कितने अर्थपूर्ण अंग्रेज़ी शब्द बन सकते हैं?",
//     options_en: ["One", "Two", "Three", "More than three"],
//     options_hi: ["एक", "दो", "तीन", "तीन से अधिक"],
//     correct: 2
//   },

//   {
//     id: 151,
//     category: "Maths",
//     question_en: "What is the SI unit of speed?",
//     question_hi: "गति का SI मात्रक क्या है?",
//     options_en: ["Meter", "Meter/second", "Second", "Newton"],
//     options_hi: ["मीटर", "मीटर/सेकंड", "सेकंड", "न्यूटन"],
//     correct: 1
//   },
//   {
//     id: 152,
//     category: "Maths",
//     question_en: "What is the value of 12 × 8?",
//     question_hi: "12 × 8 का मान क्या है?",
//     options_en: ["86", "94", "96", "98"],
//     options_hi: ["86", "94", "96", "98"],
//     correct: 2
//   },
//   {
//     id: 153,
//     category: "Reasoning",
//     question_en: "Which number does not belong to the group?",
//     question_hi: "निम्न में से कौन-सी संख्या समूह से भिन्न है?",
//     options_en: ["144", "169", "256", "288"],
//     options_hi: ["144", "169", "256", "288"],
//     correct: 3
//   },
//   {
//     id: 154,
//     category: "Reasoning",
//     question_en: "Which letter is between the 8th from left and 7th from right in English alphabet?",
//     question_hi: "अंग्रेज़ी वर्णमाला में बाएँ से 8वें और दाएँ से 7वें अक्षर के बीच कौन-सा अक्षर है?",
//     options_en: ["H", "I", "J", "K"],
//     options_hi: ["H", "I", "J", "K"],
//     correct: 1
//   },
//   {
//     id: 155,
//     category: "Maths",
//     question_en: "What is the square root of 144?",
//     question_hi: "144 का वर्गमूल क्या है?",
//     options_en: ["10", "11", "12", "13"],
//     options_hi: ["10", "11", "12", "13"],
//     correct: 2
//   },

//   {
//     id: 156,
//     category: "Maths",
//     question_en: "What is 15% of 200?",
//     question_hi: "200 का 15% कितना है?",
//     options_en: ["25", "30", "35", "40"],
//     options_hi: ["25", "30", "35", "40"],
//     correct: 1
//   },
//   {
//     id: 157,
//     category: "Reasoning",
//     question_en: "Which direction is opposite to North-East?",
//     question_hi: "उत्तर-पूर्व के विपरीत दिशा कौन-सी है?",
//     options_en: ["North-West", "South-East", "South-West", "East"],
//     options_hi: ["उत्तर-पश्चिम", "दक्षिण-पूर्व", "दक्षिण-पश्चिम", "पूर्व"],
//     correct: 2
//   },
//   {
//     id: 158,
//     category: "Maths",
//     question_en: "How many sides does a hexagon have?",
//     question_hi: "षट्भुज में कितनी भुजाएँ होती हैं?",
//     options_en: ["5", "6", "7", "8"],
//     options_hi: ["5", "6", "7", "8"],
//     correct: 1
//   },
//   {
//     id: 159,
//     category: "Reasoning",
//     question_en: "Which number comes next in the series: 2, 6, 12, 20, ?",
//     question_hi: "श्रृंखला में अगली संख्या क्या होगी: 2, 6, 12, 20, ?",
//     options_en: ["28", "30", "32", "36"],
//     options_hi: ["28", "30", "32", "36"],
//     correct: 1
//   },
//   {
//     id: 160,
//     category: "Maths",
//     question_en: "What is the value of 9²?",
//     question_hi: "9² का मान क्या है?",
//     options_en: ["72", "81", "90", "99"],
//     options_hi: ["72", "81", "90", "99"],
//     correct: 1
//   },
//   {
//     id: 161,
//     category: "Science",
//     question_en: "Who invented dynamite?",
//     question_hi: "डायनामाइट का आविष्कार किसने किया?",
//     options_en: ["Edison", "Newton", "Alfred Nobel", "Einstein"],
//     options_hi: ["एडिसन", "न्यूटन", "अल्फ्रेड नोबेल", "आइंस्टीन"],
//     correct: 2
//   },
//   {
//     id: 162,
//     category: "Polity",
//     question_en: "Indian National Calendar is based on which era?",
//     question_hi: "भारत का राष्ट्रीय कैलेंडर किस पर आधारित है?",
//     options_en: ["Gregorian", "Hijri", "Saka Era", "Vikram Samvat"],
//     options_hi: ["ग्रेगोरियन", "हिजरी", "शक संवत", "विक्रम संवत"],
//     correct: 2
//   },
//   {
//     id: 163,
//     category: "Science",
//     question_en: "How much time does sunlight take to reach Earth?",
//     question_hi: "सूर्य से पृथ्वी तक प्रकाश पहुँचने में कितना समय लगता है?",
//     options_en: ["2 minutes", "4 minutes", "8 minutes", "12 minutes"],
//     options_hi: ["2 मिनट", "4 मिनट", "8 मिनट", "12 मिनट"],
//     correct: 2
//   },
//   {
//     id: 164,
//     category: "General Knowledge",
//     question_en: "Which is the largest cattle fair in India?",
//     question_hi: "भारत का सबसे बड़ा पशु मेला कौन-सा है?",
//     options_en: ["Pushkar Fair", "Sonepur Fair", "Kumbh Mela", "Haridwar Fair"],
//     options_hi: ["पुष्कर मेला", "सोनपुर मेला", "कुंभ मेला", "हरिद्वार मेला"],
//     correct: 1
//   },
//   {
//     id: 165,
//     category: "Polity",
//     question_en: "What is the maximum tenure of Lok Sabha?",
//     question_hi: "लोकसभा का अधिकतम कार्यकाल कितने वर्ष का होता है?",
//     options_en: ["4 years", "5 years", "6 years", "7 years"],
//     options_hi: ["4 वर्ष", "5 वर्ष", "6 वर्ष", "7 वर्ष"],
//     correct: 1
//   },

//   {
//     id: 166,
//     category: "Biology",
//     question_en: "Which organ purifies blood in the human body?",
//     question_hi: "मानव शरीर में रक्त को शुद्ध करने वाला अंग कौन-सा है?",
//     options_en: ["Liver", "Heart", "Kidney", "Lungs"],
//     options_hi: ["यकृत", "हृदय", "गुर्दा", "फेफड़े"],
//     correct: 2
//   },
//   {
//     id: 167,
//     category: "General Knowledge",
//     question_en: "Which is the national fruit of India?",
//     question_hi: "भारत का राष्ट्रीय फल कौन-सा है?",
//     options_en: ["Apple", "Banana", "Mango", "Orange"],
//     options_hi: ["सेब", "केला", "आम", "संतरा"],
//     correct: 2
//   },
//   {
//     id: 168,
//     category: "Science",
//     question_en: "Microscope is used to see?",
//     question_hi: "माइक्रोस्कोप का प्रयोग किस लिए किया जाता है?",
//     options_en: ["Distant objects", "Microscopic objects", "Sound waves", "Temperature"],
//     options_hi: ["दूर की वस्तुएँ", "सूक्ष्म वस्तुएँ", "ध्वनि तरंगें", "तापमान"],
//     correct: 1
//   },
//   {
//     id: 169,
//     category: "Science",
//     question_en: "Which gas is called life-saving gas?",
//     question_hi: "किस गैस को जीवन रक्षक गैस कहा जाता है?",
//     options_en: ["Nitrogen", "Oxygen", "Carbon dioxide", "Hydrogen"],
//     options_hi: ["नाइट्रोजन", "ऑक्सीजन", "कार्बन डाइऑक्साइड", "हाइड्रोजन"],
//     correct: 1
//   },
//   {
//     id: 170,
//     category: "General Knowledge",
//     question_en: "How many colours are there in the Indian National Flag?",
//     question_hi: "भारतीय राष्ट्रीय ध्वज में कितने रंग होते हैं?",
//     options_en: ["2", "3", "4", "5"],
//     options_hi: ["2", "3", "4", "5"],
//     correct: 1
//   },
//   {
//     id: 171,
//     category: "Modern History",
//     question_en: "Who was the first Governor-General of India?",
//     question_hi: "भारत में पहला गवर्नर जनरल कौन था?",
//     options_en: ["Warren Hastings", "Lord Curzon", "Lord Mountbatten", "Lord Dalhousie"],
//     options_hi: ["वॉरेन हेस्टिंग्स", "लॉर्ड कर्ज़न", "लॉर्ड माउंटबेटन", "लॉर्ड डलहौजी"],
//     correct: 0
//   },
//   {
//     id: 172,
//     category: "Modern History",
//     question_en: "In which year did the Quit India Movement start?",
//     question_hi: "भारत छोड़ो आंदोलन किस वर्ष प्रारम्भ हुआ?",
//     options_en: ["1935", "1939", "1942", "1945"],
//     options_hi: ["1935", "1939", "1942", "1945"],
//     correct: 2
//   },
//   {
//     id: 173,
//     category: "Polity",
//     question_en: "Article 21 of the Indian Constitution relates to?",
//     question_hi: "भारतीय संविधान का अनुच्छेद 21 किससे संबंधित है?",
//     options_en: ["Equality", "Religious freedom", "Life and personal liberty", "Education"],
//     options_hi: ["समानता", "धार्मिक स्वतंत्रता", "जीवन एवं व्यक्तिगत स्वतंत्रता", "शिक्षा"],
//     correct: 2
//   },
//   {
//     id: 174,
//     category: "Modern History",
//     question_en: "Who gave the slogan 'Swaraj is my birthright'?",
//     question_hi: "‘स्वराज मेरा जन्मसिद्ध अधिकार है’ नारा किसने दिया?",
//     options_en: ["Subhash Chandra Bose", "Bal Gangadhar Tilak", "Mahatma Gandhi", "Jawaharlal Nehru"],
//     options_hi: ["सुभाष चंद्र बोस", "बाल गंगाधर तिलक", "महात्मा गांधी", "जवाहरलाल नेहरू"],
//     correct: 1
//   },
//   {
//     id: 175,
//     category: "Polity",
//     question_en: "On which date was the Indian Constitution adopted?",
//     question_hi: "भारतीय संविधान को कब अंगीकार किया गया?",
//     options_en: ["26 January 1950", "15 August 1947", "26 November 1949", "2 October 1950"],
//     options_hi: ["26 जनवरी 1950", "15 अगस्त 1947", "26 नवम्बर 1949", "2 अक्टूबर 1950"],
//     correct: 2
//   },

//   {
//     id: 176,
//     category: "Polity",
//     question_en: "Directive Principles of State Policy are mentioned in which part?",
//     question_hi: "नीति निर्देशक तत्व संविधान के किस भाग में हैं?",
//     options_en: ["Part II", "Part III", "Part IV", "Part V"],
//     options_hi: ["भाग II", "भाग III", "भाग IV", "भाग V"],
//     correct: 2
//   },
//   {
//     id: 177,
//     category: "Polity",
//     question_en: "Who elects the Speaker of Lok Sabha?",
//     question_hi: "लोकसभा अध्यक्ष का चुनाव कौन करता है?",
//     options_en: ["President", "Prime Minister", "Members of Lok Sabha", "Rajya Sabha"],
//     options_hi: ["राष्ट्रपति", "प्रधानमंत्री", "लोकसभा के सदस्य", "राज्यसभा"],
//     correct: 2
//   },
//   {
//     id: 178,
//     category: "Polity",
//     question_en: "Who has the power to declare Emergency in India?",
//     question_hi: "भारत में आपातकाल लगाने की शक्ति किसे है?",
//     options_en: ["Prime Minister", "President", "Parliament", "Supreme Court"],
//     options_hi: ["प्रधानमंत्री", "राष्ट्रपति", "संसद", "सर्वोच्च न्यायालय"],
//     correct: 1
//   },
//   {
//     id: 179,
//     category: "Geography",
//     question_en: "Which place receives the highest rainfall in the world?",
//     question_hi: "विश्व में सर्वाधिक वर्षा किस स्थान पर होती है?",
//     options_en: ["Cherrapunji", "Mawsynram", "Amazon", "Congo"],
//     options_hi: ["चेरापूंजी", "मासिनराम", "अमेज़न", "कांगो"],
//     correct: 1
//   },
//   {
//     id: 180,
//     category: "Geography",
//     question_en: "Which state has the longest coastline in India?",
//     question_hi: "भारत का सबसे लंबा समुद्री तट किस राज्य का है?",
//     options_en: ["Tamil Nadu", "Maharashtra", "Andhra Pradesh", "Gujarat"],
//     options_hi: ["तमिलनाडु", "महाराष्ट्र", "आंध्र प्रदेश", "गुजरात"],
//     correct: 3
//   },

//   {
//     id: 181,
//     category: "Geography",
//     question_en: "Great Victoria Desert is located in which country?",
//     question_hi: "ग्रेट विक्टोरिया मरुस्थल किस देश में स्थित है?",
//     options_en: ["Africa", "America", "Australia", "Asia"],
//     options_hi: ["अफ्रीका", "अमेरिका", "ऑस्ट्रेलिया", "एशिया"],
//     correct: 2
//   },
//   {
//     id: 182,
//     category: "Geography",
//     question_en: "Indian Standard Time is based on which longitude?",
//     question_hi: "भारतीय मानक समय किस देशांतर पर आधारित है?",
//     options_en: ["80°30′ E", "82°30′ E", "85°30′ E", "90°30′ E"],
//     options_hi: ["80°30′ पूर्व", "82°30′ पूर्व", "85°30′ पूर्व", "90°30′ पूर्व"],
//     correct: 1
//   },
//   {
//     id: 183,
//     category: "Geography",
//     question_en: "Which is the largest ocean on Earth?",
//     question_hi: "पृथ्वी का सबसे बड़ा महासागर कौन-सा है?",
//     options_en: ["Indian Ocean", "Atlantic Ocean", "Pacific Ocean", "Arctic Ocean"],
//     options_hi: ["हिन्द महासागर", "अटलांटिक महासागर", "प्रशांत महासागर", "आर्कटिक महासागर"],
//     correct: 2
//   },
//   {
//     id: 184,
//     category: "Geography",
//     question_en: "Monsoon winds are mainly caused due to?",
//     question_hi: "मानसून पवनें मुख्यतः किस कारण चलती हैं?",
//     options_en: ["Earth’s rotation", "Temperature difference", "Ocean currents", "Moon"],
//     options_hi: ["पृथ्वी की गति", "तापमान अंतर", "समुद्री धाराएँ", "चंद्रमा"],
//     correct: 1
//   },
//   {
//     id: 185,
//     category: "Science",
//     question_en: "Which element is found in maximum quantity in the human body?",
//     question_hi: "मानव शरीर में सर्वाधिक मात्रा में पाया जाने वाला तत्व कौन-सा है?",
//     options_en: ["Calcium", "Carbon", "Oxygen", "Nitrogen"],
//     options_hi: ["कैल्शियम", "कार्बन", "ऑक्सीजन", "नाइट्रोजन"],
//     correct: 2
//   },

//   {
//     id: 186,
//     category: "Science",
//     question_en: "Which instrument is used to measure blood pressure?",
//     question_hi: "रक्तचाप मापने के लिए किस यंत्र का प्रयोग किया जाता है?",
//     options_en: ["Thermometer", "Barometer", "Sphygmomanometer", "Hygrometer"],
//     options_hi: ["थर्मामीटर", "बैरोमीटर", "स्फिग्मोमैनोमीटर", "हाइग्रोमीटर"],
//     correct: 2
//   },
//   {
//     id: 187,
//     category: "Science",
//     question_en: "What controls the amount of light entering the human eye?",
//     question_hi: "मानव आँख में प्रकाश की मात्रा को कौन नियंत्रित करता है?",
//     options_en: ["Retina", "Lens", "Pupil", "Cornea"],
//     options_hi: ["रेटिना", "लेंस", "पुतली", "कॉर्निया"],
//     correct: 2
//   },
//   {
//     id: 188,
//     category: "General Knowledge",
//     question_en: "India’s national emblem is taken from which place?",
//     question_hi: "भारत का राष्ट्रीय प्रतीक किस स्थान से लिया गया है?",
//     options_en: ["Sarnath", "Mathura", "Kashi", "Prayagraj"],
//     options_hi: ["सारनाथ", "मथुरा", "काशी", "प्रयागराज"],
//     correct: 0
//   },
//   {
//     id: 189,
//     category: "General Knowledge",
//     question_en: "International Women’s Day is celebrated on?",
//     question_hi: "अंतर्राष्ट्रीय महिला दिवस कब मनाया जाता है?",
//     options_en: ["5 June", "8 March", "14 November", "2 October"],
//     options_hi: ["5 जून", "8 मार्च", "14 नवम्बर", "2 अक्टूबर"],
//     correct: 1
//   },
//   {
//     id: 190,
//     category: "General Knowledge",
//     question_en: "Which is considered the biggest festival of India?",
//     question_hi: "भारत का सबसे बड़ा त्योहार कौन-सा माना जाता है?",
//     options_en: ["Diwali", "Holi", "Dussehra", "Makar Sankranti"],
//     options_hi: ["दीपावली", "होली", "दशहरा", "मकर संक्रांति"],
//     correct: 0
//   },

//   {
//     id: 191,
//     category: "Science",
//     question_en: "Which protein is found in milk?",
//     question_hi: "दूध में कौन-सा प्रोटीन पाया जाता है?",
//     options_en: ["Albumin", "Casein", "Keratin", "Globulin"],
//     options_hi: ["एल्बुमिन", "केसिन", "केराटिन", "ग्लोब्युलिन"],
//     correct: 1
//   },
//   {
//     id: 192,
//     category: "Science",
//     question_en: "How long does sunlight take to reach Earth?",
//     question_hi: "सूर्य का प्रकाश पृथ्वी तक पहुँचने में कितना समय लेता है?",
//     options_en: ["2 minutes", "4 minutes", "8 minutes", "12 minutes"],
//     options_hi: ["2 मिनट", "4 मिनट", "8 मिनट", "12 मिनट"],
//     correct: 2
//   },
//   {
//     id: 193,
//     category: "General Knowledge",
//     question_en: "Which is the national fruit of India?",
//     question_hi: "भारत का राष्ट्रीय फल कौन-सा है?",
//     options_en: ["Apple", "Banana", "Mango", "Orange"],
//     options_hi: ["सेब", "केला", "आम", "संतरा"],
//     correct: 2
//   },
//   {
//     id: 194,
//     category: "Science",
//     question_en: "Which gas is essential for respiration?",
//     question_hi: "श्वसन के लिए आवश्यक गैस कौन-सी है?",
//     options_en: ["Nitrogen", "Oxygen", "Carbon dioxide", "Hydrogen"],
//     options_hi: ["नाइट्रोजन", "ऑक्सीजन", "कार्बन डाइऑक्साइड", "हाइड्रोजन"],
//     correct: 1
//   },
//   {
//     id: 195,
//     category: "General Knowledge",
//     question_en: "How many colours are there in the Indian National Flag?",
//     question_hi: "भारतीय राष्ट्रीय ध्वज में कितने रंग होते हैं?",
//     options_en: ["2", "3", "4", "5"],
//     options_hi: ["2", "3", "4", "5"],
//     correct: 1
//   },
//   {
//     id: 196,
//     category: "Education",
//     question_en: "Education is mainly related to which process?",
//     question_hi: "शिक्षा मुख्यतः किस प्रक्रिया से संबंधित है?",
//     options_en: ["Teaching", "Learning", "Training", "Testing"],
//     options_hi: ["शिक्षण", "अधिगम", "प्रशिक्षण", "परीक्षण"],
//     correct: 1
//   },
//   {
//     id: 197,
//     category: "Psychology",
//     question_en: "Who is known as the father of Psychology?",
//     question_hi: "मनोविज्ञान का जनक किसे कहा जाता है?",
//     options_en: ["Freud", "William James", "Wundt", "Skinner"],
//     options_hi: ["फ्रायड", "विलियम जेम्स", "वुंट", "स्किनर"],
//     correct: 2
//   },
//   {
//     id: 198,
//     category: "Philosophy",
//     question_en: "Philosophy is the study of?",
//     question_hi: "दर्शनशास्त्र किसका अध्ययन है?",
//     options_en: ["Nature", "Knowledge", "Reality and truth", "Society"],
//     options_hi: ["प्रकृति", "ज्ञान", "सत्य एवं यथार्थ", "समाज"],
//     correct: 2
//   },
//   {
//     id: 199,
//     category: "Commerce",
//     question_en: "Commerce deals with?",
//     question_hi: "वाणिज्य किससे संबंधित है?",
//     options_en: ["Production", "Exchange of goods", "Consumption", "Manufacturing"],
//     options_hi: ["उत्पादन", "वस्तुओं का विनिमय", "उपभोग", "निर्माण"],
//     correct: 1
//   },
//   {
//     id: 200,
//     category: "Management",
//     question_en: "Which of the following is a function of management?",
//     question_hi: "निम्न में से कौन प्रबंधन का कार्य है?",
//     options_en: ["Planning", "Dancing", "Cooking", "Painting"],
//     options_hi: ["योजना बनाना", "नृत्य", "पकाना", "चित्रकारी"],
//     correct: 0
//   }

// ];

// export default questions;