const essenceContent = {
  pt: {
    title: 'Nossa Essência',
    headline: 'Porque jogar sempre foi mais do que passar o tempo.',
    paragraphs: [
      'Lembra de quando jogar era descobrir um mundo novo? Quando iniciávamos uma aventura sem saber exatamente o que nos esperava, comemorávamos pequenas conquistas e sentíamos aquela mistura de felicidade e saudade ao chegar ao final?',
      'É dessa lembrança que nasce o nosso estúdio.',
      'Crescemos em uma época em que os jogos eram, acima de tudo, experiências. Não precisávamos entrar todos os dias para receber recompensas, cumprir missões diárias ou acompanhar temporadas. Jogávamos pela curiosidade, pelo desafio, pela diversão e pelo simples prazer de descobrir o que vinha depois.',
      'Hoje, em um universo cada vez mais conectado, muitos jogos passaram a disputar nossa atenção, nosso tempo e nossa permanência. Nós queremos seguir um caminho um pouco diferente.',
      'Acreditamos que um jogo não precisa ser infinito para ser inesquecível. Que uma experiência de poucos minutos pode despertar grandes sentimentos. Que o jogador deve ter liberdade para jogar no seu próprio ritmo, sem pressa, sem cobranças e sem a sensação de estar perdendo alguma coisa por não jogar.',
      'Por isso, criamos jogos e histórias com carinho, valorizando a criatividade, a descoberta e a simplicidade. Experiências que podem ser aproveitadas offline, sem anúncios interrompendo a diversão e sem mecanismos artificiais para prolongar sua permanência.',
      'Gostamos de jogos com começo, meio e fim. De desafios que despertam a curiosidade, de personagens que conquistam nosso carinho e de pequenos mundos que deixam boas lembranças.',
      'Não queremos simplesmente recriar os jogos de antigamente. Queremos resgatar aquilo que eles nos faziam sentir.',
    ],
    closing:
      'Não queremos que você jogue para sempre. Queremos que você se lembre com carinho de quando jogou.',
    summaryLabel: 'Nossa essência em quatro princípios',
    principles: [
      ['Feitos com carinho', 'Cada detalhe importa, mesmo nos menores mundos.'],
      ['No seu próprio ritmo', 'Seu tempo pertence a você, não ao jogo.'],
      [
        'Diversão sem interrupções',
        'Sem anúncios, sem cobranças diárias e sem depender de conexão.',
      ],
      ['Toda jornada merece um final', 'Porque terminar um jogo também faz parte da magia.'],
    ],
  },
  en: {
    title: 'Our Essence',
    headline: 'Because playing has always been more than passing the time.',
    paragraphs: [
      'Remember when playing meant discovering a new world? When we began an adventure without knowing exactly what lay ahead, celebrated small achievements, and felt that mixture of happiness and longing when we reached the end?',
      'Our studio was born from that memory.',
      'We grew up in a time when games were, above all, experiences. We did not have to log in every day to collect rewards, complete daily missions, or keep up with seasons. We played out of curiosity, for the challenge, for fun, and for the simple pleasure of discovering what came next.',
      'Today, in an increasingly connected world, many games compete for our attention, our time, and how long we stay. We want to take a slightly different path.',
      'We believe a game does not have to be endless to be unforgettable. That an experience lasting just a few minutes can stir powerful feelings. That players should be free to play at their own pace, without rushing, without pressure, and without feeling they are missing out by not playing.',
      'That is why we create games and stories with care, valuing creativity, discovery, and simplicity. Experiences you can enjoy offline, without ads interrupting the fun and without artificial mechanisms to keep you playing longer.',
      'We love games with a beginning, a middle, and an end. Challenges that spark curiosity, characters we grow fond of, and little worlds that leave us with happy memories.',
      'We do not simply want to recreate the games of the past. We want to bring back the way they made us feel.',
    ],
    closing:
      'We do not want you to play forever. We want you to remember your time playing with fondness.',
    summaryLabel: 'Our essence in four principles',
    principles: [
      ['Made with care', 'Every detail matters, even in the smallest worlds.'],
      ['At your own pace', 'Your time belongs to you, not to the game.'],
      ['Uninterrupted fun', 'No ads, no daily demands, and no connection required.'],
      ['Every journey deserves an ending', 'Because finishing a game is part of the magic, too.'],
    ],
  },
  es: {
    title: 'Nuestra Esencia',
    headline: 'Porque jugar siempre fue más que pasar el tiempo.',
    paragraphs: [
      '¿Recuerdas cuando jugar era descubrir un mundo nuevo? ¿Cuando empezábamos una aventura sin saber exactamente qué nos esperaba, celebrábamos pequeños logros y sentíamos esa mezcla de felicidad y nostalgia al llegar al final?',
      'De ese recuerdo nace nuestro estudio.',
      'Crecimos en una época en la que los juegos eran, ante todo, experiencias. No necesitábamos entrar todos los días para recibir recompensas, completar misiones diarias o seguir temporadas. Jugábamos por curiosidad, por el desafío, por diversión y por el simple placer de descubrir qué venía después.',
      'Hoy, en un universo cada vez más conectado, muchos juegos compiten por nuestra atención, nuestro tiempo y nuestra permanencia. Nosotros queremos seguir un camino un poco diferente.',
      'Creemos que un juego no necesita ser infinito para ser inolvidable. Que una experiencia de pocos minutos puede despertar grandes sentimientos. Que quien juega debe tener libertad para hacerlo a su propio ritmo, sin prisas, sin exigencias y sin sentir que se está perdiendo algo por no jugar.',
      'Por eso creamos juegos e historias con cariño, valorando la creatividad, el descubrimiento y la sencillez. Experiencias que se pueden disfrutar sin conexión, sin anuncios que interrumpan la diversión y sin mecanismos artificiales para prolongar tu permanencia.',
      'Nos gustan los juegos con principio, desarrollo y final. Los desafíos que despiertan la curiosidad, los personajes a los que tomamos cariño y los pequeños mundos que dejan buenos recuerdos.',
      'No queremos simplemente recrear los juegos de antes. Queremos recuperar lo que nos hacían sentir.',
    ],
    closing:
      'No queremos que juegues para siempre. Queremos que recuerdes con cariño cuando jugaste.',
    summaryLabel: 'Nuestra esencia en cuatro principios',
    principles: [
      ['Hechos con cariño', 'Cada detalle importa, incluso en los mundos más pequeños.'],
      ['A tu propio ritmo', 'Tu tiempo te pertenece a ti, no al juego.'],
      [
        'Diversión sin interrupciones',
        'Sin anuncios, sin exigencias diarias y sin depender de una conexión.',
      ],
      ['Todo viaje merece un final', 'Porque terminar un juego también forma parte de la magia.'],
    ],
  },
};

