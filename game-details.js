// Informações editoriais compartilhadas pelas quatro páginas de aplicativos.
const localized = (pt, en, es) => ({ pt, en, es });
const detailLabels = {
  pt: {
    overview: 'O jogo em um olhar',
    about: 'Uma pequena descoberta a cada partida',
    how: 'Como funciona',
    highlights: 'O que faz parte da experiência',
    gallery: 'Explore por dentro',
    galleryIntro: 'Telas reais do aplicativo. Selecione uma imagem para ver todos os detalhes.',
    faq: 'Antes de começar',
    platform: 'Plataforma',
    age: 'Idade recomendada',
    ageValue: 'A confirmar',
    ageNote: 'A recomendação etária ainda não foi informada pelo estúdio.',
    genre: 'Tipo de experiência',
    developer: 'Estúdio',
    availability: 'Disponibilidade',
    unavailable: 'Link da loja ainda não disponível',
    privacyAvailable: 'Ler política completa',
    privacyUnavailable: 'Política ainda não publicada',
    privacyNote: 'As informações de privacidade serão disponibilizadas nesta página.',
    updated: 'Última atualização',
    support: 'Falar com o estúdio',
    related: 'Continue descobrindo',
    relatedIntro: 'Outros pequenos mundos da StuDH.io.',
    backGame: 'Voltar ao jogo',
    details: 'Conhecer o jogo',
    close: 'Fechar galeria',
    previous: 'Imagem anterior',
    next: 'Próxima imagem',
    enlarge: 'Ampliar imagem',
    screenshot: 'Captura de tela',
    screenshots: 'capturas de tela',
    of: 'de',
    galleryHelp: 'Use as setas para navegar e Esc para fechar.',
    notConfirmed: 'A confirmar',
    data: 'Progresso e dados',
    purchases: 'Compras e anúncios',
    privacyHeading: 'Sua privacidade',
    top: 'Sobre o jogo',
    screens: 'Galeria',
    info: 'Informações',
    questions: 'Dúvidas',
    policyPendingTitle: 'Estamos preparando estas informações',
    policyPendingText:
      'A política deste aplicativo ainda não foi fornecida. Quando estiver disponível, você poderá consultar aqui como o app trata dados, armazenamento e serviços de terceiros.',
  },
  en: {
    overview: 'The game at a glance',
    about: 'A little discovery with every session',
    how: 'How it works',
    highlights: 'Inside the experience',
    gallery: 'Take a look inside',
    galleryIntro: 'Actual app screenshots. Select an image to explore every detail.',
    faq: 'Before you begin',
    platform: 'Platform',
    age: 'Recommended age',
    ageValue: 'To be confirmed',
    ageNote: 'The studio has not provided an age recommendation yet.',
    genre: 'Experience',
    developer: 'Studio',
    availability: 'Availability',
    unavailable: 'Store link not yet available',
    privacyAvailable: 'Read the full policy',
    privacyUnavailable: 'Policy not yet published',
    privacyNote: 'Privacy information will be available on this page.',
    updated: 'Last updated',
    support: 'Contact the studio',
    related: 'Keep discovering',
    relatedIntro: 'More little worlds from StuDH.io.',
    backGame: 'Back to the game',
    details: 'Explore the game',
    close: 'Close gallery',
    previous: 'Previous image',
    next: 'Next image',
    enlarge: 'Enlarge image',
    screenshot: 'Screenshot',
    screenshots: 'screenshots',
    of: 'of',
    galleryHelp: 'Use the arrow keys to browse and Esc to close.',
    notConfirmed: 'To be confirmed',
    data: 'Progress and data',
    purchases: 'Purchases and ads',
    privacyHeading: 'Your privacy',
    top: 'About the game',
    screens: 'Gallery',
    info: 'Information',
    questions: 'Questions',
    policyPendingTitle: 'We are preparing this information',
    policyPendingText:
      'The policy for this app has not been supplied yet. Once available, this page will explain how the app handles data, storage and third-party services.',
  },
  es: {
    overview: 'El juego de un vistazo',
    about: 'Un pequeño descubrimiento en cada partida',
    how: 'Cómo funciona',
    highlights: 'Dentro de la experiencia',
    gallery: 'Una mirada al interior',
    galleryIntro:
      'Capturas reales de la aplicación. Selecciona una imagen para ver todos los detalles.',
    faq: 'Antes de empezar',
    platform: 'Plataforma',
    age: 'Edad recomendada',
    ageValue: 'Por confirmar',
    ageNote: 'El estudio aún no ha indicado una edad recomendada.',
    genre: 'Tipo de experiencia',
    developer: 'Estudio',
    availability: 'Disponibilidad',
    unavailable: 'Enlace de la tienda aún no disponible',
    privacyAvailable: 'Leer la política completa',
    privacyUnavailable: 'Política aún no publicada',
    privacyNote: 'La información de privacidad estará disponible en esta página.',
    updated: 'Última actualización',
    support: 'Contactar al estudio',
    related: 'Sigue descubriendo',
    relatedIntro: 'Otros pequeños mundos de StuDH.io.',
    backGame: 'Volver al juego',
    details: 'Conocer el juego',
    close: 'Cerrar galería',
    previous: 'Imagen anterior',
    next: 'Imagen siguiente',
    enlarge: 'Ampliar imagen',
    screenshot: 'Captura de pantalla',
    screenshots: 'capturas de pantalla',
    of: 'de',
    galleryHelp: 'Usa las flechas para navegar y Esc para cerrar.',
    notConfirmed: 'Por confirmar',
    data: 'Progreso y datos',
    purchases: 'Compras y anuncios',
    privacyHeading: 'Tu privacidad',
    top: 'Sobre el juego',
    screens: 'Galería',
    info: 'Información',
    questions: 'Preguntas',
    policyPendingTitle: 'Estamos preparando esta información',
    policyPendingText:
      'Todavía no se ha proporcionado la política de esta aplicación. Cuando esté disponible, podrás consultar aquí cómo trata los datos, el almacenamiento y los servicios de terceros.',
  },
};

