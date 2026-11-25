/* Contenido en español – ayuda por estado, dinero, escuelas, médicos, cartas, comunidad.
 * Los enlaces marcados "(en inglés)" solo están disponibles en inglés.
 */
window.IMMY = window.IMMY || {};
IMMY.es = IMMY.es || {};

IMMY.es.wigLaws = {
  MN: 'Minnesota fue el primer estado (1987) en exigir que los planes de salud cubran pelucas para personas con alopecia areata. Pregúntele a su plan por el límite anual y si necesita receta.',
  MA: 'Massachusetts tiene una ley de cobertura de prótesis capilares (pelucas). Consulte con su aseguradora si el diagnóstico de su hijo califica.',
  MO: 'La ley de cobertura de pelucas de Missouri aplica a niños (18 años o menos). Pregúntele a su plan cómo presentar el reclamo.',
  OK: 'Oklahoma tiene una ley sobre la cobertura de pelucas u otras prótesis capilares (36 O.S. § 6060.9). Verifique si aplica al diagnóstico y al plan de su hijo.'
};

IMMY.es.stateResources = function (code, name) {
  return [
    { icon: '🤝', cat: 'Grupos de apoyo', title: `Grupos de apoyo de NAAF en ${name}`,
      desc: 'Grupos de apoyo en persona y por teléfono, incluidos grupos para niños y para padres, de la National Alopecia Areata Foundation. (en inglés)',
      link: `https://www.naaf.org/support-contacts/?state=${code}`, linkText: 'Ver grupos' },
    { icon: '📄', cat: 'Grupos de apoyo', title: 'Folletos de NAAF en español',
      desc: 'Folletos gratis en español: ¿Qué es la alopecia areata?, cómo afrontarla, recursos de apoyo y guía para padres.',
      link: 'https://www.naaf.org/patient-brochures/', linkText: 'Ver folletos' },
    { icon: '🌐', cat: 'Grupos de apoyo', title: 'Grupos virtuales de NAAF',
      desc: 'Grupos en línea a los que puede unirse desde cualquier lugar, ideal si todavía no hay un grupo cerca. (en inglés)',
      link: 'https://www.naaf.org/find-support', linkText: 'Buscar grupos virtuales' },
    { icon: '🧒', cat: 'Grupos de apoyo', title: 'Children\'s Alopecia Project (CAP)',
      desc: 'Grupos de apoyo, eventos y un programa de niños embajadores en todo el país. (en inglés)',
      link: 'https://childrensalopeciaproject.org/', linkText: 'Visitar CAP' },
    { icon: '👨‍👩‍👧', cat: 'Ayuda para familias (financiada por el gobierno)', title: `Centro de Información de Salud de Familia a Familia (${name})`,
      desc: 'Ayuda gratis, financiada por el gobierno federal, de padres capacitados para entender el seguro, las apelaciones y la atención de niños con condiciones de salud. Muchos centros atienden en español.',
      link: 'https://familyvoices.org/affiliates/', linkText: 'Buscar su centro' },
    { icon: '🏥', cat: 'Cobertura de salud (gobierno)', title: `Medicaid y CHIP en ${name}`,
      desc: 'Cobertura de salud gratis o de bajo costo para niños y adolescentes menores de 19. Puede cubrir visitas al dermatólogo y tratamientos recetados (muchas veces con autorización previa). Se puede solicitar en cualquier momento del año. Llame al 1-877-543-7669.',
      link: 'https://espanol.insurekidsnow.gov/', linkText: 'Ver si califica' },
    { icon: '🩺', cat: 'Cobertura de salud (gobierno)', title: `Programa Título V de ${name} para niños con necesidades especiales de salud`,
      desc: 'Cada estado tiene un programa Título V que ayuda a niños con necesidades de salud continuas a conseguir atención. Los requisitos varían según el estado. (en inglés)',
      link: 'https://mchb.tvisdata.hrsa.gov/', linkText: 'Buscar el programa de su estado' },
    { icon: '🎒', cat: 'Derechos en la escuela', title: `Centro para Padres de ${name}`,
      desc: 'Ayuda gratis para entender los planes 504 y las adaptaciones escolares, como permiso para usar gorra y planes contra el acoso.',
      link: 'https://www.parentcenterhub.org/find-your-center/', linkText: 'Buscar su Centro para Padres' },
    { icon: '⚖️', cat: 'Derechos en la escuela', title: `Agencia de Protección y Defensa de ${name}`,
      desc: 'Defensa legal gratis si su hijo sufre discriminación o si la escuela no da las adaptaciones. (en inglés)',
      link: 'https://www.ndrn.org/about/ndrn-member-agencies/', linkText: 'Buscar su agencia' },
    { icon: '🏛️', cat: 'Seguro médico', title: `Departamento de Seguros de ${name}`,
      desc: 'Pregunte si su estado exige la cobertura de pelucas (prótesis craneal) o pida ayuda para apelar un reclamo negado. (en inglés)',
      link: 'https://content.naic.org/state-insurance-departments', linkText: 'Buscar el departamento de su estado' },
    { icon: '☎️', cat: 'Ayuda local', title: 'Línea de ayuda local 211',
      desc: 'Marque 2-1-1 o busque en línea consejería, ayuda económica y servicios para familias cerca de usted. Hay atención en español.',
      link: 'https://www.211.org/', linkText: 'Buscar en 211' }
  ];
};