function renderEssence() {
  const content = essenceContent[lang];
  const icons = [
    '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
    '<circle cx="12" cy="12" r="9"/><path d="M12 6.5V12l-3 3"/>',
    '<path d="m3 3 18 18M8.5 4.5A17 17 0 0 1 22 8M2 8a17 17 0 0 1 3.2-2M12 9a12 12 0 0 1 6.5 2M5.5 11a12 12 0 0 1 2.1-1.2M8.5 14.5a6 6 0 0 1 5.3-.8"/><circle cx="12" cy="19" r=".8"/>',
    '<path d="M5 22V4c5-5 9 5 15 0v12c-6 5-10-5-15 0"/>',
  ];
  return /* HTML */ `
    <section class="essence" id="nossa-essencia" aria-labelledby="essence-title">
      <div class="essence-inner">
        <header class="essence-header">
          <h2 id="essence-title">${content.title}</h2>
          <span class="essence-rule" aria-hidden="true"></span>
          <h3>${content.headline}</h3>
        </header>
        <div class="essence-prose">
          ${content.paragraphs.map((paragraph, index) => /* HTML */ `<p${index === 1 ? ' class="essence-origin"' : ''}>${paragraph}</p>`).join('')}
        </div>
        <p class="essence-closing"><strong>${content.closing}</strong></p>
        <ul class="essence-principles" aria-label="${content.summaryLabel}">
          ${content.principles
            .map(
              ([title, description], index) => /* HTML */ `
                <li>
                  <svg
                    class="principle-icon principle-icon-${index}"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    ${icons[index]}
                  </svg>
                  <h3>${title}</h3>
                  <p>${description}</p>
                </li>
              `,
            )
            .join('')}
        </ul>
      </div>
    </section>
  `;
}