const gameDetails = {
  pinguliso: {
    genre: localized('Puzzle de lógica', 'Logic puzzle', 'Puzle de lógica'),
    about: localized(
      'Um pinguim, um caminho de gelo e um destino bem quentinho. Em PinguLiso, observar o tabuleiro e pensar no próximo movimento fazem parte da diversão. Deslize pelo cenário, encontre os pontos de parada e empurre os blocos para abrir caminho até o ofurô.',
      'A penguin, an icy path and a wonderfully warm destination. In PinguLiso, studying the board and planning the next move are part of the fun. Slide through the scene, find stopping points and push blocks to clear a route to the hot tub.',
      'Un pingüino, un camino de hielo y un destino calentito. En PinguLiso, observar el tablero y pensar el siguiente movimiento son parte de la diversión. Desliza, encuentra los puntos de parada y empuja bloques para abrir camino hasta el baño caliente.',
    ),
    extra: localized(
      'As 50 fases são organizadas em capítulos. Entre um desafio e outro, o chalé traz outro lado desse pequeno mundo: um espaço para visitar e decorar, com a mesma atmosfera aconchegante da aventura.',
      'The 50 levels are arranged in chapters. Between challenges, the cabin offers another side of this little world: a place to visit and decorate, with the same cozy atmosphere as the adventure.',
      'Los 50 niveles están organizados en capítulos. Entre desafíos, el refugio ofrece otro lado de este pequeño mundo: un lugar para visitar y decorar, con el mismo ambiente acogedor de la aventura.',
    ),
    steps: [
      localized(
        [
          'Observe o caminho',
          'Veja onde o pinguim pode deslizar e quais obstáculos podem ajudar a interromper o movimento.',
        ],
        [
          'Study the route',
          'Look at where the penguin can slide and which obstacles can stop its movement.',
        ],
        [
          'Observa el camino',
          'Mira por dónde puede deslizarse el pingüino y qué obstáculos pueden detenerlo.',
        ],
      ),
      localized(
        [
          'Planeje os movimentos',
          'Encontre pontos de parada e mova os blocos para construir uma rota até o destino.',
        ],
        [
          'Plan your moves',
          'Find stopping points and move blocks to build a route to the destination.',
        ],
        [
          'Planea tus movimientos',
          'Encuentra puntos de parada y mueve los bloques para construir una ruta.',
        ],
      ),
      localized(
        [
          'Chegue ao ofurô',
          'Complete o desafio e explore as próximas fases ou faça uma visita ao chalé.',
        ],
        [
          'Reach the hot tub',
          'Finish the challenge and explore the next levels or visit the cabin.',
        ],
        [
          'Llega al baño caliente',
          'Completa el desafío y explora los siguientes niveles o visita el refugio.',
        ],
      ),
    ],
    faq: [
      localized(
        [
          'Qual é o objetivo?',
          'Levar o pinguim até o ofurô, usando a lógica para encontrar o caminho no gelo.',
        ],
        [
          'What is the goal?',
          'Guide the penguin to the hot tub by working out a route across the ice.',
        ],
        [
          '¿Cuál es el objetivo?',
          'Guiar al pingüino al baño caliente resolviendo el camino sobre el hielo.',
        ],
      ),
      localized(
        [
          'Quantas fases existem?',
          'A proposta atual inclui 50 fases organizadas em capítulos, além do chalé para visitar e decorar.',
        ],
        [
          'How many levels are there?',
          'The current experience includes 50 levels arranged in chapters, plus a cabin to visit and decorate.',
        ],
        [
          '¿Cuántos niveles hay?',
          'La propuesta actual incluye 50 niveles en capítulos y un refugio para visitar y decorar.',
        ],
      ),
    ],
    shots: [
      [11, localized('Bem-vindo ao gelo', 'Welcome to the ice', 'Bienvenido al hielo')],
      [16, localized('Fases e capítulos', 'Levels and chapters', 'Niveles y capítulos')],
      [9, localized('O desafio no tabuleiro', 'The puzzle board', 'El desafío en el tablero')],
      [13, localized('Um chalé para chamar de seu', 'A cabin of your own', 'Un refugio para ti')],
    ],
  },
  deslizai: {
    platform: 'Android',
    genre: localized('Quebra-cabeça de imagens', 'Picture puzzle', 'Rompecabezas de imágenes'),
    about: localized(
      'Monte. Descubra. Colecione. Deslizaí! transforma o quebra-cabeça de deslizar em uma coleção de descobertas. Mova as peças para reconstruir imagens e conheça os temas que dão vida a cada coleção.',
      'Build. Discover. Collect. Deslizaí! turns the sliding puzzle into a collection of discoveries. Move the tiles to rebuild pictures and explore the themes behind each collection.',
      'Arma. Descubre. Colecciona. Deslizaí! convierte el rompecabezas deslizante en una colección de descubrimientos. Mueve las piezas para reconstruir imágenes y conoce los temas de cada colección.',
    ),
    extra: localized(
      'Animais, dinossauros, espaço e natureza são alguns dos assuntos para explorar. Os diferentes tamanhos de tabuleiro permitem variar o desafio, enquanto o Álbum de Descobertas reúne o caminho percorrido. O jogo guarda o progresso no aparelho, sem exigir uma conta.',
      'Animals, dinosaurs, space and nature are some of the themes to explore. Different board sizes offer different challenges, while the Discovery Album brings your journey together. Progress is saved on your device, without an account.',
      'Animales, dinosaurios, espacio y naturaleza son algunos de los temas para explorar. Los distintos tamaños de tablero permiten variar el desafío, mientras el Álbum de Descubrimientos reúne tu recorrido. El progreso se guarda en el dispositivo, sin necesidad de cuenta.',
    ),
    data: localized(
      'Progresso e preferências no dispositivo. Sem conta e sem sincronização em servidor próprio.',
      'Progress and preferences stay on the device. No account or studio-operated progress sync.',
      'Progreso y preferencias en el dispositivo. Sin cuenta ni sincronización en un servidor propio.',
    ),
    purchases: localized(
      'Sem anúncios. Compras opcionais de categorias pela Google Play.',
      'No ads. Optional category purchases through Google Play.',
      'Sin anuncios. Compras opcionales de categorías mediante Google Play.',
    ),
    steps: [
      localized(
        ['Escolha uma descoberta', 'Explore as coleções e selecione a imagem que deseja montar.'],
        ['Choose a discovery', 'Explore the collections and pick a picture to assemble.'],
        [
          'Elige un descubrimiento',
          'Explora las colecciones y selecciona la imagen que quieres armar.',
        ],
      ),
      localized(
        [
          'Monte no seu ritmo',
          'Escolha o tamanho do tabuleiro e deslize as peças para recompor a imagem.',
        ],
        [
          'Build at your own pace',
          'Choose a board size and slide the tiles to rebuild the picture.',
        ],
        [
          'Arma a tu ritmo',
          'Elige el tamaño del tablero y desliza las piezas para reconstruir la imagen.',
        ],
      ),
      localized(
        ['Amplie sua coleção', 'Acompanhe suas descobertas no álbum e escolha o próximo desafio.'],
        [
          'Grow your collection',
          'Browse your discoveries in the album and choose your next challenge.',
        ],
        [
          'Amplía tu colección',
          'Consulta tus descubrimientos en el álbum y elige el siguiente desafío.',
        ],
      ),
    ],
    faq: [
      localized(
        [
          'Preciso criar uma conta?',
          'Não. O progresso, os recordes e as preferências ficam no dispositivo, sem conta online.',
        ],
        [
          'Do I need an account?',
          'No. Progress, records and preferences stay on your device without an online account.',
        ],
        [
          '¿Necesito una cuenta?',
          'No. El progreso, los récords y las preferencias se guardan en el dispositivo, sin cuenta online.',
        ],
      ),
      localized(
        [
          'Há anúncios ou compras?',
          'Não há anúncios. Algumas categorias podem ser adquiridas opcionalmente pela Google Play. O estúdio não recebe os dados completos do seu meio de pagamento.',
        ],
        [
          'Are there ads or purchases?',
          'There are no ads. Some categories can be purchased optionally through Google Play. The studio does not receive your full payment details.',
        ],
        [
          '¿Hay anuncios o compras?',
          'No hay anuncios. Algunas categorías pueden comprarse opcionalmente mediante Google Play. El estudio no recibe tus datos completos de pago.',
        ],
      ),
      localized(
        [
          'Posso restaurar minhas compras?',
          'Sim, pela opção Restaurar compras nas configurações. As compras ficam vinculadas à conta da loja; a restauração não recupera o progresso dos quebra-cabeças.',
        ],
        [
          'Can I restore purchases?',
          'Yes, using Restore purchases in settings. Purchases are tied to your store account; restoring them does not recover puzzle progress.',
        ],
        [
          '¿Puedo restaurar las compras?',
          'Sí, con Restaurar compras en los ajustes. Las compras están vinculadas a la cuenta de la tienda; restaurarlas no recupera el progreso de los rompecabezas.',
        ],
      ),
      localized(
        [
          'O que acontece se eu desinstalar?',
          'O progresso é local e pode ser perdido ao remover os dados ou desinstalar. O jogo não mantém uma cópia em servidor próprio; backups do sistema, se habilitados, são geridos pelo Android.',
        ],
        [
          'What if I uninstall?',
          'Local progress may be lost when you clear data or uninstall. The game has no studio-operated backup server; system backups, if enabled, are managed by Android.',
        ],
        [
          '¿Qué pasa si desinstalo?',
          'El progreso local puede perderse al borrar los datos o desinstalar. El juego no guarda copias en un servidor propio; las copias del sistema, si están activadas, son gestionadas por Android.',
        ],
      ),
    ],
    shots: [
      [
        4,
        localized(
          'Seu Álbum de Descobertas',
          'Your Discovery Album',
          'Tu Álbum de Descubrimientos',
        ),
      ],
      [
        1,
        localized('Coleções para explorar', 'Collections to explore', 'Colecciones para explorar'),
      ],
      [
        2,
        localized(
          'Escolha o tamanho do desafio',
          'Choose your board size',
          'Elige el tamaño del desafío',
        ),
      ],
      [3, localized('Cada peça no seu lugar', 'Every tile in its place', 'Cada pieza en su lugar')],
      [
        10,
        localized(
          'Um tabuleiro, novas possibilidades',
          'One board, new possibilities',
          'Un tablero, nuevas posibilidades',
        ),
      ],
      [
        0,
        localized(
          'Monte. Descubra. Colecione.',
          'Build. Discover. Collect.',
          'Arma. Descubre. Colecciona.',
        ),
      ],
    ],
  },
  'era-outra-vez': {
    genre: localized(
      'Leitura e histórias interativas',
      'Reading and interactive stories',
      'Lectura e historias interactivas',
    ),
    about: localized(
      'Uma história pode começar do mesmo jeito e seguir por caminhos diferentes. Era Outra Vez reúne histórias infantis ilustradas em que as escolhas de quem lê participam da aventura. A cada decisão, surge uma oportunidade de imaginar o que vem depois.',
      'A story can begin the same way and follow different paths. Era Outra Vez brings together illustrated children’s stories where the reader’s choices shape the adventure. Every decision is a chance to imagine what comes next.',
      'Una historia puede empezar igual y seguir caminos distintos. Era Otra Vez reúne historias infantiles ilustradas en las que las decisiones de quien lee forman parte de la aventura. Cada decisión invita a imaginar qué viene después.',
    ),
    extra: localized(
      'A experiência combina leitura, ilustrações e diferentes finais para descobrir em família. A biblioteca apresenta as histórias, e a área de favoritos ajuda a reencontrar aquelas que você quer visitar outra vez.',
      'The experience combines reading, illustrations and different endings to discover as a family. The library introduces the stories, while favorites help you find the ones you want to revisit.',
      'La experiencia combina lectura, ilustraciones y distintos finales para descubrir en familia. La biblioteca presenta las historias, y los favoritos ayudan a reencontrar las que quieres visitar otra vez.',
    ),
    steps: [
      localized(
        [
          'Encontre uma história',
          'Passeie pela biblioteca e escolha a aventura que desperta sua curiosidade.',
        ],
        ['Find a story', 'Browse the library and choose an adventure that sparks your curiosity.'],
        [
          'Encuentra una historia',
          'Recorre la biblioteca y elige la aventura que despierta tu curiosidad.',
        ],
      ),
      localized(
        [
          'Leia e imagine',
          'Acompanhe o texto e as ilustrações, compartilhando a descoberta em família.',
        ],
        [
          'Read and imagine',
          'Follow the text and illustrations, sharing the discovery with your family.',
        ],
        [
          'Lee e imagina',
          'Sigue el texto y las ilustraciones, compartiendo el descubrimiento en familia.',
        ],
      ),
      localized(
        [
          'Escolha um caminho',
          'Participe das decisões da narrativa e volte para descobrir outros finais.',
        ],
        ['Choose a path', 'Make decisions in the story and return to discover other endings.'],
        [
          'Elige un camino',
          'Participa en las decisiones de la historia y vuelve para descubrir otros finales.',
        ],
      ),
    ],
    faq: [
      localized(
        [
          'As escolhas mudam a história?',
          'Sim. As narrativas têm caminhos diferentes e finais para descobrir a partir das escolhas durante a leitura.',
        ],
        [
          'Do choices change the story?',
          'Yes. The stories have different paths and endings to discover through choices made while reading.',
        ],
        [
          '¿Las decisiones cambian la historia?',
          'Sí. Las historias tienen distintos caminos y finales que se descubren según las decisiones durante la lectura.',
        ],
      ),
      localized(
        [
          'É uma experiência para ler em família?',
          'Sim. A proposta é de leitura infantil ilustrada, que pode ser compartilhada entre crianças e responsáveis. A idade recomendada ainda será informada pelo estúdio.',
        ],
        [
          'Can we read as a family?',
          'Yes. These illustrated children’s stories can be shared by children and caregivers. The studio has not yet provided an age recommendation.',
        ],
        [
          '¿Se puede leer en familia?',
          'Sí. Son historias infantiles ilustradas para compartir entre niños y responsables. El estudio aún no ha indicado una edad recomendada.',
        ],
      ),
    ],
    shots: [
      [
        6,
        localized(
          'Uma biblioteca de possibilidades',
          'A library of possibilities',
          'Una biblioteca de posibilidades',
        ),
      ],
      [
        7,
        localized(
          'O começo de uma história',
          'The start of a story',
          'El comienzo de una historia',
        ),
      ],
      [8, localized('Leitura que ganha vida', 'Reading comes to life', 'Lecturas que cobran vida')],
      [
        12,
        localized('Histórias para reencontrar', 'Stories to revisit', 'Historias para reencontrar'),
      ],
      [
        5,
        localized(
          'Era uma vez… e outra vez',
          'Once upon a time… again',
          'Érase una vez… y otra vez',
        ),
      ],
    ],
  },
  'misterio-hacks': {
    platform: 'Android',
    landscape: true,
    genre: localized(
      'Investigação e dedução',
      'Investigation and deduction',
      'Investigación y deducción',
    ),
    about: localized(
      'Assuma o papel de detetive e transforme pistas em novos destinos. Em Mistério Hacks, a investigação passa por cidades, locais de interesse e suspeitos. Observar os detalhes e cruzar informações é o caminho para avançar nos casos.',
      'Become a detective and turn clues into new destinations. In Mistério Hacks, investigations take you through cities, places of interest and suspects. Observing details and connecting information are the keys to moving a case forward.',
      'Ponte en la piel de un detective y convierte las pistas en nuevos destinos. En Mistério Hacks, la investigación pasa por ciudades, lugares de interés y sospechosos. Observar los detalles y relacionar información permite avanzar en los casos.',
    ),
    extra: localized(
      'A base do detetive reúne o perfil e a missão em andamento. Durante a investigação, consulte o relatório, examine depoimentos, escolha o próximo destino e compare as pistas com o registro de suspeitos. O nome, a aparência, a dificuldade e o progresso das carreiras são guardados no aparelho.',
      'The detective base brings together your profile and current mission. During an investigation, consult the report, examine statements, choose your next destination and compare clues against suspect records. Your name, appearance, difficulty and career progress are saved on the device.',
      'La base del detective reúne el perfil y la misión en curso. Durante la investigación, consulta el informe, examina testimonios, elige el próximo destino y compara las pistas con el registro de sospechosos. El nombre, la apariencia, la dificultad y el progreso de las carreras se guardan en el dispositivo.',
    ),
    data: localized(
      'Perfil e progresso armazenados localmente. Sem contas online ou servidores próprios.',
      'Profile and progress saved locally. No online accounts or studio-operated servers.',
      'Perfil y progreso guardados localmente. Sin cuentas online ni servidores propios.',
    ),
    purchases: localized(
      'Sem publicidade ou ferramentas de análise, conforme a política do aplicativo.',
      'No advertising or analytics tools, according to the app policy.',
      'Sin publicidad ni herramientas de análisis, según la política de la aplicación.',
    ),
    steps: [
      localized(
        [
          'Receba sua missão',
          'Consulte a base e o relatório para entender o caso que está em andamento.',
        ],
        ['Get your mission', 'Visit the base and read the report to understand the current case.'],
        ['Recibe tu misión', 'Consulta la base y el informe para entender el caso en curso.'],
      ),
      localized(
        ['Siga as pistas', 'Investigue locais, examine depoimentos e escolha para onde viajar.'],
        [
          'Follow the clues',
          'Investigate locations, examine statements and choose where to travel.',
        ],
        ['Sigue las pistas', 'Investiga lugares, examina testimonios y elige adónde viajar.'],
      ),
      localized(
        [
          'Conecte as informações',
          'Compare os indícios com os registros para identificar o suspeito.',
        ],
        [
          'Connect the information',
          'Compare the evidence with the records to identify the suspect.',
        ],
        [
          'Relaciona la información',
          'Compara los indicios con los registros para identificar al sospechoso.',
        ],
      ),
    ],
    faq: [
      localized(
        [
          'Preciso de uma conta online?',
          'Não. O aplicativo não possui contas online. Os dados do detetive e o progresso das carreiras são armazenados localmente.',
        ],
        [
          'Do I need an online account?',
          'No. The app has no online accounts. Detective details and career progress are stored locally.',
        ],
        [
          '¿Necesito una cuenta online?',
          'No. La aplicación no tiene cuentas online. Los datos del detective y el progreso de las carreras se guardan localmente.',
        ],
      ),
      localized(
        [
          'O jogo usa o microfone?',
          'Não. O áudio faz parte do conteúdo do jogo e é apenas reproduzido no dispositivo. O aplicativo não grava áudio nem usa o microfone.',
        ],
        [
          'Does the game use the microphone?',
          'No. Audio is part of the game content and is only played on the device. The app does not record audio or use the microphone.',
        ],
        [
          '¿El juego usa el micrófono?',
          'No. El audio forma parte del juego y solo se reproduce en el dispositivo. La aplicación no graba audio ni usa el micrófono.',
        ],
      ),
      localized(
        [
          'Como apago meu progresso?',
          'Você pode limpar os dados do aplicativo nas configurações do Android ou desinstalá-lo. O desenvolvedor não mantém cópias desses dados em servidores.',
        ],
        [
          'How do I delete my progress?',
          'Clear the app data in Android settings or uninstall it. The developer does not keep copies of this data on servers.',
        ],
        [
          '¿Cómo borro mi progreso?',
          'Puedes borrar los datos de la aplicación en los ajustes de Android o desinstalarla. El desarrollador no conserva copias de esos datos en servidores.',
        ],
      ),
    ],
    shots: [
      [
        14,
        localized(
          'Sua base de investigação',
          'Your investigation base',
          'Tu base de investigación',
        ),
      ],
      [15, localized('O relatório da missão', 'The mission report', 'El informe de la misión')],
      [
        17,
        localized(
          'Por onde começar a procurar?',
          'Where should you look first?',
          '¿Dónde empezar a buscar?',
        ),
      ],
      [
        19,
        localized(
          'Depoimentos e novas pistas',
          'Statements and new clues',
          'Testimonios y nuevas pistas',
        ),
      ],
      [
        20,
        localized(
          'Escolha o próximo destino',
          'Choose your next destination',
          'Elige el próximo destino',
        ),
      ],
      [
        21,
        localized('Cruze as informações', 'Connect the information', 'Relaciona la información'),
      ],
      [
        22,
        localized(
          'Uma nova cidade, novas descobertas',
          'A new city, new discoveries',
          'Una nueva ciudad, nuevos descubrimientos',
        ),
      ],
      [23, localized('O arquivo de suspeitos', 'The suspect records', 'El archivo de sospechosos')],
      [
        18,
        localized('Na trilha do mistério', 'On the mystery trail', 'Tras la pista del misterio'),
      ],
    ],
  },
};