IMMY.es.money = {
  intro: 'La alopecia puede salir cara: visitas al médico, medicinas, pelucas y consejería. Aquí hay programas del gobierno, beneficios de impuestos y organizaciones que pueden ayudar. La mayoría son gratis para solicitar.',
  sections: [
    { title: 'Cobertura de salud del gobierno', icon: '🏛️', tint: 'brand', items: [
      { name: 'Medicaid y CHIP', who: 'Niños y adolescentes menores de 19 en familias con ingresos bajos o moderados (los límites son más altos de lo que mucha gente cree)', what: 'Cobertura gratis o de bajo costo para médicos, dermatología, recetas y consejería. Los medicamentos nuevos suelen necesitar autorización previa. Solicitar no afecta su situación migratoria.', link: 'https://espanol.insurekidsnow.gov/', how: 'Solicite en su estado en cualquier momento del año, o llame al 1-877-543-7669.' },
      { name: 'Programas Título V para niños con necesidades especiales de salud', who: 'Niños con condiciones de salud continuas (las reglas varían según el estado)', what: 'Programas estatales que ayudan a coordinar la atención, acceder a especialistas y a veces cubrir costos que el seguro no paga.', link: 'https://mchb.tvisdata.hrsa.gov/', how: 'Busque el programa de su estado y pregunte si la alopecia califica. (en inglés)' },
      { name: 'Mercado de Seguros Médicos (ACA)', who: 'Familias sin seguro del trabajo', what: 'Planes con créditos fiscales según sus ingresos que bajan el costo mensual.', link: 'https://www.cuidadodesalud.gov/', how: 'Inscríbase durante la Inscripción Abierta o después de un evento de vida que califique.' },
      { name: 'Leyes estatales de cobertura de pelucas', who: 'Familias en estados que exigen cubrir pelucas', what: 'Cerca de 9 estados exigen que algunos planes de seguro cubran pelucas (prótesis craneales), por lo general con un límite anual. Algunos solo cubren la caída de cabello por cáncer. Entre ellos están Minnesota, Massachusetts, Missouri (solo niños) y Oklahoma.', link: 'https://content.naic.org/state-insurance-departments', how: 'Pregunte a su aseguradora y al departamento de seguros de su estado. Pida una receta que diga "prótesis craneal" ("cranial prosthesis").' },
      { name: 'Buscador de beneficios de USA.gov', who: 'Todos', what: 'Encuentre otros beneficios federales y estatales para los que su familia pueda calificar.', link: 'https://www.usa.gov/es', how: 'Responda algunas preguntas para ver los programas.' }
    ]},
    { title: 'Ahorro en impuestos', icon: '🧾', tint: 'sun', items: [
      { name: 'Deducción de gastos médicos', who: 'Familias que detallan sus deducciones', what: 'El IRS permite deducir una peluca como gasto médico cuando un médico la recomienda para la salud mental de un paciente que perdió el cabello por una enfermedad. Las visitas al médico y las recetas también cuentan.', link: 'https://www.irs.gov/publications/p502', how: 'Guarde los recibos y la nota del médico. Vea la Publicación 502 del IRS (en inglés) o pregúntele a un preparador de impuestos.' },
      { name: 'Cuentas HSA / FSA', who: 'Familias con cuenta de ahorros para la salud o de gastos flexibles', what: 'Use dinero antes de impuestos para recetas, copagos y muchas veces pelucas con una carta de necesidad médica.', link: 'https://www.irs.gov/publications/p502', how: 'Pídale a su médico una carta de necesidad médica y consulte con el administrador de su plan.' }
    ]},
    { title: 'Pelucas y postizos gratis', icon: '💇', tint: 'pink', items: [
      { name: 'Children With Hair Loss', who: 'Niños y jóvenes con pérdida de cabello por motivos médicos', what: 'Prótesis capilares de cabello humano gratis, muchas veces con reemplazo anual.', link: 'https://www.childrenwithhairloss.us/', how: 'Solicite en línea (en inglés). Se necesita información del padre y del médico.' },
      { name: 'Wigs for Kids', who: 'Niños de 18 años o menos con pérdida de cabello por motivos médicos', what: 'Sistemas de cabello hechos a la medida, gratis.', link: 'https://wigsforkids.org/', how: 'Solicite en línea (en inglés). Puede haber tiempo de espera.' },
      { name: 'Locks of Love', who: 'Menores de 21 con pérdida de cabello médica a largo plazo y necesidad económica', what: 'Postizos a la medida gratis o a precio según ingresos.', link: 'https://locksoflove.org/', how: 'Envíe una solicitud con información económica y médica (en inglés).' },
      { name: 'Hair We Share', who: 'Niños y adultos con pérdida de cabello por motivos médicos', what: 'Pelucas de cabello humano gratis.', link: 'https://hairweshare.org/', how: 'Solicite en línea (en inglés).' }
    ]},
    { title: 'Ayuda para pagar medicinas', icon: '💊', tint: 'mint', items: [
      { name: 'Pfizer RxPathways (para Litfulo)', who: 'Pacientes sin seguro o con seguro insuficiente que califiquen por ingresos', what: 'El programa de asistencia de Pfizer puede dar el medicamento a bajo costo o gratis.', link: 'https://www.pfizerrxpathways.com/', how: 'El consultorio de su médico puede ayudarle a solicitar.' },
      { name: 'Tarjetas de ahorro del fabricante', who: 'Familias con seguro comercial (del trabajo)', what: 'Pueden bajar el copago de los inhibidores de JAK de marca. No se pueden usar con Medicaid ni otros seguros del gobierno.', link: 'https://www.litfulo.com/', how: 'Regístrese en el sitio oficial del medicamento (en inglés).' },
      { name: 'Medicine Assistance Tool', who: 'Todos', what: 'Buscador de programas de asistencia de los fabricantes.', link: 'https://medicineassistancetool.org/', how: 'Busque por el nombre del medicamento.' },
      { name: 'NeedyMeds', who: 'Todos', what: 'Base de datos gratis de programas de asistencia, tarjetas de descuento y clínicas de bajo costo.', link: 'https://www.needymeds.org/', how: 'Busque por medicamento o condición.' }
    ]},
    { title: 'Campamentos, eventos y becas', icon: '🏕️', tint: 'sky', items: [
      { name: 'Camp Discovery (Academia Americana de Dermatología)', who: 'Niños de unos 8 a 16 años con condiciones crónicas de la piel, incluida la alopecia', what: 'Una semana de campamento sin costo para las familias, incluido el viaje.', link: 'https://www.aad.org/public/kids/camp-discovery', how: 'Un dermatólogo envía la solicitud, por lo general a principios de año.' },
      { name: 'National Alopecia Areata Foundation (NAAF)', who: 'Niños, adolescentes y familias', what: 'Conferencia anual, programas para jóvenes, programa de mentores, recursos para escuelas y folletos en español.', link: 'https://www.naaf.org/patient-brochures/', how: 'Revise el sitio de NAAF para ver los programas actuales.' },
      { name: 'Children\'s Alopecia Project (CAP)', who: 'Niños con alopecia y sus familias', what: 'Grupos de apoyo, eventos y programas para fortalecer la confianza.', link: 'https://childrensalopeciaproject.org/', how: 'Busque eventos y grupos en su sitio (en inglés).' }
    ]}
  ],
  tips: [
    'Pídale a su dermatólogo que escriba "prótesis craneal" ("cranial prosthesis") en la receta de la peluca. Es el término que reconocen las aseguradoras.',
    'Si el seguro niega un tratamiento o una peluca, apele. Muchas negativas se revierten. El centro de Familia a Familia de su estado puede ayudarle.',
    'Guarde en una carpeta los recibos, las cartas del médico y las cartas del seguro.',
    'Solicite pronto a las organizaciones de pelucas gratis. Muchas tienen listas de espera.',
    'Pregunte en el consultorio si tienen un consejero financiero o un navegador de pacientes, y si ofrecen un intérprete gratis (es su derecho).'
  ]
};

