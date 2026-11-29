/* =========================================================================
   ASIGNATURA: RELIGIÓN Y VALORES (asignaturas/religion.js)
   - Curso: 3º de Primaria
   - Valores, parábolas, relatos bíblicos, vida de Jesús y fiestas.
   ========================================================================= */
window.ASIGNATURAS_MODULOS.religion = {
  id: 'religion',
  name: 'Religión',
  icon: '🕊️',
  desc: 'Valores, parábolas y fiestas',
  bg: 'bg-religion',

  studyTitle: '🕊️ Repaso de Religión y Valores',
  studyBlocks: {
    valores: {
      label: '💛 Valores humanos',
      title: '💛 Valores que nos ayudan a convivir',
      items: [
        { es: 'Compartir y ayudar a los demás', va: 'Solidaridad' },
        { es: 'Cuidar y respetar a los amigos', va: 'Amistad' },
        { es: 'Reconocer errores y disculparse', va: 'Perdón' },
        { es: 'Tratar bien a todas las personas', va: 'Respeto' },
        { es: 'Dar sin esperar nada a cambio', va: 'Generosidad' },
        { es: 'Saber ponerse en el lugar del otro', va: 'Empatía' }
      ]
    },
    parabolas: {
      label: '📖 Parábolas de Jesús',
      title: '📖 Parábolas y sus enseñanzas',
      items: [
        { es: 'Ayudar al herido del camino', va: 'Buen Samaritano' },
        { es: 'El padre recibe al hijo arrepentido', va: 'Hijo Pródigo' },
        { es: 'El pastor busca a la oveja perdida', va: 'Oveja Perdida' },
        { es: 'Sembrar la palabra de Dios', va: 'El Sembrador' }
      ]
    },
    fiestas: {
      label: '🎉 Fiestas cristianas',
      title: '🎉 Calendario cristiano',
      items: [
        { es: 'Nacimiento de Jesús', va: 'Navidad (25 diciembre)' },
        { es: 'Resurrección de Jesús', va: 'Pascua' },
        { es: 'Venida del Espíritu Santo', va: 'Pentecostés' },
        { es: 'Preparación de 4 semanas antes de Navidad', va: 'Adviento' }
      ]
    }
  },

  questions: [
    { t: 'Valores', q: '¿Qué significa ser solidario?', o: ['Ayudar y compartir con quien lo necesita', 'Guardar todo solo para uno mismo', 'Reírse de los demás', 'No escuchar a nadie'], a: 0, e: 'La solidaridad nos une y ayuda a los demás.' },
    { t: 'Valores', q: 'Pedir perdón cuando nos equivocamos ayuda a...', o: ['Construir la paz y cuidar la amistad', 'Enfadarnos más', 'Tener siempre la razón', 'No volver a jugar'], a: 0, e: 'El perdón repara la amistad.' },
    { t: 'Valores', q: '¿Qué valor mostramos cuando prestamos nuestros juguetes?', o: ['Generosidad', 'Egoísmo', 'Envidia', 'Pereza'], a: 0, e: 'Compartir sin esperar nada es generosidad.' },
    { t: 'Valores', q: 'Cuando un amigo está triste, lo mejor es...', o: ['Escucharle y animarle', 'Ignorarle', 'Burlarse de él', 'Contárselo a todos'], a: 0, e: 'La empatía es saber ponerse en el lugar del otro.' },
    { t: 'Valores', q: '¿Qué significa respetar a los demás?', o: ['Tratarles con educación y escuchar sus opiniones', 'Imponer siempre mi opinión', 'Hablar sin escuchar', 'No dejarles participar'], a: 0, e: 'El respeto es la base de la convivencia.' },
    { t: 'Valores', q: 'En el patio vemos a un niño solo y triste. ¿Qué hacemos?', o: ['Acercarnos e invitarle a jugar', 'Pasar de largo', 'Reírnos', 'Decirle que se vaya'], a: 0, e: 'La inclusión empieza con un pequeño gesto.' },
    { t: 'Valores', q: '¿Qué valor nos ayuda a decir siempre la verdad?', o: ['La sinceridad / honestidad', 'La mentira', 'El engaño', 'La trampa'], a: 0, e: 'Ser sincero es decir siempre la verdad.' },

    { t: 'Parábolas', q: '¿Qué nos enseña la Parábola del Buen Samaritano?', o: ['Que debemos ayudar a cualquier persona que nos necesite', 'Que hay que pasar de largo sin mirar', 'Que solo ayudamos a los conocidos', 'Que viajar es aburrido'], a: 0, e: 'El Buen Samaritano ayudó al herido del camino.' },
    { t: 'Parábolas', q: 'En la parábola del Hijo Pródigo, ¿cómo recibe el padre a su hijo cuando vuelve arrepentido?', o: ['Con un abrazo lleno de alegría y perdón', 'Con un castigo severo', 'Cerrándole la puerta', 'Sin hablarle'], a: 0, e: 'Enseña el amor incondicional y el perdón.' },
    { t: 'Parábolas', q: 'En la parábola de la Oveja Perdida, ¿qué hace el pastor cuando falta 1 oveja?', o: ['Va a buscarla hasta encontrarla y se alegra mucho', 'La abandona en el monte', 'Se enfada con las otras 99', 'Vende el rebaño'], a: 0, e: 'Cada persona es única y valiosa.' },
    { t: 'Parábolas', q: '¿Quién ayudó al herido en el camino en la parábola del Buen Samaritano?', o: ['Un samaritano que pasaba por allí', 'Un sacerdote', 'Un levita', 'Un soldado'], a: 0, e: 'El samaritano, que era un extranjero, fue quien ayudó.' },
    { t: 'Parábolas', q: '¿Qué enseña la parábola del Sembrador?', o: ['Que hay que sembrar la palabra de Dios en buen terreno', 'Que solo hay que trabajar en el campo', 'Que las semillas no crecen', 'Que hay que dormir mucho'], a: 0, e: 'El sembrador reparte semillas en distintos terrenos.' },

    { t: 'Relatos bíblicos', q: '¿Qué señal apareció en el cielo al final del diluvio en el relato de Noé?', o: ['Un arcoíris', 'Una estrella fugaz', 'Un eclipse', 'Una nube negra'], a: 0, e: 'El arcoíris simboliza la paz y el cuidado de la vida.' },
    { t: 'Relatos bíblicos', q: '¿Con qué venció el joven David al gigante Goliat?', o: ['Con una honda y una piedra', 'Con una espada gigante', 'Con un ejército', 'Con un escudo de hierro'], a: 0, e: 'David confió en Dios y usó su honda.' },
    { t: 'Relatos bíblicos', q: '¿Cómo se llamaba el profeta que fue tragado por una gran ballena?', o: ['Jonás', 'Moisés', 'Abraham', 'Isaías'], a: 0, e: 'Jonás estuvo tres días dentro del gran pez.' },
    { t: 'Relatos bíblicos', q: '¿Qué recibió Moisés en la cima del monte Sinaí?', o: ['Las Tablas de la Ley (los Diez Mandamientos)', 'Un mapa del desierto', 'Una corona', 'Un arca de madera'], a: 0, e: 'Dios le entregó los Diez Mandamientos.' },
    { t: 'Relatos bíblicos', q: '¿Cómo se llamaba el mar que se abrió para que pasara el pueblo de Israel?', o: ['El Mar Rojo', 'El Mar Mediterráneo', 'El Mar Negro', 'El Océano Atlántico'], a: 0, e: 'Moisés extendió su bastón y el Mar Rojo se abrió.' },

    { t: 'Vida de Jesús', q: '¿Dónde nació Jesús según los Evangelios?', o: ['En Belén', 'En Roma', 'En Egipto', 'En Grecia'], a: 0, e: 'Jesús nació en Belén.' },
    { t: 'Vida de Jesús', q: '¿Cómo se llamaban la madre y el padre adoptivo de Jesús en la Tierra?', o: ['María y José', 'Isabel y Zacarías', 'Marta y Lázaro', 'Ana y Joaquín'], a: 0, e: 'La Sagrada Familia está formada por Jesús, María y José.' },
    { t: 'Vida de Jesús', q: '¿En qué ciudad creció Jesús?', o: ['Nazaret', 'Jerusalén', 'Belén', 'Roma'], a: 0, e: 'Jesús creció en Nazaret, por eso se le llama "el Nazareno".' },
    { t: 'Vida de Jesús', q: '¿Cuántos apóstoles eligió Jesús para que le siguieran más de cerca?', o: ['12 apóstoles', '7 apóstoles', '3 apóstoles', '20 apóstoles'], a: 0, e: 'Jesús eligió a 12 apóstoles.' },
    { t: 'Vida de Jesús', q: '¿Qué hizo Jesús con los panes y los peces?', o: ['Multiplicarlos para dar de comer a mucha gente', 'Guardarlos para él solo', 'Venderlos en el mercado', 'Esconderlos'], a: 0, e: 'Con 5 panes y 2 peces alimentó a miles de personas.' },
    { t: 'Vida de Jesús', q: '¿Qué enseñó Jesús que es el mandamiento más importante?', o: ['Amar a Dios y al prójimo como a ti mismo', 'Estudiar mucho', 'Ganar dinero', 'Gobernar a los demás'], a: 0, e: 'El amor a Dios y al prójimo resume toda la ley.' },

    { t: 'Fiestas', q: '¿Qué celebran los cristianos en Navidad?', o: ['El nacimiento de Jesús', 'El final del curso', 'El verano', 'Una carrera'], a: 0, e: 'Navidad celebra el nacimiento de Jesús.' },
    { t: 'Fiestas', q: '¿Qué celebran los cristianos el Domingo de Pascua?', o: ['La resurrección de Jesús', 'Su nacimiento', 'La llegada del verano', 'El año nuevo'], a: 0, e: 'En Pascua se celebra que Jesús resucitó al tercer día.' },
    { t: 'Fiestas', q: '¿Qué es la Cuaresma?', o: ['Los 40 días de preparación antes de Pascua', 'Un mes de vacaciones', 'Una fiesta de cumpleaños', 'Un día de mercado'], a: 0, e: 'La Cuaresma es un tiempo de preparación y reflexión.' },
    { t: 'Fiestas', q: '¿En qué fecha se celebra la Navidad?', o: ['El 25 de diciembre', 'El 6 de enero', 'El 1 de enero', 'El 24 de junio'], a: 0, e: 'La Navidad se celebra el 25 de diciembre.' },
    { t: 'Fiestas', q: '¿Qué fiesta cristiana celebra la venida del Espíritu Santo?', o: ['Pentecostés', 'Navidad', 'Adviento', 'Cuaresma'], a: 0, e: 'Pentecostés se celebra 50 días después de Pascua.' },
    { t: 'Fiestas', q: '¿Cómo se llama el tiempo de preparación de 4 semanas antes de Navidad?', o: ['Adviento', 'Cuaresma', 'Pascua', 'Pentecostés'], a: 0, e: 'El Adviento son las 4 semanas previas a Navidad.' },
    { t: 'Fiestas', q: '¿Qué se celebra el Día de Todos los Santos?', o: ['Se recuerda a todos los santos y difuntos', 'El nacimiento de Jesús', 'La resurrección', 'El verano'], a: 0, e: 'Se celebra el 1 de noviembre.' },

    { t: 'María', q: '¿Cómo se llama la madre de Jesús?', o: ['María', 'Marta', 'Isabel', 'Ana'], a: 0, e: 'La Virgen María es la madre de Jesús.' },
    { t: 'María', q: '¿Qué día se celebra la Inmaculada Concepción?', o: ['El 8 de diciembre', 'El 25 de diciembre', 'El 6 de enero', 'El 15 de agosto'], a: 0, e: 'La Inmaculada se celebra el 8 de diciembre.' }
  ]
};