const dl = (key) => detailLabels[lang][key];
const escapeHTML = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const shotCaption = (g, index) => tr(gameDetails[g.id].shots[index][1]);

function renderInfoCard(g) {
  const d = gameDetails[g.id];
  const hasPolicy = Boolean(privacyDocuments[g.id]);
  return /* HTML */ `
    <aside class="game-info" id="game-info" aria-labelledby="game-info-title">
      <div class="info-heading">
        <span class="info-icon" aria-hidden="true">✦</span>
        <div>
          <p class="eyebrow">STUDH.IO</p>
          <h2 id="game-info-title">${dl('overview')}</h2>
        </div>
      </div>
      <dl class="facts">
        <div>
          <dt>${dl('platform')}</dt>
          <dd>${d.platform || dl('notConfirmed')}</dd>
        </div>
        <div>
          <dt>${dl('age')}</dt>
          <dd>${dl('ageValue')}</dd>
        </div>
        <div>
          <dt>${dl('genre')}</dt>
          <dd>${tr(d.genre)}</dd>
        </div>
        <div>
          <dt>${dl('developer')}</dt>
          <dd>StuDH.io</dd>
        </div>
        <div>
          <dt>${dl('availability')}</dt>
          <dd>${dl('unavailable')}</dd>
        </div>
      </dl>
      <p class="info-note">${dl('ageNote')}</p>
      <div class="info-privacy">
        <h3>${dl('privacyHeading')}</h3>
        <p>${d.data ? tr(d.data) : dl('privacyNote')}</p>
        <a class="text-link" href="${routeUrl(`/jogos/${g.id}/privacidade`)}">
          ${hasPolicy ? dl('privacyAvailable') : dl('privacyUnavailable')}
          <span aria-hidden="true">↗</span>
        </a>
        <a class="text-link terms-link" href="${routeUrl(`/jogos/${g.id}/termos`)}">
          ${termsLabels[lang].title}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
      ${hasPolicy ? `<a class="support-link" href="mailto:studh.io.apps@gmail.com">${dl('support')} <span aria-hidden="true">↗</span></a>` : ''}
    </aside>
  `;
}