IMMY.es.schools = {
  intro: 'Los niños pasan la mayor parte del día en la escuela. Un maestro que entiende la alopecia puede convertir un día difícil en un día seguro. Todo aquí es gratis para imprimir y compartir.',
  toolkit: [
    { id: 'teachers', icon: '🍎', title: 'Guía para maestros', summary: 'Qué es la alopecia, por lo que puede estar pasando el estudiante y formas sencillas de ayudar.',
      sections: [
        { h: 'Lo básico en 30 segundos', list: ['La alopecia areata es una condición autoinmune. El sistema inmunitario ataca los folículos pilosos y el cabello se cae en placas o por completo.', 'NO es contagiosa, NO la causó nada que hizo el estudiante y NO afecta la inteligencia ni la capacidad física.', 'El cabello puede caerse y volver a crecer de forma impredecible, a veces en cuestión de semanas.', 'Cerca del 2% de las personas la tienen en algún momento. Muchas la notan por primera vez en la niñez.'] },
        { h: 'Lo que el estudiante puede estar sintiendo', list: ['Inseguridad, sobre todo el día de fotos, en natación, en educación física o en días de viento.', 'Ansiedad de que le quiten o noten la gorra o la peluca.', 'Duelo y frustración cuando aparecen manchas nuevas, incluso después de que el cabello volvió a crecer.', 'Cansancio o distracción por citas médicas o cambios de tratamiento.'] },
        { h: 'Formas sencillas de ayudar', list: ['Hable primero en privado con el estudiante y su familia. Pregunte qué quieren que sepan los compañeros, si es que quieren algo.', 'Permita gorras, pañuelos o cubrecabezas, sin importar el código de vestimenta general.', 'Trate cualquier intento de tocar o quitar un cubrecabezas como un incidente grave de conducta.', 'Ofrezca una señal discreta para que el estudiante pueda salir si se siente mal.', 'Siente al estudiante lejos de ventiladores y rejillas si usa peluca.', 'Avise con tiempo antes de natación, maquillaje para teatro o fotos.', 'Nunca hable de la condición del estudiante con la clase sin permiso de la familia.'] },
        { h: 'Lo que hay que evitar', list: ['Decir "Bueno, solo es cabello". El cabello está muy ligado a la identidad.', 'Pedirle al estudiante que explique su condición frente a otros.', 'Suponer que el estudiante está en tratamiento contra el cáncer.', 'Comentar en público sobre el crecimiento o la caída, aunque sea algo positivo.'] }
      ]},
    { id: 'nurses', icon: '🩺', title: 'Guía para enfermeras escolares', summary: 'Medicamentos, protección solar, apoyo emocional y consejos para el plan de salud.',
      sections: [
        { h: 'Consideraciones de salud', list: ['El cuero cabelludo sin cabello se quema fácilmente. Permita protector solar y gorras en el recreo, al aire libre y en excursiones.', 'Sin cejas ni pestañas hay menos protección contra el polvo y el sudor. Permita lentes de sol o gafas al aire libre y en educación física.', 'La mayoría de los estudiantes con alopecia están sanos. Algunos tienen condiciones relacionadas como problemas de tiroides, eccema o alergias.', 'Los estudiantes que toman inhibidores de JAK por vía oral (por ejemplo, ritlecitinib desde los 12 años) pueden tener más riesgo de infecciones. Las familias pueden pedir que se les avise de brotes como varicela o influenza.', 'Los tratamientos tópicos suelen aplicarse en casa, pero puede que el estudiante necesite volver a aplicarlos en la escuela.'] },
        { h: 'Salud emocional', list: ['Los estudiantes con alopecia tienen tasas más altas de ansiedad y depresión. Esté atento a visitas frecuentes a la enfermería por molestias vagas, que pueden ser señal de que evita la escuela.', 'Coordine con el consejero escolar un plan de seguimiento.', 'Conozca su protocolo de crisis. Comparta el 988 (marcar 2 para español, o enviar AYUDA por texto al 988) con los estudiantes que lo necesiten.'] },
        { h: 'Planes y documentos', list: ['La alopecia puede calificar para un plan Sección 504 cuando afecta la participación o el bienestar del estudiante en la escuela.', 'Incluya permiso para usar cubrecabezas, protección solar, ajustes en educación física y natación, y una persona o espacio seguro.', 'Mantenga el plan confidencial y compártalo solo con el personal que lo necesite.', 'Ofrezca intérprete y documentos en español a las familias que lo necesiten.'] }
      ]},
    { id: 'accommodations', icon: '📋', title: 'Ejemplos de adaptaciones 504', summary: 'Una lista de adaptaciones de las que familias y escuelas pueden escoger.',
      sections: [
        { h: 'Apariencia y código de vestimenta', list: ['El estudiante puede usar gorra, pañuelo, bandana u otro cubrecabezas en todo momento, incluso en clase, asambleas y fotos.', 'Exención de gorros de natación o cascos que obliguen a quitarse la peluca. Ofrecer un lugar privado para cambiarse.', 'Aviso previo y repetición privada de las fotos escolares.'] },
        { h: 'Entorno físico', list: ['Sentarlo lejos de ventiladores, rejillas y ventanas si usa peluca.', 'Acceso a sombra, protector solar y lentes de sol en actividades al aire libre.', 'Gafas protectoras en educación física o en el laboratorio de ciencias si no tiene pestañas.'] },
        { h: 'Apoyo emocional', list: ['Una señal discreta para salir de clase e ir con una persona o a un espacio seguro designado.', 'Reuniones regulares con el consejero escolar.', 'Ausencias justificadas y plazos flexibles por citas médicas.'] },
        { h: 'Seguridad y acoso', list: ['Cualquier intento de quitar o tocar el cubrecabezas del estudiante se trata como acoso según la política escolar.', 'Un adulto designado al que el estudiante pueda acudir.', 'El personal que supervisa el tiempo libre (recreo, almuerzo, autobús) conoce el plan.'] },
        { h: 'Comunicación', list: ['La familia decide qué se comparte con los compañeros y cómo.', 'Presentación opcional en clase, dirigida por el estudiante o un adulto de confianza, solo si el estudiante quiere.', 'Las notas para maestros suplentes incluyen el permiso para usar cubrecabezas.'] }
      ]},
    { id: 'bullying', icon: '🛡️', title: 'Plan de respuesta contra el acoso', summary: 'Pasos para el personal cuando un estudiante con alopecia sufre burlas o acoso.',
      sections: [
        { h: 'En el momento', list: ['Deténgalo de inmediato y nómbrelo: "Eso no está bien. Aquí no hacemos comentarios sobre el cuerpo de nadie."', 'Si le quitaron el cubrecabezas, devuélvaselo en privado y ofrézcale un espacio privado.', 'Separe a los estudiantes. No haga que el estudiante afectado se explique o responda.'] },
        { h: 'El mismo día', list: ['Hable en privado con el estudiante afectado. Pregúntele qué necesita.', 'Avise a la familia y documente el incidente según la política escolar.', 'Aplique la política de disciplina al estudiante que lo hizo, y agregue educación sobre la alopecia cuando sea apropiado.'] },
        { h: 'Seguimiento', list: ['Vuelva a hablar con el estudiante en menos de una semana.', 'Si vuelve a pasar, escale el caso. Considere una lección en clase (vea Lecciones para el aula) con permiso de la familia.', 'Actualice el plan 504 si es necesario.', 'El acoso repetido por una discapacidad puede ser un asunto de derechos civiles bajo la Sección 504. Las familias pueden contactar a la Oficina de Derechos Civiles del Departamento de Educación de EE. UU.'] }
      ]},
    { id: 'hat-day', icon: '🧢', title: 'Kit del Día de la Gorra y Mes de Concientización', summary: 'Organice un evento divertido e inclusivo en septiembre, el Mes de Concientización sobre la Alopecia.',
      sections: [
        { h: 'Cómo funciona', list: ['Elija un día de septiembre. Todos pueden usar gorra con una pequeña donación (por ejemplo $1) o gratis.', 'Comparta 3 datos sobre la alopecia en los anuncios de la mañana.', 'Ofrezca una lección opcional en clase esa misma semana.', 'Done lo recaudado a una organización de alopecia o a un programa de pelucas gratis.'] },
        { h: 'Guion para el anuncio', list: ['"¡Hoy es el Día de la Gorra por la Concientización sobre la Alopecia! La alopecia es una condición en la que el sistema inmunitario hace que se caiga el cabello. No es contagiosa, y las personas con alopecia pueden hacer todo lo que hacen los demás. Hoy usamos gorras para mostrar que aquí todos pertenecemos."'] },
        { h: 'Tenga cuidado', list: ['Nunca convierta a un estudiante con alopecia en la "cara" del evento sin su entusiasta "sí".', 'Evite eventos de raparse la cabeza a menos que las familias con alopecia participen y estén de acuerdo.', 'Mantenga el enfoque en la pertenencia, no en la lástima.'] }
      ]}
  ],
  lessons: [
    { id: 'k2', grades: 'K–2', icon: '🌈', title: 'Todos somos diferentes', minutes: 20, casel: ['Conciencia social', 'Habilidades para relacionarse'],
      goals: ['Reconocer que las personas se ven diferentes de muchas maneras', 'Practicar palabras y acciones amables'],
      materials: ['Cuento corto para leer en voz alta (abajo)', 'Papel y crayones', 'Opcional: una canasta con gorras'],
      steps: ['Círculo (3 min): "Miremos alrededor. ¿Qué tiene de diferente cada uno de nosotros?" (color de cabello, estatura, lentes, pecas…)', 'Lectura en voz alta (5 min): "Esta es la historia de un niño que tiene alopecia. Un día se le empezó a caer parte del cabello. Los defensores de su cuerpo se confundieron. No le dolía, y no se contagia. Algunos niños se le quedaban mirando y eso lo ponía triste. Luego sus amigos aprendieron sobre la alopecia, y siguieron jugando fútbol con él todos los días."', 'Conversación (5 min): "¿Cómo crees que se sintió el niño cuando los niños se le quedaban mirando? ¿Qué podría hacer un buen amigo?"', 'Actividad (7 min): Dibuja tu "Súper Gorra", una gorra que te da el superpoder de la amabilidad. Compártela con un compañero.'],
      closing: 'Todos juntos: "¡Ser diferente está bien. Ser amable es genial!"' },
    { id: '35', grades: '3–5', icon: '🦠', title: 'Nuestro increíble (y a veces confundido) sistema inmunitario', minutes: 35, casel: ['Conciencia social', 'Toma de decisiones responsable'],
      goals: ['Explicar qué hace el sistema inmunitario', 'Entender que la alopecia no es contagiosa', 'Elegir acciones amables en situaciones difíciles'],
      materials: ['Tarjetas de mito y realidad (en la sección Aprender)', 'Tarjetas de situaciones (abajo)', 'Pizarrón'],
      steps: ['Inicio (5 min): "Tu cuerpo tiene un ejército que combate los gérmenes. ¿Qué pasa cuando te cortas?"', 'Enseñanza (8 min): El sistema inmunitario nos protege. A veces se confunde y ataca algo sano. En la alopecia areata, molesta las raíces del cabello y el cabello se cae. Las raíces siguen vivas, así que el cabello puede volver a crecer. NO es contagiosa.', 'Juego de mito o realidad (7 min): Lea las tarjetas. Los estudiantes se ponen de pie si es REALIDAD y se sientan si es MITO.', 'Situaciones (10 min): En grupos pequeños, comenten: (1) Un compañero nuevo usa gorra todos los días y alguien intenta quitársela. (2) Alguien dice "¡Guácala, te lo va a pegar!" (3) Un amigo dice que está triste porque perdió las cejas.', 'Compartir (5 min): Una idea por grupo.'],
      closing: 'Boleto de salida: "Algo que aprendí es… Algo amable que puedo hacer es…"' },
    { id: '68', grades: '6–8', icon: '🪞', title: 'Más allá de la apariencia', minutes: 45, casel: ['Autoconciencia', 'Conciencia social', 'Habilidades para relacionarse'],
      goals: ['Reflexionar sobre cómo la apariencia influye en la identidad', 'Distinguir entre un espectador y alguien que defiende', 'Practicar respuestas de apoyo'],
      materials: ['"Lee mi historia" (en la app)', 'Tarjetas de dramatización', 'Notas adhesivas'],
      steps: ['Escritura rápida (5 min): "Algo de mi apariencia que antes me preocupaba, o todavía me preocupa, es…" (privado, no se comparte)', 'Lectura (10 min): Lean los capítulos 3 y 6 de "Lee mi historia" en la app ("Los días difíciles" y "Dando la cara en la escuela").', 'Conversación (10 min): ¿Cómo hicieron las reacciones de los demás que todo fuera más difícil o más fácil para el niño de la historia? ¿Cuál es la diferencia entre curiosidad y quedarse mirando?', 'Enseñanza (5 min): Espectador vs. defensor. Formas seguras de intervenir: distraer, apoyar a la persona afectada, avisar a un adulto, hablar.', 'Dramatización (10 min): En parejas, practiquen cómo defender a alguien en una situación (le quitan la gorra, un comentario cruel en internet, un grupo se burla de una foto).', 'Galería (5 min): Cada estudiante escribe un mensaje de apoyo en una nota adhesiva para el "Muro de la Amabilidad".'],
      closing: 'Reflexión: "La próxima vez que vea que alguien es señalado por su apariencia, voy a…"' },
    { id: '912', grades: '9–12', icon: '📣', title: 'Diferencias visibles y abogacía', minutes: 50, casel: ['Conciencia social', 'Toma de decisiones responsable', 'Autocontrol'],
      goals: ['Analizar cómo los medios y las normas sociales moldean los estándares de belleza', 'Entender el impacto en la salud mental de las diferencias visibles', 'Planear una acción de concientización o abogacía'],
      materials: ['Videos cortos o artículos de defensores de la alopecia (elegidos por el maestro)', 'Datos de la sección Aprender', 'Hoja de planeación del proyecto'],
      steps: ['Calentamiento (5 min): "¿De dónde vienen nuestras ideas sobre el cabello y la apariencia \'normales\'?"', 'Datos (10 min): Qué es la alopecia areata, qué tan común es, las tasas más altas de ansiedad y depresión, y los avances recientes en tratamiento, como la primera pastilla aprobada por la FDA para adolescentes (2023).', 'Análisis de medios (10 min): Comparen cómo aparece la pérdida de cabello en anuncios y películas con cómo se presentan los defensores de la alopecia.', 'Conversación (10 min): ¿Qué es el sesgo por apariencia? ¿Cómo se ve en las escuelas, los trabajos e internet? ¿Qué protecciones existen?', 'Plan de acción (15 min): Cada grupo diseña una acción de concientización para septiembre (Mes de Concientización sobre la Alopecia), como un Día de la Gorra, una publicación en redes, una recaudación para pelucas gratis o una carta a un legislador sobre la cobertura de pelucas.'],
      closing: 'Opcional: compartan las mejores ideas con el consejo estudiantil.' }
  ],
  pledge: [
    'Permitir que los estudiantes con pérdida de cabello por motivos médicos usen cubrecabezas, sin importar el código de vestimenta',
    'Informar al personal sobre la alopecia con la guía gratis de AloCrew para maestros',
    'Tratar como acoso el quitar o tocar el cubrecabezas de un estudiante',
    'Ofrecer al menos una lección socioemocional sobre las diferencias visibles cada año',
    'Respetar la decisión de cada familia sobre qué se comparte con los compañeros'
  ],
  teacherNote: 'Hable siempre con el estudiante y su familia antes de dar una lección relacionada con un estudiante en particular. Nunca señale a un estudiante ni le pida que explique su condición, a menos que lo quiera con entusiasmo.'
};

