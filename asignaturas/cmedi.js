/* =========================================================================
   ASIGNATURA: CONEIXEMENT DEL MEDI (asignaturas/cmedi.js) - 3r PRIMÀRIA
   ========================================================================= */
window.ASIGNATURAS_MODULOS.cmedi = {
  id: 'cmedi',
  name: 'C. Medi',
  icon: '🌿',
  desc: 'Vertebrats, invertebrats, cos humà, plantes i Terra',
  bg: 'bg-cmedi',

  topics: [
    'Vertebrats',
    'Invertebrats',
    'Cos i sentits',
    'Plantes i natura',
    'Aigua, paisatges i Terra'
  ],

  studyTitle: '🌿 Repàs complet de Coneixement del Medi (3r Primària)',
  studyBlocks: {
    vertebrats: {
      label: '🦴 Vertebrats',
      title: '🦴 Animals vertebrats: columna vertebral i 5 grups',
      items: [
        { es: 'Característica comuna de tots els vertebrats', va: 'Columna vertebral i esquelet intern' },
        { es: 'Mamífers: hàbitat, coberta, cries i respiració', va: 'Terrestres o aquàtics; la majoria caminen i tenen pèl; la majoria són vivípars (mamen llet); respiren per pulmons; carnívors, herbívors o omnívors' },
        { es: 'Aus: hàbitat, coberta, reproducció i respiració', va: 'Terrestres; la majoria volen; cos amb plomes, ales i bec; ovípares; respiren per pulmons; herbívores, carnívores o omnívores' },
        { es: 'Rèptils: hàbitat, coberta, desplaçament i respiració', va: 'Terrestres o aquàtics; repten o caminen; escates (a vegades amb closca/cuirassa); la majoria són ovípars; respiren per pulmons; la majoria carnívors (alguns herbívors)' },
        { es: 'Peixos: hàbitat, coberta, reproducció i respiració', va: 'Aquàtics; naden amb aletes; cos cobert d’escates; la majoria són ovípars; respiren per brànquies' },
        { es: 'Amfibis: hàbitat, pell, metamorfosi i respiració', va: 'Terrestres i aquàtics; pell nua i humida; ovípars amb metamorfosi; brànquies en nàixer i pulmons/pell d’adults' },
        { es: 'Falsos amics en vertebrats', va: 'Ratpenat, balena i dofí (mamífers); tortuga i serp (rèptils); pingüí i estruç (aus que no volen)' }
      ]
    },
    invertebrats: {
      label: '🐚 Invertebrats',
      title: '🐚 Animals invertebrats: sense columna vertebral',
      items: [
        { es: 'Tret principal dels invertebrats', va: 'Sense columna vertebral ni esquelet intern (la majoria ovípars)' },
        { es: 'Insectes (artròpodes): potes, antenes i cos', va: '6 potes, 2 antenes; cos en cap, tòrax i abdomen (abella, papallona, formiga)' },
        { es: 'Aràcnids i crustacis (artròpodes)', va: 'Aràcnids: 8 potes i sense antenes (aranya); crustacis: 10 potes o més i closca dura (cranc)' },
        { es: 'Mol·luscos: cos bla i protecció', va: 'Cos bla; molts amb closca (caragol, clòtxina) i altres sense closca (pop, llimac)' },
        { es: 'Anèl·lids (cucs): forma i desplaçament', va: 'Cos allargat i bla dividit en anells, sense potes (llombriu de terra)' },
        { es: 'Equinoderms, cnidaris i esponges', va: 'Estrella de mar i eriçó (equinoderms); medusa (cnidari gelatinós); esponja marina (porífer)' }
      ]
    },
    cos: {
      label: '🫀 Cos i Sentits',
      title: '🫀 Òrgans, aparells i sentits',
      items: [
        { es: 'Bombeja la sang per tot el cos', va: 'El cor' },
        { es: 'Prenen oxigen de l’aire en respirar', va: 'Els pulmons' },
        { es: 'Ossos que protegeixen el cervell', va: 'El crani' },
        { es: 'Òrgan del sentit del gust', va: 'La llengua' },
        { es: 'Òrgan del sentit del tacte', va: 'La pell' },
        { es: 'Hàbits saludables diaris', va: 'Fruites, verdures, aigua, higiene i descans' }
      ]
    },
    natura: {
      label: '🌱 Plantes, Aigua i Terra',
      title: '🌱 Plantes, cicle de l’aigua, paisatges i Terra',
      items: [
        { es: 'Fabriquen aliment amb llum del sol', va: 'Fotosíntesi' },
        { es: 'Part de la flor que dóna lloc al fruit', va: 'La flor (després de la pol·linització)' },
        { es: 'Estats de l’aigua a la natura', va: 'Sòlid, líquid i gasós' },
        { es: 'Vapor d’aigua que es refreda i forma núvols', va: 'Condensació' },
        { es: 'Rotació de la Terra (dia i nit)', va: '24 hores (1 dia)' },
        { es: 'Translació al voltant del Sol (estacions)', va: '365 dies (1 any)' },
        { es: 'Conjunt de muntanyes alineades / illes pròximes', va: 'Serralada o serra / Arxipèlag' }
      ]
    }
  },

  questions: [
    // --- VERTEBRATS ---
    { t: 'Vertebrats', q: 'Què tenen en comú tots els animals vertebrats?', o: ['Tots saben volar', 'Tenen esquelet intern amb columna vertebral', 'Tots naixen del ventre de la mare', 'Tots tenen brànquies'], a: 1, e: 'Tots els vertebrats tenen esquelet intern i columna vertebral.' },
    { t: 'Vertebrats', q: 'Quina és la diferència principal entre un animal vertebrat i un invertebrat?', o: ['Els vertebrats tenen columna vertebral i esquelet intern; els invertebrats no', 'Els vertebrats viuen a l’aigua i els invertebrats a la terra', 'Els invertebrats sempre tenen ales', 'No hi ha cap diferència en l’esquelet'], a: 0, e: 'La columna vertebral i l’esquelet intern defineixen els vertebrats.' },
    { t: 'Vertebrats', q: 'Què tenen en comú els rèptils, els mamífers i les aus pel que fa a la respiració?', o: ['Tots respiren per pulmons', 'Tots respiren per brànquies', 'Tots respiren només per la pell', 'Cap no respira'], a: 0, e: 'Rèptils, mamífers i aus respiren per pulmons durant tota la seua vida.' },
    { t: 'Vertebrats', q: 'Com és l’hàbitat i la coberta dels mamífers?', o: ['Són terrestres o aquàtics, la majoria caminen i la majoria tenen pèl', 'Són tots aquàtics i tenen escates i brànquies', 'Són tots terrestres i tenen plomes i bec', 'Tenen pell nua i humida'], a: 0, e: 'Els mamífers poden ser terrestres o aquàtics, la majoria caminen i la majoria tenen el cos amb pèl.' },
    { t: 'Vertebrats', q: 'Com és la reproducció i l’alimentació dels mamífers?', o: ['La majoria són vivípars (mamen llet) i poden ser carnívors, herbívors o omnívors', 'Tots ponen ous i només mengen herba', 'Són ovípars i només mengen insectes', 'No necessiten alimentar-se en nàixer'], a: 0, e: 'La majoria dels mamífers són vivípars, alimenten les cries amb llet i poden ser carnívors, herbívors o omnívors.' },
    { t: 'Vertebrats', q: 'Quines característiques defineixen les aus?', o: ['Escates, aletes i brànquies', 'Són terrestres, la majoria volen, tenen plomes, ales i bec, són ovípares i respiren per pulmons', 'Pell humida i metamorfosi', 'Huit potes i closca'], a: 1, e: 'Les aus són vertebrats terrestres ovípars amb plomes, ales i bec que respiren per pulmons; la majoria volen.' },
    { t: 'Vertebrats', q: 'Com pot ser l’alimentació de les aus i dels mamífers?', o: ['Poden ser herbívors, carnívors o omnívors', 'Tots són únicament carnívors', 'Tots són únicament herbívors', 'Només mengen llavors'], a: 0, e: 'Tant les aus com els mamífers poden ser herbívors, carnívors o omnívors segons l’espècie.' },
    { t: 'Vertebrats', q: 'Quines són les característiques principals dels rèptils?', o: ['Són terrestres o aquàtics, repten o caminen, tenen escates (a vegades closca), la majoria són ovípars i respiren per pulmons', 'Tenen pèl, mamen llet i volen', 'Viuen sempre a l’aigua i respiren per brànquies', 'Tenen pell nua i humida sense escates'], a: 0, e: 'Els rèptils són terrestres o aquàtics, repten o caminen, tenen escates (a vegades closca), respiren per pulmons i la majoria són ovípars.' },
    { t: 'Vertebrats', q: 'Com sol ser l’alimentació de la majoria dels rèptils?', o: ['La majoria són carnívors i alguns herbívors', 'Tots són herbívors', 'Només beuen llet', 'S’alimenten per fotosíntesi'], a: 0, e: 'La majoria dels rèptils són carnívors, encara que alguns (com certes tortugues o iguanes) són herbívors.' },
    { t: 'Vertebrats', q: 'Quin grup de vertebrats viu a l’aigua, té escates i aletes, sol ser ovípar i respira per brànquies?', o: ['Els amfibis', 'Els rèptils', 'Els peixos', 'Els mamífers'], a: 2, e: 'Els peixos són aquàtics, naden amb aletes, tenen escates, la majoria són ovípars i respiren per brànquies.' },
    { t: 'Vertebrats', q: 'Quina frase descriu millor els amfibis?', o: ['Tenen plomes i volen alt', 'Tenen pell nua i humida, són ovípars i passen per metamorfosi', 'Tenen sis potes i antenes', 'Tenen escates dures i closca'], a: 1, e: 'Les granotes, gripaus i salamandres són amfibis: tenen pell nua i humida, naixen d’ous i passen per metamorfosi.' },
    { t: 'Vertebrats', q: 'Com canvien els amfibis en créixer (metamorfosi)?', o: ['De menuts viuen a l’aigua i respiren per brànquies; d’adults tenen potes i respiren per pulmons i per la pell', 'Naixen amb ales i perden les plomes en créixer', 'Naixen amb closca i la perden a l’hivern', 'No canvien res des que naixen'], a: 0, e: 'En la metamorfosi, els capgrossos respiren per brànquies a l’aigua i d’adults desenvolupen potes i pulmons.' },
    { t: 'Vertebrats', q: 'En què es diferencien els amfibis dels rèptils?', o: ['Els amfibis tenen pell nua i humida; els rèptils tenen pell coberta d’escates', 'Els amfibis tenen plomes i els rèptils pèl', 'Els rèptils respiren per brànquies tota la vida', 'Els amfibis són sempre vivípars'], a: 0, e: 'Els amfibis tenen pell nua i humida i metamorfosi; els rèptils tenen escates.' },
    { t: 'Vertebrats', q: 'Per què la tortuga, el camaleó, el cocodril i la serp són tots rèptils?', o: ['Perquè són vertebrats amb escates (i la tortuga a més té closca) i respiren per pulmons', 'Perquè són amfibis amb pell humida', 'Perquè són invertebrats amb closca', 'Perquè respiren per brànquies'], a: 0, e: 'Tortugues, camaleons, cocodrils i serps són rèptils vertebrats amb escates i pulmons.' },
    { t: 'Vertebrats', q: 'Per què un dofí o una balena NO són peixos encara que visquen al mar?', o: ['Perquè són invertebrats', 'Perquè són mamífers aquàtics vertebrats, respiren per pulmons i mamen llet', 'Perquè tenen sis potes', 'Perquè ponen ous amb plomes'], a: 1, e: 'Dofins i balenes són mamífers marins vertebrats: respiren aire amb pulmons i alimenten les cries amb llet.' },
    { t: 'Vertebrats', q: 'Per què un ratpenat és un mamífer i no una au?', o: ['Perquè té escates', 'Perquè no té ossos', 'Perquè té pèl, no té plomes ni bec i les cries mamen llet', 'Perquè és un insecte'], a: 2, e: 'Encara que vole, el ratpenat és un mamífer vertebrat amb pèl.' },
    { t: 'Vertebrats', q: 'Per què l’estruç i el pingüí són aus encara que no puguen volar?', o: ['Perquè tenen el cos cobert de plomes, bec, ales, són ovípars i respiren per pulmons', 'Perquè són mamífers amb pèl', 'Perquè són peixos amb escates', 'Perquè són rèptils amb closca'], a: 0, e: 'La majoria de les aus volen, però algunes com l’estruç o el pingüí no volen i continuen tenint plomes, bec, ales i ous.' },
    { t: 'Vertebrats', q: 'Quin d’aquests animals SÍ que és un vertebrat encara que no tinga potes?', o: ['La llombriu de terra', 'La serp', 'La medusa', 'El llimac'], a: 1, e: 'La serp és un rèptil i té columna vertebral.' },
    { t: 'Vertebrats', q: 'Quin animal d’aquest grup SÍ és vertebrat? (L’intrús en invertebrats)', o: ['El cavallet de mar', 'L’estrella de mar', 'L’abella', 'La llombriu'], a: 0, e: 'El cavallet de mar és un peix vertebrat; els altres són invertebrats.' },
    { t: 'Vertebrats', q: 'Quina d’aquestes parelles ajunta dos vertebrats del MATEIX grup?', o: ['Conill i balena (tots dos mamífers)', 'Granota i fardatxo (tots dos rèptils)', 'Ratpenat i mussol (tots dos aus)', 'Tauró i dofí (tots dos peixos)'], a: 0, e: 'El conill i la balena són tots dos mamífers vertebrats.' },

    // --- INVERTEBRATS ---
    { t: 'Invertebrats', q: 'Quina és la característica principal dels animals invertebrats?', o: ['Tenen closca de pedra', 'Viuen sempre sota terra', 'No tenen columna vertebral ni esquelet intern', 'No tenen boca ni ulls'], a: 2, e: 'Els invertebrats no tenen columna vertebral ni esquelet intern.' },
    { t: 'Invertebrats', q: 'Com es reprodueixen la gran majoria dels animals invertebrats?', o: ['Són ovípars (naixen d’ous)', 'Són vivípars i mamen llet', 'Naixen de llavors', 'No es reprodueixen'], a: 0, e: 'La majoria dels invertebrats són ovípars: ponen ous dels quals naixen les cries.' },
    { t: 'Invertebrats', q: 'Quin d’aquests animals és un INVERTEBRAT?', o: ['El gos', 'L’àguila', 'El caragol', 'La truita'], a: 2, e: 'El caragol és un mol·lusc invertebrat: no té columna vertebral.' },
    { t: 'Invertebrats', q: 'Quantes potes tenen els insectes com la formiga, la papallona o l’abella?', o: ['4 potes', '6 potes', '8 potes', '10 potes'], a: 1, e: 'Els insectes són artròpodes amb 6 potes, 2 antenes i cos dividit en cap, tòrax i abdomen.' },
    { t: 'Invertebrats', q: 'En què es diferencia una aranya d’un insecte?', o: ['L’aranya té 8 potes i no té antenes; l’insecte té 6 potes i antenes', 'L’aranya té plomes i l’insecte pèl', 'L’aranya és un peix i l’insecte un mamífer', 'L’aranya té columna vertebral'], a: 0, e: 'Les aranyes són aràcnids (8 potes, sense antenes) i els insectes tenen 6 potes.' },
    { t: 'Invertebrats', q: 'A quin grup d’artròpodes pertanyen el cranc i la gamba, que tenen closca dura i 10 potes o més?', o: ['Crustacis', 'Amfibis', 'Mol·luscos', 'Rèptils'], a: 0, e: 'Crancs, gambes i llagostes són crustacis (artròpodes invertebrats).' },
    { t: 'Invertebrats', q: 'A quin grup d’invertebrats pertanyen el caragol, la clòtxina i el pop?', o: ['Als amfibis', 'Als rèptils', 'Als mol·luscos', 'Als mamífers'], a: 2, e: 'Els mol·luscos tenen el cos bla; molts tenen closca (caragol, clòtxina) i altres no (pop, llimac).' },
    { t: 'Invertebrats', q: 'Quin animal és l’INTRÚS en aquest grup d’invertebrats?', o: ['L’estrella de mar', 'L’abella', 'El cocodril', 'La medusa'], a: 2, e: 'El cocodril és un rèptil vertebrat; l’estrella de mar, l’abella i la medusa són invertebrats.' },
    { t: 'Invertebrats', q: 'Quin animal és l’INTRÚS en aquest grup de vertebrats?', o: ['La granota', 'El colom', 'El pop', 'El gat'], a: 2, e: 'El pop és un mol·lusc invertebrat; granota, colom i gat són vertebrats.' },
    { t: 'Invertebrats', q: 'Com és el cos d’una llombriu de terra?', o: ['Bla, allargat i dividit en anells, sense potes (anèl·lid invertebrat)', 'Dur, amb plomes i amb bec', 'Cobert d’escates i amb aletes', 'Amb sis potes i ales'], a: 0, e: 'La llombriu és un anèl·lid invertebrat de cos bla i allargat sense potes.' },
    { t: 'Invertebrats', q: 'Si un animal té closca per a protegir el seu cos bla i no té columna vertebral, és...', o: ['Un mamífer', 'Una au', 'Un invertebrat', 'Un peix'], a: 2, e: 'Tindre closca no implica tindre columna vertebral: molts invertebrats es protegeixen així.' },
    { t: 'Invertebrats', q: 'Quin d’aquests animals marins és un INVERTEBRAT?', o: ['El tauró', 'La medusa', 'La sardina', 'La rajada'], a: 1, e: 'La medusa és un invertebrat de cos gelatinós; tauró, sardina i rajada són peixos vertebrats.' },
    { t: 'Invertebrats', q: 'A quin grup d’invertebrats pertanyen l’estrella de mar i l’eriçó de mar?', o: ['Equinoderms', 'Mamífers', 'Aus', 'Peixos'], a: 0, e: 'L’estrella de mar i l’eriçó de mar són equinoderms (invertebrats marins).' },

    // --- COS I SENTITS ---
    { t: 'Cos i sentits', q: 'Quin òrgan bombeja la sang per tot el nostre cos?', o: ['Els pulmons', 'El cor', 'L’estómac', 'Els renyons'], a: 1, e: 'El cor impulsa la sang per tot el cos.' },
    { t: 'Cos i sentits', q: 'Quins òrgans usem per a respirar i prendre oxigen de l’aire?', o: ['Els pulmons', 'Els intestins', 'Els ossos', 'La llengua'], a: 0, e: 'Els pulmons prenen oxigen de l’aire en inspirar.' },
    { t: 'Cos i sentits', q: 'Quina part de l’esquelet protegeix el cervell?', o: ['Les costelles', 'El fèmur', 'El crani', 'El genoll'], a: 2, e: 'El crani protegeix el cervell.' },
    { t: 'Cos i sentits', q: 'Quin és l’òrgan del sentit del gust i quin el del tacte?', o: ['Gust: llengua; tacte: pell', 'Gust: nas; tacte: oïda', 'Gust: pell; tacte: llengua', 'Gust: ull; tacte: nas'], a: 0, e: 'La llengua percep els sabors i la pell percep el tacte i la temperatura.' },
    { t: 'Cos i sentits', q: 'Quin és l’òrgan del sentit de l’oïda?', o: ['L’oïda', 'El nas', 'La llengua', 'La pell'], a: 0, e: 'L’oïda ens permet escoltar els sons.' },

    // --- PLANTES I NATURA ---
    { t: 'Plantes i natura', q: 'Com s’anomena el procés pel qual les plantes fabriquen el seu propi aliment amb llum solar?', o: ['Respiració', 'Fotosíntesi', 'Evaporació', 'Desembocadura'], a: 1, e: 'En la fotosíntesi la planta fabrica el seu aliment amb llum solar, aigua, aire i sals minerals.' },
    { t: 'Plantes i natura', q: 'Quina part de la planta subjecta la planta a terra i absorbeix aigua i sals minerals?', o: ['L’arrel', 'La flor', 'El fruit', 'La fulla'], a: 0, e: 'L’arrel subjecta la planta a terra i absorbeix aigua i sals minerals.' },
    { t: 'Plantes i natura', q: 'En quina part de la planta es fa principalment la fotosíntesi?', o: ['En les fulles', 'En les arrels', 'En les llavors', 'En l’escorça'], a: 0, e: 'Les fulles capten la llum del sol i fan la fotosíntesi.' },

    // --- AIGUA, PAISATGES I TERRA ---
    { t: 'Aigua, paisatges i Terra', q: 'En quins tres estats trobem l’aigua a la natura i com s’anomena quan el vapor forma núvols?', o: ['Sòlid, líquid i gasós; condensació', 'Fred, tebi i calent; fusió', 'Riu, mar i llac; marea', 'Gel, neu i pedra; rotació'], a: 0, e: 'L’aigua està en estat sòlid, líquid o gasós, i en refredar-se el vapor i formar núvols es produeix la condensació.' },
    { t: 'Aigua, paisatges i Terra', q: 'Quant dura la rotació de la Terra i què origina, i quant dura la translació?', o: ['Rotació: 24 h (dia/nit); translació: 365 dies (estacions)', 'Rotació: 365 dies (dia/nit); translació: 24 h (estacions)', 'Rotació: 7 dies; translació: 30 dies', 'Rotació: 12 hores; translació: 100 dies'], a: 0, e: 'La rotació dura 24 hores i produeix el dia i la nit; la translació dura 365 dies i origina les estacions.' },
    { t: 'Aigua, paisatges i Terra', q: 'Com s’anomena un conjunt de muntanyes alineades i com s’anomena un conjunt d’illes pròximes?', o: ['Serralada o serra; arxipèlag', 'Plana; península', 'Badia; altiplà', 'Golf; vall'], a: 0, e: 'Diverses muntanyes unides formen una serralada o serra, i diverses illes pròximes formen un arxipèlag.' }
  ]
};