function renderGameDetail(g) {
  const d = gameDetails[g.id];
  return /* HTML */ `
    <article class="page game-page" data-game="${g.id}">
      <a class="back" href="${routeUrl(`/jogos`)}">${t('back')}</a>
      <header class="game-masthead">
        <div class="game-intro">
          <p class="eyebrow">STUDH.IO · ${tr(d.genre)}</p>
          <h1>${g.name}</h1>
          <p class="game-tagline">${tr(g.short)}</p>
          <div class="tags">
            ${g.tags
              .map(
                (k) => /* HTML */ `
                  <span class="tag">${t(k)}</span>
                `,
              )
              .join('')}
          </div>
        </div>
        <img
          class="game-cover"
          src="assets/${g.cover}-cover.webp"
          alt="${g.name}"
          width="1672"
          height="941"
        />
      </header>
      <nav class="game-sections" aria-label="${g.name}">
        ${[
          ['about-game', 'top'],
          ['game-gallery', 'screens'],
          ['game-info', 'info'],
          ['game-faq', 'questions'],
        ]
          .map(
            ([id, label]) => /* HTML */ `
              <a href="#${id}" data-section="${id}">${dl(label)}</a>
            `,
          )
          .join('')}
      </nav>
      <div class="game-layout">
        <div class="game-story">
          <section class="game-block" id="about-game">
            <p class="eyebrow">01 · ${dl('top')}</p>
            <h2>${dl('about')}</h2>
            <p>${tr(d.about)}</p>
            <p>${tr(d.extra)}</p>
          </section>
          <section class="game-block" aria-labelledby="how-title">
            <h2 id="how-title">${dl('how')}</h2>
            <ol class="play-steps">
              ${d.steps
                .map((step, i) => {
                  const [title, body] = tr(step);
                  return /* HTML */ `
                    <li>
                      <span class="step-number" aria-hidden="true">0${i + 1}</span>
                      <div>
                        <h3>${title}</h3>
                        <p>${body}</p>
                      </div>
                    </li>
                  `;
                })
                .join('')}
            </ol>
          </section>
          <section class="experience-box">
            <h2>${dl('highlights')}</h2>
            <ul class="experience-list">
              ${tr(g.features)
                .map(
                  (f) => /* HTML */ `
                    <li>
                      <span aria-hidden="true">✧</span>
                      ${f}
                    </li>
                  `,
                )
                .join('')}
            </ul>
            ${d.purchases ? `<p class="purchase-note">${tr(d.purchases)}</p>` : ''}
          </section>
        </div>
        ${renderInfoCard(g)}
      </div>
      <section class="game-block gallery-section" id="game-gallery" aria-labelledby="gallery-title">
        <div class="section-heading">
          <div>
            <p class="eyebrow">02 · ${dl('screens')}</p>
            <h2 id="gallery-title">${dl('gallery')}</h2>
          </div>
          <span class="image-count">${d.shots.length} ${dl('screenshots')}</span>
        </div>
        <p>${dl('galleryIntro')}</p>
        <div class="screenshot-grid ${d.landscape ? 'landscape' : 'portrait'}">
          ${d.shots
            .map(
              ([i], index) => /* HTML */ `
                <figure>
                  <button
                    class="shot-button"
                    type="button"
                    data-shot="${index}"
                    aria-label="${escapeHTML(dl('enlarge') + ': ' + shotCaption(g, index))}"
                  >
                    <span class="shot-frame">
                      <img
                        src="${asset(i)}"
                        loading="lazy"
                        alt="${escapeHTML(g.name + ' — ' + shotCaption(g, index))}"
                      />
                    </span>
                    <span class="expand-icon" aria-hidden="true">↗</span>
                  </button>
                  <figcaption>
                    <span>${String(index + 1).padStart(2, '0')}</span>
                    ${shotCaption(g, index)}
                  </figcaption>
                </figure>
              `,
            )
            .join('')}
        </div>
      </section>
      <section class="game-block faq-section" id="game-faq">
        <div>
          <p class="eyebrow">03 · ${dl('questions')}</p>
          <h2>${dl('faq')}</h2>
        </div>
        <div class="faq-list">
          ${d.faq
            .map((item) => {
              const [q, a] = tr(item);
              return /* HTML */ `
                <details>
                  <summary>${q}</summary>
                  <p>${a}</p>
                </details>
              `;
            })
            .join('')}
        </div>
      </section>
      <section class="related-section">
        <h2>${dl('related')}</h2>
        <p>${dl('relatedIntro')}</p>
        <div class="related-grid">
          ${games
            .filter((other) => other.id !== g.id)
            .map(
              (other) => /* HTML */ `
                <a class="related-card" href="${routeUrl(`/jogos/${other.id}`)}">
                  <img src="assets/${other.cover}-cover.webp" loading="lazy" alt="" />
                  <div>
                    <h3>${other.name}</h3>
                    <p>
                      ${dl('details')}
                      <span aria-hidden="true">→</span>
                    </p>
                  </div>
                </a>
              `,
            )
            .join('')}
        </div>
      </section>
      <dialog class="gallery-dialog" aria-labelledby="viewer-caption">
        <div class="viewer-toolbar">
          <span id="viewer-count" aria-live="polite"></span>
          <button type="button" data-viewer-close aria-label="${dl('close')}">✕</button>
        </div>
        <div class="viewer-stage">
          <button type="button" data-viewer-prev aria-label="${dl('previous')}">←</button>
          <figure>
            <img id="viewer-image" alt="" />
            <figcaption id="viewer-caption"></figcaption>
          </figure>
          <button type="button" data-viewer-next aria-label="${dl('next')}">→</button>
        </div>
        <p class="viewer-help">${dl('galleryHelp')}</p>
      </dialog>
    </article>
  `;
}