IMMY.es.doctors = {
  ask: [
    { q: '¿Le volverá a crecer el cabello a mi hijo?', a: 'Muchas veces, sí. Los folículos en la alopecia areata siguen vivos, así que siempre es posible que el cabello vuelva a crecer. Los casos pequeños en placas suelen recuperarse en menos de un año, a veces sin tratamiento. Si la pérdida es extensa, empezó a muy temprana edad o lleva mucho tiempo, es menos probable que el cabello vuelva solo, pero los tratamientos nuevos han ayudado a mucha gente. Nadie puede predecir el curso en un niño específico, y esa es una de las partes más difíciles.' },
    { q: '¿La causó el estrés, la dieta o algo que hicimos?', a: 'No. La alopecia areata es una condición autoinmune con un fuerte componente genético. A veces un brote aparece después de estrés o una enfermedad, pero estos no causan la condición, y ninguna dieta ha demostrado causarla ni curarla. Muchos padres se sienten culpables. Por favor, no lo haga.' },
    { q: '¿Mi hijo necesita análisis de sangre?', a: 'Muchos dermatólogos revisan la tiroides, porque la enfermedad autoinmune de la tiroides es más común en personas con alopecia areata. Algunos también revisan la vitamina D, el hierro u otros valores según la historia del niño. También se necesitan análisis antes y durante el tratamiento con inhibidores de JAK por vía oral.' },
    { q: '¿Son seguras las inyecciones en el cuero cabelludo para los niños?', a: 'Las inyecciones de esteroide en las placas son un tratamiento común y eficaz para la alopecia en placas, por lo general en niños con edad suficiente para tolerarlas (muchas veces desde los 10 años). Los efectos secundarios pueden incluir dolor breve y adelgazamiento temporal de la piel (un pequeño hundimiento) donde se inyecta. Una crema para adormecer y la distracción ayudan.' },
    { q: '¿Cuándo deberíamos considerar una pastilla inhibidora de JAK?', a: 'Los inhibidores de JAK por lo general se consideran para la alopecia areata grave, muchas veces cuando el 50% o más del cuero cabelludo está afectado. En EE. UU., el ritlecitinib (Litfulo) está aprobado por la FDA desde los 12 años. El baricitinib y el deuruxolitinib están aprobados solo para adultos. Estos medicamentos requieren análisis de seguimiento y tienen advertencias de recuadro negro sobre infecciones graves y otros riesgos. El cabello puede volver a caerse si se deja el medicamento. Es una decisión compartida entre el adolescente, la familia y el médico.' },
    { q: '¿Puede vacunarse mi hijo mientras toma un inhibidor de JAK?', a: 'Los médicos suelen recomendar poner al día las vacunas antes de empezar un inhibidor de JAK. Por lo general se evitan las vacunas de virus vivos durante el tratamiento. Pídales a su dermatólogo y a su pediatra que se coordinen.' },
    { q: '¿Mis otros hijos también tendrán alopecia?', a: 'Los hermanos e hijos de personas con alopecia areata tienen una probabilidad algo mayor que la población general, pero la mayoría nunca la tiene. No hay una prueba para predecirla ni nada que deba hacer para prevenirla.' },
    { q: '¿Raparse la cabeza hace que el cabello crezca más grueso?', a: 'No. Raparse no cambia cómo funcionan los folículos. Algunas personas deciden raparse porque sienten más control o porque se ve más parejo. Es una decisión personal, no un tratamiento.' },
    { q: '¿Deberíamos ver a un consejero?', a: 'A muchas familias les ayuda. Los niños y adolescentes con alopecia tienen tasas más altas de ansiedad y depresión, y el apoyo temprano hace la diferencia. Esté atento a si evita la escuela, se aísla, duerme diferente o habla de hacerse daño. Si su hijo está en crisis, llame al 988 y marque 2, o envíe AYUDA por texto al 988.' }
  ],
  forDoctors: {
    asks: [
      { icon: '📝', title: 'Revisar una página', time: '~1 hora, una o dos veces al año', desc: 'Lea una página de Aprender o Tratamientos y sugiera cambios. Su nombre y credenciales aparecen como revisor.' },
      { icon: '🎤', title: 'Dirigir una sesión de "Pregúntale a un dermatólogo"', time: '45 min, cuando pueda', desc: 'Responda preguntas de familias en una sesión de video en vivo y moderada. Solo educación general.' },
      { icon: '🏥', title: 'Compartir AloCrew con sus pacientes', time: '1 minuto', desc: 'Ponga un volante de AloCrew con código QR en su sala de espera o en el resumen de la visita.' },
      { icon: '🧭', title: 'Unirse al consejo médico asesor', time: 'Llamada trimestral de 30 min', desc: 'Ayude a decidir qué contenido creamos y a mantener la información médica correcta.' }
    ],
    safeguards: [
      'Los médicos dan solo educación general. No se crea una relación médico-paciente ni se da consejo médico individual.',
      'AloCrew nunca comparte información de los pacientes con los médicos, y los médicos nunca ven los chats privados de la comunidad.',
      'Las sesiones en vivo son moderadas y las preguntas se revisan con anticipación.',
      'Se verifica la licencia de cada médico antes de que su nombre aparezca en la app.'
    ]
  }
};

