export type Category = {
  slug: string;
  name: string;
  color: string;
};

export type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: number;
  imageId: number;
  featured?: boolean;
};

export const categories: Category[] = [
  { slug: "economia", name: "Economía", color: "#2c5f8a" },
  { slug: "medio-ambiente", name: "Medio Ambiente", color: "#2d6a4f" },
  { slug: "cultura", name: "Cultura", color: "#5b2d82" },
  { slug: "deporte", name: "Deporte", color: "#8a4a1a" },
  { slug: "ciencia", name: "Ciencia", color: "#1a6a7a" },
  { slug: "regiones", name: "Regiones", color: "#7a2020" },
];

export const articles: Article[] = [
  {
    id: "1",
    slug: "colombia-mayor-tasa-empleo-decada",
    title: "Colombia registra su mayor tasa de empleo en la última década con más de 22 millones de trabajadores activos",
    excerpt: "El DANE reveló que la tasa de ocupación alcanzó el 61,3%, impulsada por el crecimiento del sector servicios, la construcción y el turismo en todo el territorio nacional.",
    content: "El Departamento Administrativo Nacional de Estadística (DANE) anunció hoy que Colombia alcanzó la mayor tasa de empleo en los últimos diez años, con más de 22 millones de trabajadores activos en el mercado laboral formal. Este hito representa un avance significativo en la recuperación económica del país y se atribuye principalmente al crecimiento sostenido del sector servicios, el auge del turismo internacional y la reactivación de la construcción en las principales ciudades.\n\nEl ministro de Hacienda destacó que este resultado refleja las políticas de formalización laboral implementadas en los últimos años, que han logrado incorporar a cientos de miles de colombianos al sistema de seguridad social. Ciudades como Medellín, Cali y Barranquilla lideraron el crecimiento en generación de empleo, con nuevas industrias tecnológicas y de servicios que absorben cada vez más talento humano calificado.\n\nLos expertos señalan que la consolidación de este crecimiento dependerá de mantener la estabilidad macroeconómica y continuar con las inversiones en educación técnica y formación profesional que el país ha venido priorizando en los últimos años.",
    category: "economia",
    author: "María Fernanda López",
    publishedAt: "2026-05-03T08:00:00Z",
    readTime: 5,
    imageId: 12,
    featured: true,
  },
  {
    id: "2",
    slug: "colombia-reforesta-50000-hectareas",
    title: "Colombia reforesta 50.000 hectáreas en la Amazonía en el mayor proyecto ambiental de su historia",
    excerpt: "La iniciativa, apoyada por 15 países, convierte a Colombia en referente global de restauración ecosistémica y crea 3.000 empleos para comunidades indígenas y campesinas.",
    content: "En una ceremonia histórica realizada en el departamento del Caquetá, el gobierno colombiano anunció la exitosa reforestación de 50.000 hectáreas en la Amazonía colombiana, el proyecto ambiental más ambicioso en la historia del país.\n\nLa iniciativa contó con el apoyo técnico y financiero de 15 países y organizaciones internacionales, permitió restaurar ecosistemas degradados y crear corredores biológicos que favorecen la biodiversidad de la región. Más de 3.000 familias campesinas e indígenas participaron activamente en el proceso, recibiendo capacitación y compensación económica por su labor de guardabosques.\n\nLos expertos estiman que las nuevas áreas forestales capturarán más de 2 millones de toneladas de CO2 al año, contribuyendo significativamente a los compromisos climáticos de Colombia ante la comunidad internacional.",
    category: "medio-ambiente",
    author: "Carlos Andrés Medina",
    publishedAt: "2026-05-03T09:30:00Z",
    readTime: 6,
    imageId: 22,
    featured: true,
  },
  {
    id: "3",
    slug: "egan-bernal-tour-francia-podio",
    title: "Egan Bernal regresa triunfal al Tour de Francia y conquista el podio en la etapa reina del Alpe d'Huez",
    excerpt: "El ciclista boyacense protagonizó una de las remontadas más emotivas en la historia del ciclismo mundial al atacar a 8 kilómetros de la cima.",
    content: "En una demostración de superación humana que conmovió al mundo del deporte, Egan Bernal protagonizó uno de los regresos más emocionantes en la historia del ciclismo profesional al conquistar el podio de la etapa reina del Tour de Francia.\n\nEl campeón boyacense mostró que la determinación colombiana no tiene límites al atacar a 8 kilómetros de la cima del Alpe d'Huez, dejando atrás a varios de los favoritos y cruzando la línea de meta en segundo lugar entre el delirio de miles de aficionados colombianos presentes en las laderas de la montaña francesa.\n\nLa proeza de Bernal es aún más significativa considerando el largo proceso de rehabilitación que debió afrontar tras su accidente, y se convierte en un símbolo de la resiliencia del deporte colombiano en los escenarios mundiales.",
    category: "deporte",
    author: "Sebastián Vargas",
    publishedAt: "2026-05-03T10:00:00Z",
    readTime: 4,
    imageId: 32,
    featured: true,
  },
  {
    id: "4",
    slug: "vacuna-dengue-colombia",
    title: "Investigadores colombianos desarrollan vacuna contra el dengue con 95% de eficacia en ensayos clínicos",
    excerpt: "El equipo de la Universidad de los Andes logró un hito científico que beneficiará a millones de personas en América Latina y podría erradicar la enfermedad en una generación.",
    content: "Un equipo de investigadores de la Universidad de los Andes y el Instituto Nacional de Salud de Colombia anunció el desarrollo exitoso de una nueva vacuna contra el dengue con una eficacia del 95% en los ensayos clínicos de fase III.\n\nEste logro científico, publicado en la revista The Lancet, representa un hito para la medicina latinoamericana y podría cambiar radicalmente la forma en que se combate esta enfermedad que afecta a millones de personas cada año.\n\nLa vacuna, denominada DenVax-Col, utiliza una plataforma de ARN mensajero adaptada específicamente a los cuatro serotipos del virus del dengue presentes en Colombia y el resto de América Latina. La OPS ya anunció su interés en el proceso de aprobación acelerada.",
    category: "ciencia",
    author: "Dra. Liliana Ospina",
    publishedAt: "2026-05-03T11:00:00Z",
    readTime: 7,
    imageId: 42,
    featured: true,
  },
  // ECONOMÍA
  {
    id: "5",
    slug: "exportaciones-cafe-tecnologia",
    title: "Exportaciones colombianas crecen 15% impulsadas por el café especial y los servicios digitales",
    excerpt: "Por primera vez en la historia, los servicios de tecnología superan al petróleo como segundo producto de exportación del país.",
    content: "Las exportaciones colombianas registraron un crecimiento del 15% en el primer semestre del año, impulsadas principalmente por el récord en exportaciones de café especial y el vertiginoso aumento de los servicios tecnológicos.\n\nSegún ProColombia, el país logró colocar sus productos en 187 mercados internacionales, con nuevos acuerdos comerciales en Asia y el Medio Oriente que abren oportunidades sin precedentes para los emprendedores colombianos.",
    category: "economia",
    author: "Andrés Patiño",
    publishedAt: "2026-05-02T08:00:00Z",
    readTime: 4,
    imageId: 52,
  },
  {
    id: "6",
    slug: "tercer-unicornio-colombia",
    title: "Nequi Lab se convierte en el tercer unicornio colombiano tras recaudar USD 50 millones",
    excerpt: "La fintech medellense cerrará el año con presencia en ocho países latinoamericanos y más de cinco millones de usuarios activos.",
    content: "Nequi Lab, una empresa de tecnología financiera fundada en Medellín, anunció la exitosa culminación de su ronda de financiación Serie C por un valor de 50 millones de dólares, lo que la convierte en el tercer unicornio colombiano.\n\nLa inversión permitirá a la startup expandir sus servicios de banca digital a ocho países latinoamericanos en los próximos 18 meses, con proyecciones de cinco millones de usuarios activos para finales de 2027.",
    category: "economia",
    author: "Valentina Cárdenas",
    publishedAt: "2026-05-01T14:30:00Z",
    readTime: 5,
    imageId: 62,
  },
  {
    id: "7",
    slug: "turismo-record-colombia",
    title: "El turismo en Colombia supera los 4,5 millones de visitantes internacionales en cifra histórica",
    excerpt: "Los ingresos por turismo superan por primera vez los 5.000 millones de dólares, generando casi un millón de empleos directos e indirectos.",
    content: "ProColombia anunció que el país recibió 4,5 millones de visitantes internacionales, superando todas las proyecciones previas y consolidando a Colombia como uno de los destinos turísticos de más rápido crecimiento en el mundo.\n\nLos ingresos por turismo superaron por primera vez los 5.000 millones de dólares, generando empleos para más de 800.000 colombianos en todo el territorio nacional.",
    category: "economia",
    author: "Daniela Morales",
    publishedAt: "2026-04-30T10:00:00Z",
    readTime: 4,
    imageId: 72,
  },
  {
    id: "8",
    slug: "parque-solar-cesar",
    title: "Colombia supera los 3.000 MW de energía limpia con la inauguración del parque solar más grande del país",
    excerpt: "El parque La Loma en el Cesar, con 800 MW de capacidad, sitúa a Colombia entre los diez países con mayor crecimiento en energía solar de Latinoamérica.",
    content: "El presidente de la República inauguró el parque solar La Loma, con una capacidad instalada de 800 megavatios, convirtiéndose en el mayor proyecto de energía solar de Colombia y uno de los más grandes de América Latina.\n\nCon esta nueva incorporación, el país supera los 3.000 MW de capacidad instalada en fuentes renovables, acelerando su transición hacia una matriz energética limpia y sostenible.",
    category: "economia",
    author: "Jorge Hernández",
    publishedAt: "2026-04-29T09:00:00Z",
    readTime: 5,
    imageId: 82,
  },
  // MEDIO AMBIENTE
  {
    id: "9",
    slug: "nuevas-especies-sierra-nevada",
    title: "Doce nuevas especies descubiertas en la Sierra Nevada de Santa Marta consolidan la riqueza natural de Colombia",
    excerpt: "El hallazgo, publicado en Nature, incluye siete especies de anfibios y tres de reptiles que solo existen en este ecosistema único en el mundo.",
    content: "Un equipo de biólogos del Instituto Alexander von Humboldt publicó en la revista Nature el descubrimiento de 12 nuevas especies de flora y fauna en la Sierra Nevada de Santa Marta, la montaña costera más alta del mundo.\n\nEntre los hallazgos destacan siete nuevas especies de anfibios, tres de reptiles y dos plantas endémicas que solo existen en este ecosistema único, reafirmando a Colombia como el segundo país más biodiverso del planeta.",
    category: "medio-ambiente",
    author: "Dr. Pedro Gómez",
    publishedAt: "2026-05-02T11:00:00Z",
    readTime: 6,
    imageId: 92,
  },
  {
    id: "10",
    slug: "corredor-verde-bogota",
    title: "El corredor verde de la Avenida Caracas, 22 kilómetros que transforman a Bogotá",
    excerpt: "El bulevar arbóreo más largo de América Latina reduce un 30% las emisiones de CO₂ en el corredor y recibe tres millones de usuarios al día.",
    content: "La Alcaldía de Bogotá inauguró el corredor verde de la Avenida Caracas, un proyecto urbanístico sin precedentes que transforma 22 kilómetros de esta importante arteria vial en un gran bulevar verde con miles de árboles nativos, ciclorrutas y espacios peatonales.\n\nEl proyecto reducirá en un 30% las emisiones de CO2 en el corredor y mejorará la calidad del aire para los más de 3 millones de bogotanos que lo utilizan a diario.",
    category: "medio-ambiente",
    author: "Sofía Ramírez",
    publishedAt: "2026-05-01T16:00:00Z",
    readTime: 4,
    imageId: 102,
  },
  {
    id: "11",
    slug: "1980-especies-aves-colombia",
    title: "Colombia supera las 1.980 especies de aves y mantiene el liderazgo mundial en biodiversidad aviar",
    excerpt: "Por décimo año consecutivo, ningún país en el mundo registra mayor diversidad de aves que Colombia, con 47 nuevas especies identificadas en la última campaña.",
    content: "El más reciente censo nacional de aves confirmó que Colombia cuenta con 1.980 especies registradas, consolidando su posición como el país con mayor diversidad aviar del planeta por décimo año consecutivo.\n\nEl estudio identificó 47 nuevas especies respecto al año anterior, lo que refleja tanto la riqueza natural del territorio colombiano como el avance en las técnicas de investigación científica.",
    category: "medio-ambiente",
    author: "Catalina Nieto",
    publishedAt: "2026-04-28T13:00:00Z",
    readTime: 5,
    imageId: 112,
  },
  {
    id: "12",
    slug: "reciclaje-record-colombia",
    title: "Colombia alcanza un récord histórico de 1,2 millones de toneladas recicladas gracias al trabajo de 120.000 recicladores",
    excerpt: "El crecimiento del 40% frente al año anterior convierte a Colombia en el referente latinoamericano de economía circular y gestión de residuos.",
    content: "El Ministerio de Ambiente reveló que Colombia recuperó 1,2 millones de toneladas de materiales reciclables durante 2025, representando un crecimiento del 40% frente al año anterior.\n\nEste logro es resultado del Sistema de Recolección Selectiva que formalizó la labor de más de 120.000 recicladores de oficio en las principales ciudades del país.",
    category: "medio-ambiente",
    author: "Tomás Acevedo",
    publishedAt: "2026-04-27T10:00:00Z",
    readTime: 4,
    imageId: 122,
  },
  // CULTURA
  {
    id: "13",
    slug: "festival-vallenato-unesco",
    title: "La UNESCO reconoce al Festival Vallenato como modelo mundial de preservación del patrimonio musical vivo",
    excerpt: "Con 200.000 asistentes de 45 países, la edición 2026 del festival consolida al vallenato como el género musical colombiano con mayor proyección internacional.",
    content: "La UNESCO otorgó al Festival de la Leyenda Vallenata un reconocimiento especial por ser modelo mundial en la preservación del patrimonio musical vivo.\n\nLa edición 2026 del festival batió su propio récord de asistencia con más de 200.000 personas de 45 países, consolidando al vallenato como uno de los géneros musicales con mayor proyección internacional en América Latina.",
    category: "cultura",
    author: "Ana María Díaz",
    publishedAt: "2026-05-02T15:00:00Z",
    readTime: 5,
    imageId: 132,
  },
  {
    id: "14",
    slug: "grammy-latinos-colombia",
    title: "Una noche histórica: Colombia arrasa en los Grammy Latinos con nueve premios",
    excerpt: "Shakira recibió el Premio a la Excelencia Musical mientras Karol G se alzó con Álbum y Artista del Año en la ceremonia más memorable para el país.",
    content: "Colombia vivió una noche de gloria en la ceremonia de los Grammy Latinos celebrada en Miami, donde los artistas colombianos se alzaron con 9 premios.\n\nShakira fue reconocida con el Premio a la Excelencia Musical por su legado artístico, mientras que Karol G ganó en las categorías de Álbum del Año y Artista del Año. La diversidad de géneros representados —vallenato, música andina, pop y urban— demostró la riqueza de la escena musical colombiana.",
    category: "cultura",
    author: "Juliana Bermúdez",
    publishedAt: "2026-05-01T20:00:00Z",
    readTime: 4,
    imageId: 142,
  },
  {
    id: "15",
    slug: "museo-medellin-latinoamerica",
    title: "El nuevo Museo de Arte de Medellín, con 12.000 m² y obras de 35 países, es el más moderno de Latinoamérica",
    excerpt: "El edificio diseñado por Daniel Bonilla integra arquitectura, naturaleza y tecnología para redefinir la experiencia museística en la región.",
    content: "La ciudad de Medellín inauguró la nueva sede del Museo de Arte de Medellín (MAM), un imponente edificio que se convierte en el museo de arte contemporáneo más moderno de América Latina.\n\nEl edificio cuenta con 20 salas de exhibición de última generación, un auditorio para 800 personas, espacios educativos y una colección permanente de más de 3.000 obras de artistas de 35 países.",
    category: "cultura",
    author: "Federico Restrepo",
    publishedAt: "2026-04-30T18:00:00Z",
    readTime: 5,
    imageId: 152,
  },
  {
    id: "16",
    slug: "piedad-bonnett-alfaguara",
    title: "Piedad Bonnett gana el Premio Alfaguara con 'Agua de Lluvia', una novela luminosa sobre La Guajira",
    excerpt: "Seleccionada entre más de 800 manuscritos, la novela fue celebrada por la profundidad de su mirada sobre el Caribe colombiano y la belleza de su prosa.",
    content: "La escritora colombiana Piedad Bonnett fue galardonada con el Premio Alfaguara de Novela 2026 por su obra 'Agua de Lluvia'.\n\nEl jurado destacó la profundidad narrativa de la obra, la belleza de su prosa y la capacidad de Bonnett para retratar la realidad social colombiana sin perder la dimensión poética de la historia ambientada en varias generaciones de una familia de pescadores de La Guajira.",
    category: "cultura",
    author: "Isabel Cano",
    publishedAt: "2026-04-29T12:00:00Z",
    readTime: 4,
    imageId: 162,
  },
  // DEPORTE
  {
    id: "17",
    slug: "colombia-sub20-mundial",
    title: "La Sub-20 clasifica al Mundial con siete victorias en siete partidos, 28 goles a favor y solo tres en contra",
    excerpt: "El torneo sudamericano más dominante de la historia reciente del fútbol colombiano catapulta a una generación que promete una nueva época dorada.",
    content: "La Selección Colombia Sub-20 clasificó al Campeonato Mundial con un invicto histórico de siete victorias en siete partidos.\n\nLos dirigidos por el técnico Héctor Cárdenas demostraron un fútbol vibrante y de altísima calidad técnica, anotando 28 goles y recibiendo solo 3, lo que los convierte en el mejor ataque y la mejor defensa del torneo de manera simultánea.",
    category: "deporte",
    author: "Juan Pablo Castro",
    publishedAt: "2026-05-02T20:00:00Z",
    readTime: 4,
    imageId: 172,
  },
  {
    id: "18",
    slug: "15-medallas-panamericanos",
    title: "Colombia consigue 15 medallas en los Juegos Panamericanos, el mejor resultado de su historia deportiva",
    excerpt: "Cinco oros, seis platas y cuatro bronces en atletismo, ciclismo, lucha, boxeo y tiro deportivo elevan al país al séptimo lugar del medallero.",
    content: "La delegación colombiana concluyó su participación en los Juegos Panamericanos con 15 medallas en total —5 de oro, 6 de plata y 4 de bronce—, ubicándose en el séptimo lugar del medallero general.\n\nLas medallas de oro llegaron desde el atletismo, el ciclismo de pista, la lucha libre, el boxeo y el tiro deportivo, reflejando la diversidad y profundidad del talento deportivo colombiano.",
    category: "deporte",
    author: "Laura Quintero",
    publishedAt: "2026-05-01T22:00:00Z",
    readTime: 5,
    imageId: 182,
  },
  {
    id: "19",
    slug: "mariana-pajon-quinto-mundial",
    title: "Mariana Pajón conquista su quinto título mundial de BMX ante 30.000 espectadores en Bogotá",
    excerpt: "La 'Reina del BMX' convierte la capital colombiana en el epicentro mundial de la disciplina con una actuación que dejó sin palabras a los expertos.",
    content: "Mariana Pajón escribió otro capítulo dorado en la historia del deporte colombiano al conquistar su quinto título mundial de BMX en Bogotá, ante más de 30.000 espectadores.\n\nLa 'Reina del BMX' demostró en cada carrera que sigue siendo la más completa del mundo en esta especialidad, combinando potencia, técnica y experiencia de manera magistral.",
    category: "deporte",
    author: "Camilo Sánchez",
    publishedAt: "2026-04-30T19:00:00Z",
    readTime: 4,
    imageId: 192,
  },
  {
    id: "20",
    slug: "liga-betplay-cinco-millones",
    title: "La Liga BetPlay rompe todos los récords con cinco millones de espectadores en los estadios esta temporada",
    excerpt: "El aumento del 35% en la asistencia demuestra que el fútbol colombiano vive un momento de esplendor que trasciende las fronteras nacionales.",
    content: "La Liga BetPlay Dimayor cerró la temporada con una cifra histórica de 5 millones de espectadores, el mejor registro en la historia del fútbol profesional colombiano.\n\nEste crecimiento del 35% frente a la temporada anterior refleja el auge del fútbol como espectáculo en Colombia, impulsado por las mejoras en los estadios y la proyección internacional del campeonato.",
    category: "deporte",
    author: "Ricardo Torres",
    publishedAt: "2026-04-28T17:00:00Z",
    readTime: 4,
    imageId: 202,
  },
  // CIENCIA
  {
    id: "21",
    slug: "biopol-col-plastico-platano",
    title: "BioPol-Col, el plástico hecho de cáscaras de plátano que podría revolucionar la industria del embalaje",
    excerpt: "El material creado en la Universidad Nacional se degrada en seis meses, tiene la resistencia del PET y puede fabricarse a escala industrial con desechos agrícolas.",
    content: "Investigadores de la Universidad Nacional de Colombia desarrollaron un nuevo tipo de plástico biodegradable fabricado a partir de las cáscaras de plátano.\n\nEl material, denominado BioPol-Col, se degrada en condiciones naturales en seis meses, tiene propiedades mecánicas comparables al PET convencional y puede producirse a escala industrial utilizando los desechos de las empacadoras de banano del Eje Cafetero y Urabá.",
    category: "ciencia",
    author: "Dr. Hernán Suárez",
    publishedAt: "2026-05-02T09:00:00Z",
    readTime: 6,
    imageId: 212,
  },
  {
    id: "22",
    slug: "facsat3-satelite-colombiano",
    title: "FACSAT-3, el primer satélite colombiano de observación, orbita la Tierra y ya envía imágenes del territorio nacional",
    excerpt: "Desarrollado íntegramente en Colombia por la Fuerza Aérea y la Universidad Nacional, el satélite monitoreará la deforestación y los desastres naturales en tiempo real.",
    content: "Colombia alcanzó un nuevo hito en su desarrollo científico con el exitoso lanzamiento del FACSAT-3, el primer satélite de observación terrestre desarrollado íntegramente en el país.\n\nEl satélite comenzará a transmitir imágenes de alta resolución del territorio colombiano, permitiendo el monitoreo en tiempo real de la deforestación, los desastres naturales y los cambios en el uso del suelo.",
    category: "ciencia",
    author: "Ing. Patricia Londoño",
    publishedAt: "2026-05-01T07:00:00Z",
    readTime: 6,
    imageId: 222,
  },
  {
    id: "23",
    slug: "vaupesina-a-malaria",
    title: "Vaupesina-A, el compuesto amazónico que supera a todos los tratamientos actuales contra la malaria resistente",
    excerpt: "Extraído de una planta medicinal del Vaupés usada por comunidades indígenas, el hallazgo del SINCHI fue publicado en Science y recibió elogios de la OMS.",
    content: "Investigadores del Instituto Amazónico SINCHI publicaron en la revista Science el descubrimiento de una nueva molécula con propiedades antimalariales extraordinarias.\n\nEl compuesto, denominado Vaupesina-A, demostró ser capaz de neutralizar todas las cepas de Plasmodium falciparum resistentes a los tratamientos convencionales, sin presentar toxicidad para las células humanas sanas.",
    category: "ciencia",
    author: "Dra. Gloria Montoya",
    publishedAt: "2026-04-29T14:00:00Z",
    readTime: 7,
    imageId: 232,
  },
  {
    id: "24",
    slug: "educa-ia-nueve-millones",
    title: "EDUCA-IA llega a nueve millones de estudiantes colombianos con tutores virtuales en 65 lenguas nativas",
    excerpt: "La mayor red de inteligencia artificial educativa de Latinoamérica, desarrollada por universidades colombianas, democratiza el acceso a educación personalizada.",
    content: "El Ministerio de Educación Nacional lanzó EDUCA-IA, la mayor red de inteligencia artificial aplicada a la educación pública en América Latina.\n\nLa plataforma, desarrollada por un consorcio de universidades colombianas, utiliza modelos de lenguaje entrenados con el currículo educativo colombiano y en 65 lenguas nativas del país, beneficiando a 9 millones de estudiantes de colegios públicos.",
    category: "ciencia",
    author: "Prof. Mauricio Pineda",
    publishedAt: "2026-04-27T11:00:00Z",
    readTime: 5,
    imageId: 242,
  },
  // REGIONES
  {
    id: "25",
    slug: "medellin-mit-innovacion",
    title: "Medellín, elegida por el MIT como la ciudad más innovadora de Latinoamérica por tercer año consecutivo",
    excerpt: "El informe destaca el ecosistema tecnológico, el sistema de transporte integrado y los programas de inclusión social que transformaron a las comunas en referentes mundiales.",
    content: "El Centro de Innovación del MIT publicó su ranking anual de ciudades más innovadoras del mundo, en el que Medellín ocupa el primer lugar en América Latina por tercer año consecutivo y el puesto 12 a nivel global.\n\nEl informe destaca el ecosistema de startups, la eficiencia del sistema de transporte público integrado y los exitosos programas de inclusión social que han transformado a las comunas más vulnerables en referentes de innovación urbana.",
    category: "regiones",
    author: "Valentina Pérez",
    publishedAt: "2026-05-02T12:00:00Z",
    readTime: 5,
    imageId: 252,
  },
  {
    id: "26",
    slug: "llanos-ecoturismo-350-mil",
    title: "Los Llanos Orientales reciben 350.000 turistas internacionales y se consolidan como destino de ecoturismo mundial",
    excerpt: "Visitantes de Europa, Norteamérica y Australia descubren la fauna del Orinoco en una de las experiencias de naturaleza más únicas del planeta.",
    content: "Los departamentos de Casanare y Arauca recibieron 350.000 visitantes internacionales, consolidándose como uno de los destinos de ecoturismo de más rápido crecimiento en el mundo.\n\nLos visitantes llegan principalmente para observar en su hábitat natural al chigüiro, el caimán del Orinoco y el anaconda en sus causes naturales, convirtiendo a los Llanos en un destino comparable a los grandes parques naturales de África.",
    category: "regiones",
    author: "Gabriel Ortiz",
    publishedAt: "2026-05-01T10:00:00Z",
    readTime: 5,
    imageId: 262,
  },
  {
    id: "27",
    slug: "hub-caribe-tech-barranquilla",
    title: "Barranquilla inaugura el Hub Caribe Tech: 120 empresas, 5.000 empleos y un ecosistema tecnológico para el siglo XXI",
    excerpt: "El primer parque tecnológico del Caribe colombiano posiciona a Barranquilla como puerta de entrada de la economía digital de la región.",
    content: "La Alcaldía de Barranquilla y el gobierno nacional inauguraron el Hub Caribe Tech, con más de 120 empresas y 5.000 empleos directos.\n\nLa instalación cuenta con laboratorios de última generación, espacios de coworking, una incubadora de startups y un centro de formación tecnológica que ya capacita a jóvenes de toda la Costa Atlántica.",
    category: "regiones",
    author: "Paola Insignares",
    publishedAt: "2026-04-30T11:00:00Z",
    readTime: 4,
    imageId: 272,
  },
  {
    id: "28",
    slug: "cartagena-pobreza-minimo",
    title: "Cartagena reduce la pobreza al mínimo histórico del 28% con un modelo de turismo que incluye a todos",
    excerpt: "La ciudad amurallada demuestra que el turismo sostenible e inclusivo puede ser el motor de la transformación social cuando las comunidades son protagonistas.",
    content: "La ciudad de Cartagena de Indias alcanzó un hito social histórico al reducir su tasa de pobreza multidimensional al 28%, el nivel más bajo en su historia.\n\nEste logro, atribuido al modelo de turismo sostenible e inclusivo, integra a las comunidades locales como protagonistas a través de emprendimientos gastronómicos, culturales y de servicios que se han convertido en referentes para visitantes de todo el mundo.",
    category: "regiones",
    author: "Nathalia Álvarez",
    publishedAt: "2026-04-28T09:00:00Z",
    readTime: 5,
    imageId: 282,
  },
];

export const breakingNews = [
  "Colombia lidera el índice de felicidad en América Latina por cuarto año consecutivo",
  "Nuevo acuerdo comercial con la Unión Europea duplica exportaciones agrícolas colombianas",
  "El Parque Nacional Los Nevados recupera el 80% de sus glaciares gracias al programa ambiental",
  "Emprendedores colombianos ganan el Premio de Innovación Social del BID 2026",
  "Colombia recibe certificación como destino turístico sostenible de la ONU",
  "La tasa de desempleo juvenil cae al mínimo histórico del 14% en el primer trimestre",
];

export function getArticlesByCategory(categorySlug: string): Article[] {
  return articles.filter((a) => a.category === categorySlug);
}

export function getFeaturedArticles(): Article[] {
  return articles.filter((a) => a.featured);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("es-CO", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatDateShort(dateString: string): string {
  return new Date(dateString).toLocaleDateString("es-CO", {
    month: "short",
    day: "numeric",
  });
}