function renderGamePrivacy(g) {
  const policy = privacyDocuments[g.id];
  return /* HTML */ `
    <article class="page policy-page">
      <a class="back" href="${routeUrl(`/jogos/${g.id}`)}">← ${dl('backGame')} · ${g.name}</a>
      <p class="eyebrow">STUDH.IO · ${g.name}</p>
      <h1>${t('privacy')}</h1>
      <a class="text-link" href="${routeUrl(`/jogos/${g.id}/termos`)}">
        ${termsLabels[lang].title} ↗
      </a>
      ${policy ? `<div class="policy-document" lang="pt-BR"><p class="updated">Última atualização: ${policy.updated}.</p>${policy.html}</div>` : `<div class="pending"><h2>${dl('policyPendingTitle')}</h2><p>${dl('policyPendingText')}</p></div>`}
    </article>
  `;
}

let galleryCleanup = null;
function closeGameGallery() {
  if (galleryCleanup) galleryCleanup();
  galleryCleanup = null;
}

function bindGameDetail() {
  const page = document.querySelector('.game-page');
  if (!page) return;
  const g = games.find((game) => game.id === page.dataset.game);
  const d = gameDetails[g.id];
  // In-page navigation does not change the application's hash route.
  page.querySelectorAll('[data-section]').forEach((link) =>
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(link.dataset.section);
      target.scrollIntoView({
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        block: 'start',
      });
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }),
  );
  const dialog = page.querySelector('dialog');
  let index = 0;
  let opener = null;
  let oldOverflow = '';
  const show = (next) => {
    index = (next + d.shots.length) % d.shots.length;
    const img = dialog.querySelector('#viewer-image');
    img.src = asset(d.shots[index][0]);
    img.alt = `${g.name} — ${shotCaption(g, index)}`;
    dialog.querySelector('#viewer-caption').textContent = shotCaption(g, index);
    dialog.querySelector('#viewer-count').textContent =
      `${index + 1} ${dl('of')} ${d.shots.length} · ${g.name}`;
  };
  const close = () => {
    if (dialog.open) dialog.close();
  };
  page.querySelectorAll('[data-shot]').forEach((button) =>
    button.addEventListener('click', () => {
      opener = button;
      show(Number(button.dataset.shot));
      oldOverflow = document.body.style.overflow;
      dialog.showModal();
      document.body.style.overflow = 'hidden';
    }),
  );
  dialog.querySelector('[data-viewer-close]').addEventListener('click', close);
  dialog.querySelector('[data-viewer-prev]').addEventListener('click', () => show(index - 1));
  dialog.querySelector('[data-viewer-next]').addEventListener('click', () => show(index + 1));
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      show(index + (e.key === 'ArrowRight' ? 1 : -1));
    }
  });
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) close();
  });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = oldOverflow;
    if (opener && opener.isConnected) opener.focus();
  });
  let touchStart = null;
  const stage = dialog.querySelector('.viewer-stage');
  stage.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length === 1) touchStart = [e.touches[0].clientX, e.touches[0].clientY];
      else touchStart = null;
    },
    { passive: true },
  );
  stage.addEventListener(
    'touchend',
    (e) => {
      if (!touchStart || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStart[0];
      const dy = e.changedTouches[0].clientY - touchStart[1];
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) show(index + (dx < 0 ? 1 : -1));
      touchStart = null;
    },
    { passive: true },
  );
  galleryCleanup = () => {
    if (dialog.open) {
      close();
      document.body.style.overflow = oldOverflow;
    }
  };
}