IMMY.es.letterFields = {
  child: 'Nombre completo del niño',
  dob: 'Fecha de nacimiento del niño',
  parent: 'Nombre del padre, madre o tutor',
  phone: 'Teléfono o correo del padre o madre',
  school: 'Nombre de la escuela',
  grade: 'Grado',
  recipient: 'Dirigida a (nombre o cargo)',
  doctor: 'Nombre del médico',
  clinic: 'Nombre de la clínica o consultorio',
  diagnosis: 'Diagnóstico',
  since: 'Diagnosticado desde (mes/año)',
  insurer: 'Compañía de seguro',
  memberId: 'Número de miembro',
  claim: 'Número de reclamo o referencia',
  denied: 'Lo que negaron (ej. "peluca" o "ritlecitinib")',
  deniedDate: 'Fecha de la carta de negación',
  likes: 'Algunas cosas que a su hijo le encantan o en las que es bueno',
  covering: 'Lo que usa su hijo (ej. gorras, una peluca, nada)'
};

IMMY.es.diagnosisOptions = [
  'alopecia areata (CIE-10 L63.9)',
  'alopecia total (CIE-10 L63.0)',
  'alopecia universal (CIE-10 L63.1)',
  'alopecia areata en ofiasis (CIE-10 L63.2)'
];

IMMY.es.letters = [
  { id: 'wig-rx', title: 'Receta de peluca (prótesis craneal)', for: 'La firma su dermatólogo',
    why: 'Las aseguradoras, las cuentas HSA/FSA y el IRS reconocen el término "prótesis craneal" ("cranial prosthesis"). Lleve este borrador a su médico para que lo revise, lo corrija y lo firme en su papel membretado. Casi siempre debe enviarse en inglés.',
    body: `CARTA DE NECESIDAD MÉDICA – PRÓTESIS CRANEAL

Fecha: {{today}}

Paciente: {{child}}
Fecha de nacimiento: {{dob}}
Diagnóstico: {{diagnosis}}

A quien corresponda:

Estoy tratando a {{child}} por {{diagnosis}}, diagnosticada desde {{since}}. Esta condición autoinmune le ha causado una pérdida de cabello importante.

Receto una prótesis craneal (HCPCS A9282) por ser médicamente necesaria. La pérdida de cabello por esta condición tiene un impacto documentado en el bienestar psicológico y social de niños y adolescentes. La prótesis craneal es necesaria para reducir el malestar psicológico y apoyar la participación plena de mi paciente en la escuela y la vida diaria. También protege contra el sol y el frío.

Para cualquier pregunta, comuníquese con mi consultorio.

Atentamente,

______________________________
{{doctor}}
{{clinic}}` },
  { id: 'appeal', title: 'Carta de apelación al seguro', for: 'Usted la envía a su aseguradora',
    why: 'Muchas negativas se revierten al apelar. Envíela antes del plazo que aparece en su carta de negación (muchas veces 180 días). Adjunte la carta de su médico y guarde copias de todo. Usted tiene derecho a pedir servicios de intérprete a su aseguradora.',
    body: `Fecha: {{today}}

{{insurer}}
Atención: Departamento de Apelaciones

ASUNTO: Solicitud de apelación
Paciente: {{child}} (fecha de nacimiento {{dob}})
Número de miembro: {{memberId}}
Número de reclamo / referencia: {{claim}}

A quien corresponda:

Le escribo para apelar la negación de cobertura de {{denied}} para mi hijo/a, {{child}}, según su carta con fecha {{deniedDate}}.

{{child}} fue diagnosticado/a con {{diagnosis}} por {{doctor}}. Es una condición autoinmune crónica. {{doctor}} determinó que {{denied}} es médicamente necesario, como se explica en la carta de necesidad médica adjunta.

La pérdida de cabello por alopecia areata tiene un efecto bien documentado en la salud mental y el desarrollo social de niños y adolescentes, incluidas tasas más altas de ansiedad y depresión. Negar este tratamiento pone en riesgo la salud y el bienestar de mi hijo/a.

Solicito una revisión completa de esta decisión por un profesional médico con la experiencia adecuada. Si se mantiene la negación, por favor indíquenme los criterios clínicos específicos utilizados y cómo solicitar una revisión externa.

Adjunto: carta de necesidad médica, expedientes médicos relevantes y copia de la carta de negación.

Gracias por su pronta atención.

Atentamente,
{{parent}}
{{phone}}` },
  { id: '504', title: 'Solicitud de evaluación para plan 504', for: 'Usted la envía a la escuela',
    why: 'Una solicitud por escrito inicia el proceso 504. Envíela al director o al coordinador 504 de la escuela, y guarde una copia con la fecha en que la envió. Puede pedir un intérprete para las reuniones.',
    body: `Fecha: {{today}}

Para: {{recipient}}
{{school}}

ASUNTO: Solicitud de evaluación Sección 504 – {{child}}, Grado {{grade}}

Estimado/a {{recipient}}:

Le escribo para solicitar una evaluación de mi hijo/a, {{child}}, para un plan Sección 504.

{{child}} fue diagnosticado/a con {{diagnosis}} por {{doctor}}. La alopecia areata es una condición autoinmune crónica que afecta el sistema inmunitario y causa pérdida de cabello. Puede afectar mucho el bienestar emocional de mi hijo/a, su participación en actividades escolares y su seguridad frente al acoso.

Nos gustaría hablar de adaptaciones como:
• Permiso para usar gorra o cubrecabezas en todo momento, incluso en las fotos
• Acceso a protección solar y gafas protectoras al aire libre y en educación física
• Un lugar privado para cambiarse y adaptaciones para natación
• Una forma discreta de salir de clase y ver a un miembro del personal designado cuando se sienta mal
• Un plan claro para responder a las burlas, incluido cualquier intento de quitarle el cubrecabezas
• Flexibilidad por citas médicas

Por favor, comuníquese conmigo para programar una reunión. Con gusto puedo compartir una carta del médico de mi hijo/a.

Gracias,
{{parent}}
{{phone}}` },
  { id: 'hat', title: 'Solicitud de excepción para cubrecabezas', for: 'Usted la envía a la escuela',
    why: 'Úsela para una excepción rápida al código de vestimenta mientras avanza el plan 504, o si su hijo solo necesita esta adaptación.',
    body: `Fecha: {{today}}

Estimado/a {{recipient}}:

Mi hijo/a, {{child}} (Grado {{grade}}), tiene alopecia areata, una condición médica que causa pérdida de cabello. No es contagiosa.

Solicito una excepción médica al código de vestimenta para que {{child}} pueda usar {{covering}} en todo momento en la escuela, incluso en clase, en asambleas, en las fotos escolares y en excursiones.

Por favor, comparta esto con los maestros de {{child}}, los maestros suplentes y el personal de supervisión. También pedimos que cualquier intento de otro estudiante de tocar o quitar el cubrecabezas de {{child}} se trate como un incidente de acoso.

Con gusto puedo entregar una nota del médico si es necesario. Gracias por ayudar a {{child}} a sentirse seguro/a e incluido/a en {{school}}.

Atentamente,
{{parent}}
{{phone}}` },
  { id: 'teacher', title: 'Carta "Conozca a mi hijo" para maestros', for: 'Usted la envía a los maestros',
    why: 'Una nota corta y amable al inicio del año, o cuando empieza la caída del cabello. Mencione la guía gratis de AloCrew para maestros.',
    body: `Estimado/a {{recipient}}:

¡Estoy muy contento/a de que {{child}} esté en su clase este año! Quería contarle un poco sobre {{child}} para que pueda ayudarle a sentirse cómodo/a.

{{child}} tiene alopecia areata. Es una condición autoinmune que causa pérdida de cabello. No es contagiosa y no afecta el aprendizaje ni la capacidad física. El cabello puede caerse o volver a crecer en cualquier momento, y eso puede ser emocionalmente difícil.

{{child}} normalmente usa {{covering}}. Algunas cosas que ayudan:
• Por favor, permita el uso de cubrecabezas en todo momento
• Por favor, no le pida a {{child}} que explique su condición frente a la clase
• Si alguien se burla o intenta tocar su cubrecabezas, por favor intervenga y avíseme
• Preguntarle de vez en cuando en privado cómo está significa mucho

Algunas cosas que a {{child}} le encantan: {{likes}}.

Hay una guía gratis para maestros en la app AloCrew (AloCrew para Escuelas). Muchas gracias, y comuníquese conmigo cuando guste.

Con cariño,
{{parent}}
{{phone}}` }
];

IMMY.es.ageGroups = {
  kid: { label: 'Niño/a (8–12)', short: 'Niño' },
  teen: { label: 'Adolescente (13–17)', short: 'Adolescente' },
  parent: { label: 'Padre, madre o cuidador', short: 'Padre/Madre' },
  adult: { label: 'Adulto con alopecia (18+)', short: 'Adulto' }
};

IMMY.es.rooms = {
  'kids-corner': { name: 'Rincón de Niños', desc: 'Pasa el rato, cuenta chistes y habla con otros niños que te entienden.' },
  'kids-showtell': { name: 'Muestra y Cuenta', desc: '¡Comparte tu gorra favorita, un dibujo o algo genial que hiciste!' },
  'teen-lounge': { name: 'Sala de Adolescentes', desc: 'Escuela, amigos, crushes, la vida. Habla de lo que quieras con otros adolescentes.' },
  'teen-style': { name: 'Pelucas, Gorras y Estilo', desc: 'Comparte consejos sobre pelucas, cejas, gorras, pañuelos y lucir la calvicie.' },
  'teen-treatment': { name: 'Hablemos de Tratamientos (Adolescentes)', desc: 'Comparte experiencias con cremas, inyecciones y pastillas JAK. ¡No es consejo médico!' },
  'teen-bad-days': { name: 'Club de los Días Difíciles', desc: 'Un lugar para desahogarte y ser escuchado. Nadie tiene que arreglar nada.' },
  'new-families': { name: 'Recién Diagnosticados', desc: '¿Es nuevo en la alopecia? Pregunte lo que quiera. Familias con experiencia están aquí para ayudar.' },
  'parents-lounge': { name: 'Sala de Padres', desc: 'Criar a un hijo con alopecia: los logros, las preocupaciones, las escuelas.' },
  'grownup-treatment': { name: 'Tratamientos y Seguros', desc: 'Autorizaciones previas, apelaciones, efectos secundarios y lo que ha ayudado.' },
  'school-advocacy': { name: 'Escuela y Planes 504', desc: 'Permisos para gorras, planes contra el acoso y cómo hablar con los maestros.' },
  'wins': { name: 'Muro de Logros', desc: 'Celebre cada logro: cabello que vuelve, confianza, un gran día en la escuela.' }
};
