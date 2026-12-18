export interface MinimalPair {
  wordA: string;
  ipaA: string;
  ptA: string;
  wordB: string;
  ipaB: string;
  ptB: string;
}

export interface SoundGuideItem {
  id: string;
  symbol: string;
  title: string;
  tag: string;
  tip: string;
  pairs: MinimalPair[];
}

export interface PhrasalVerbItem {
  verb: string;
  ipa: string;
  pt: string;
  category: 'Dia a dia' | 'Trabalho' | 'Viagem' | 'Conversação';
  example: string;
  examplePt: string;
}

export interface IrregularVerbItem {
  base: string;
  past: string;
  participle: string;
  ipa: string;
  pt: string;
}

export const SOUND_GUIDES: SoundGuideItem[] = [
  {
    id: 'th-voiceless',
    symbol: '/θ/',
    title: 'TH surdo (sem vibração)',
    tag: 'Consoante',
    tip: 'Coloque a ponta da língua suavemente entre os dentes e sopre ar sem vibrar a garganta. Evite trocar por /s/, /t/ ou /f/.',
    pairs: [
      { wordA: 'think', ipaA: '/θɪŋk/', ptA: 'pensar', wordB: 'sink', ipaB: '/sɪŋk/', ptB: 'pia / afundar' },
      { wordA: 'three', ipaA: '/θriː/', ptA: 'três', wordB: 'tree', ipaB: '/triː/', ptB: 'árvore' },
      { wordA: 'thank', ipaA: '/θæŋk/', ptA: 'agradecer', wordB: 'tank', ipaB: '/tæŋk/', ptB: 'tanque' },
    ],
  },
  {
    id: 'th-voiced',
    symbol: '/ð/',
    title: 'TH sonoro (com vibração)',
    tag: 'Consoante',
    tip: 'Mesma posição do /θ/ (língua entre os dentes), mas fazendo as cordas vocais vibrarem. Não troque por /d/ ou /z/.',
    pairs: [
      { wordA: 'they', ipaA: '/ðeɪ/', ptA: 'eles/elas', wordB: 'day', ipaB: '/deɪ/', ptB: 'dia' },
      { wordA: 'breathe', ipaA: '/briːð/', ptA: 'respirar', wordB: 'breeze', ipaB: '/briːz/', ptB: 'brisa' },
      { wordA: 'those', ipaA: '/ðoʊz/', ptA: 'aqueles', wordB: 'doze', ipaB: '/doʊz/', ptB: 'cochilar' },
    ],
  },
  {
    id: 'short-long-i',
    symbol: '/ɪ/ vs /iː/',
    title: 'Vogal I curta vs. longa',
    tag: 'Vogal',
    tip: 'O /ɪ/ curto (ship) é relaxado e mais próximo de um "ê" rápido; o /iː/ longo (sheep) estica os lábios como um sorriso.',
    pairs: [
      { wordA: 'ship', ipaA: '/ʃɪp/', ptA: 'navio', wordB: 'sheep', ipaB: '/ʃiːp/', ptB: 'ovelha' },
      { wordA: 'live', ipaA: '/lɪv/', ptA: 'morar/viver', wordB: 'leave', ipaB: '/liːv/', ptB: 'sair/partir' },
      { wordA: 'sit', ipaA: '/sɪt/', ptA: 'sentar', wordB: 'seat', ipaB: '/siːt/', ptB: 'assento' },
    ],
  },
  {
    id: 'ae-vs-e',
    symbol: '/æ/ vs /ɛ/',
    title: 'A aberto (/æ/) vs. E aberto (/ɛ/)',
    tag: 'Vogal',
    tip: 'Para /æ/ (bad, man), abra bem o maxilar e mantenha a língua baixa e para frente — entre "é" e "á".',
    pairs: [
      { wordA: 'bad', ipaA: '/bæd/', ptA: 'ruim', wordB: 'bed', ipaB: '/bɛd/', ptB: 'cama' },
      { wordA: 'man', ipaA: '/mæn/', ptA: 'homem', wordB: 'men', ipaB: '/mɛn/', ptB: 'homens' },
      { wordA: 'pan', ipaA: '/pæn/', ptA: 'frigideira', wordB: 'pen', ipaB: '/pɛn/', ptB: 'caneta' },
    ],
  },
  {
    id: 'short-long-u',
    symbol: '/ʊ/ vs /uː/',
    title: 'Vogal U relaxada vs. longa',
    tag: 'Vogal',
    tip: 'Em /ʊ/ (full, book), os lábios ficam quase soltos. Em /uː/ (fool, food), arredonde bem os lábios.',
    pairs: [
      { wordA: 'pull', ipaA: '/pʊl/', ptA: 'puxar', wordB: 'pool', ipaB: '/puːl/', ptB: 'piscina' },
      { wordA: 'full', ipaA: '/fʊl/', ptA: 'cheio', wordB: 'fool', ipaB: '/fuːl/', ptB: 'tolo' },
      { wordA: 'look', ipaA: '/lʊk/', ptA: 'olhar', wordB: 'Luke', ipaB: '/luːk/', ptB: 'Lucas' },
    ],
  },
  {
    id: 'r-vs-h',
    symbol: '/ɹ/ vs /h/',
    title: 'R retroflexo vs. H aspirado',
    tag: 'Armadilha BR',
    tip: 'No inglês, o R inicial (red) enrola a língua para trás sem tocar o céu da boca; o som de "rr" do português corresponde ao H (head).',
    pairs: [
      { wordA: 'red', ipaA: '/ɹɛd/', ptA: 'vermelho', wordB: 'head', ipaB: '/hɛd/', ptB: 'cabeça' },
      { wordA: 'right', ipaA: '/ɹaɪt/', ptA: 'certo/direita', wordB: 'height', ipaB: '/haɪt/', ptB: 'altura' },
      { wordA: 'rat', ipaA: '/ɹæt/', ptA: 'rato', wordB: 'hat', ipaB: '/hæt/', ptB: 'chapéu' },
    ],
  },
  {
    id: 'final-consonants',
    symbol: 'Stop Final',
    title: 'Consoantes finais sem "i"',
    tag: 'Armadilha BR',
    tip: 'Brasileiros tendem a adicionar um "i" no fim (stop-i, big-i). Corte o som exatamente na consoante final.',
    pairs: [
      { wordA: 'work', ipaA: '/wɜːrk/', ptA: 'trabalho', wordB: 'working', ipaB: '/ˈwɜːrkɪŋ/', ptB: 'trabalhando' },
      { wordA: 'stop', ipaA: '/stɑːp/', ptA: 'parar', wordB: 'big', ipaB: '/bɪɡ/', ptB: 'grande' },
      { wordA: 'good', ipaA: '/ɡʊd/', ptA: 'bom', wordB: 'book', ipaB: '/bʊk/', ptB: 'livro' },
    ],
  },
  {
    id: 'ed-endings',
    symbol: '-ed (/t/ /d/ /ɪd/)',
    title: 'Pronúncia do passado regular -ed',
    tag: 'Ritmo & Gramática',
    tip: 'Só pronuncie uma sílaba extra (/ɪd/) quando o verbo termina em som de T ou D (wanted, needed). Nos demais, use /t/ (worked) ou /d/ (played).',
    pairs: [
      { wordA: 'worked', ipaA: '/wɜːrkt/', ptA: 'trabalhou (/t/)', wordB: 'played', ipaB: '/pleɪd/', ptB: 'jogou (/d/)' },
      { wordA: 'wanted', ipaA: '/ˈwɑːntɪd/', ptA: 'quis (/ɪd/)', wordB: 'needed', ipaB: '/ˈniːdɪd/', ptB: 'precisou (/ɪd/)' },
      { wordA: 'watched', ipaA: '/wɑːtʃt/', ptA: 'assistiu (/t/)', wordB: 'called', ipaB: '/kɔːld/', ptB: 'ligou (/d/)' },
    ],
  },
  {
    id: 'schwa',
    symbol: '/ə/ (Schwa)',
    title: 'A vogal neutra do ritmo natural',
    tag: 'Ritmo',
    tip: 'O schwa /ə/ é a vogal mais comum do inglês: rápida, curta e sem esforço em sílabas átonas (about, support, banana).',
    pairs: [
      { wordA: 'about', ipaA: '/əˈbaʊt/', ptA: 'sobre', wordB: 'problem', ipaB: '/ˈprɑːbləm/', ptB: 'problema' },
      { wordA: 'support', ipaA: '/səˈpɔːrt/', ptA: 'apoio', wordB: 'today', ipaB: '/təˈdeɪ/', ptB: 'hoje' },
    ],
  },
  {
    id: 'connected-speech',
    symbol: 'Connected Speech',
    title: 'Ligação de palavras e Flap T',
    tag: 'Fluência Real',
    tip: 'Nativos conectam consoante final na vogal seguinte (check it out → che-ki-dout) e suavizam o T entre vogais (water → wá-rer).',
    pairs: [
      { wordA: 'check it out', ipaA: '/tʃɛk ɪt aʊt/', ptA: 'dá uma olhada', wordB: 'not at all', ipaB: '/nɑːt ət ɔːl/', ptB: 'de forma alguma' },
      { wordA: 'water', ipaA: '/ˈwɔːtər/', ptA: 'água (Flap T)', wordB: 'better', ipaB: '/ˈbɛtər/', ptB: 'melhor (Flap T)' },
      { wordA: 'going to → gonna', ipaA: '/ˈɡʌnə/', ptA: 'vou (informal)', wordB: 'want to → wanna', ipaB: '/ˈwɑːnə/', ptB: 'quero (informal)' },
    ],
  },
];

export const PHRASAL_VERBS: PhrasalVerbItem[] = [
  { verb: 'wake up', ipa: '/weɪk ʌp/', pt: 'acordar', category: 'Dia a dia', example: 'I usually wake up at seven.', examplePt: 'Eu geralmente acordo às sete.' },
  { verb: 'get up', ipa: '/ɡɛt ʌp/', pt: 'levantar-se (da cama)', category: 'Dia a dia', example: 'She gets up right after the alarm.', examplePt: 'Ela levanta logo depois do alarme.' },
  { verb: 'turn on', ipa: '/tɜːrn ɑːn/', pt: 'ligar (aparelho/luz)', category: 'Dia a dia', example: 'Could you turn on the lights?', examplePt: 'Você poderia acender as luzes?' },
  { verb: 'turn off', ipa: '/tɜːrn ɔːf/', pt: 'desligar', category: 'Dia a dia', example: 'Remember to turn off the stove.', examplePt: 'Lembre-se de desligar o fogão.' },
  { verb: 'put on', ipa: '/pʊt ɑːn/', pt: 'vestir / colocar', category: 'Dia a dia', example: 'Put on a jacket, it is chilly outside.', examplePt: 'Vista uma jaqueta, está friozinho lá fora.' },
  { verb: 'take off', ipa: '/teɪk ɔːf/', pt: 'tirar (roupa) / decolar', category: 'Viagem', example: 'Our flight takes off at nine thirty.', examplePt: 'Nosso voo decola às nove e meia.' },
  { verb: 'look for', ipa: '/lʊk fɔːr/', pt: 'procurar', category: 'Dia a dia', example: 'I am looking for my keys.', examplePt: 'Estou procurando minhas chaves.' },
  { verb: 'find out', ipa: '/faɪnd aʊt/', pt: 'descobrir', category: 'Dia a dia', example: 'We need to find out what happened.', examplePt: 'Precisamos descobrir o que aconteceu.' },
  { verb: 'pick up', ipa: '/pɪk ʌp/', pt: 'buscar / pegar / aprender', category: 'Dia a dia', example: 'I will pick you up at the station.', examplePt: 'Eu te busco na estação.' },
  { verb: 'drop off', ipa: '/drɑːp ɔːf/', pt: 'deixar (alguém/algo) em um local', category: 'Viagem', example: 'Can you drop me off at the airport?', examplePt: 'Você pode me deixar no aeroporto?' },
  { verb: 'check in', ipa: '/tʃɛk ɪn/', pt: 'fazer check-in / confirmar chegada', category: 'Viagem', example: 'We can check in online tonight.', examplePt: 'Podemos fazer o check-in online hoje à noite.' },
  { verb: 'check out', ipa: '/tʃɛk aʊt/', pt: 'sair do hotel / dar uma olhada', category: 'Viagem', example: 'Check out this new coffee shop.', examplePt: 'Dá uma olhada nesta cafeteria nova.' },
  { verb: 'get in', ipa: '/ɡɛt ɪn/', pt: 'entrar (carro/táxi) / chegar', category: 'Viagem', example: 'What time does the train get in?', examplePt: 'Que horas o trem chega?' },
  { verb: 'get on', ipa: '/ɡɛt ɑːn/', pt: 'embarcar (ônibus/trem/avião)', category: 'Viagem', example: 'We got on the wrong bus.', examplePt: 'Nós embarcamos no ônibus errado.' },
  { verb: 'get off', ipa: '/ɡɛt ɔːf/', pt: 'desembarcar / descer', category: 'Viagem', example: 'Get off at the next stop.', examplePt: 'Desça na próxima parada.' },
  { verb: 'set off', ipa: '/sɛt ɔːf/', pt: 'partir em viagem', category: 'Viagem', example: 'We set off early to avoid traffic.', examplePt: 'Partimos cedo para evitar trânsito.' },
  { verb: 'figure out', ipa: '/ˈfɪɡjər aʊt/', pt: 'entender / resolver', category: 'Trabalho', example: 'Let us figure out the root cause.', examplePt: 'Vamos descobrir a causa raiz.' },
  { verb: 'follow up', ipa: '/ˈfɑːloʊ ʌp/', pt: 'dar retorno / acompanhar', category: 'Trabalho', example: 'I will follow up with the client tomorrow.', examplePt: 'Vou dar retorno ao cliente amanhã.' },
  { verb: 'carry out', ipa: '/ˈkæri aʊt/', pt: 'executar / realizar', category: 'Trabalho', example: 'The team carried out the usability test.', examplePt: 'A equipe executou o teste de usabilidade.' },
  { verb: 'bring up', ipa: '/brɪŋ ʌp/', pt: 'mencionar / levantar um assunto', category: 'Trabalho', example: 'Thanks for bringing up that point.', examplePt: 'Obrigado por levantar esse ponto.' },
  { verb: 'put off', ipa: '/pʊt ɔːf/', pt: 'adiar', category: 'Trabalho', example: 'We cannot put off this decision anymore.', examplePt: 'Não podemos mais adiar esta decisão.' },
  { verb: 'call off', ipa: '/kɔːl ɔːf/', pt: 'cancelar', category: 'Trabalho', example: 'They called off the afternoon meeting.', examplePt: 'Eles cancelaram a reunião da tarde.' },
  { verb: 'take over', ipa: '/teɪk ˈoʊvər/', pt: 'assumir o controle', category: 'Trabalho', example: 'Maria will take over the project next month.', examplePt: 'Maria vai assumir o projeto no mês que vem.' },
  { verb: 'hand in', ipa: '/hænd ɪn/', pt: 'entregar (trabalho/relatório)', category: 'Trabalho', example: 'Please hand in the report by Friday.', examplePt: 'Por favor, entregue o relatório até sexta.' },
  { verb: 'wrap up', ipa: '/ræp ʌp/', pt: 'encerrar / concluir', category: 'Trabalho', example: 'Let us wrap up the call in five minutes.', examplePt: 'Vamos encerrar a ligação em cinco minutos.' },
  { verb: 'catch up', ipa: '/kætʃ ʌp/', pt: 'colocar o papo ou trabalho em dia', category: 'Conversação', example: 'Let us grab coffee and catch up soon.', examplePt: 'Vamos tomar um café e colocar o papo em dia em breve.' },
  { verb: 'hang out', ipa: '/hæŋ aʊt/', pt: 'passar tempo junto / sair de boa', category: 'Conversação', example: 'We usually hang out on weekends.', examplePt: 'Costumamos sair juntos nos fins de semana.' },
  { verb: 'get along', ipa: '/ɡɛt əˈlɔːŋ/', pt: 'dar-se bem', category: 'Conversação', example: 'Do you get along with your coworkers?', examplePt: 'Você se dá bem com seus colegas de trabalho?' },
  { verb: 'show up', ipa: '/ʃoʊ ʌp/', pt: 'aparecer / comparecer', category: 'Conversação', example: 'Half the guests showed up early.', examplePt: 'Metade dos convidados apareceu cedo.' },
  { verb: 'give up', ipa: '/ɡɪv ʌp/', pt: 'desistir', category: 'Conversação', example: 'Never give up on practicing every day.', examplePt: 'Nunca desista de praticar todos os dias.' },
  { verb: 'run out of', ipa: '/rʌn aʊt əv/', pt: 'ficar sem (acabar o estoque)', category: 'Dia a dia', example: 'We ran out of coffee this morning.', examplePt: 'Ficamos sem café hoje de manhã.' },
  { verb: 'come across', ipa: '/kʌm əˈkrɔːs/', pt: 'encontrar por acaso / parecer', category: 'Conversação', example: 'I came across a great article yesterday.', examplePt: 'Encontrei um ótimo artigo por acaso ontem.' },
  { verb: 'look forward to', ipa: '/lʊk ˈfɔːrwərd tuː/', pt: 'estar ansioso por / aguardar com prazer', category: 'Trabalho', example: 'I look forward to hearing from you.', examplePt: 'Aguardo seu retorno com prazer.' },
  { verb: 'work out', ipa: '/wɜːrk aʊt/', pt: 'malhar / dar certo', category: 'Dia a dia', example: 'Everything worked out in the end.', examplePt: 'Tudo deu certo no final.' },
  { verb: 'break down', ipa: '/breɪk daʊn/', pt: 'quebrar (máquina) / detalhar', category: 'Trabalho', example: 'Let me break down the budget for you.', examplePt: 'Deixe-me detalhar o orçamento para você.' },
  { verb: 'point out', ipa: '/pɔɪnt aʊt/', pt: 'apontar / destacar', category: 'Trabalho', example: 'She pointed out a flaw in the plan.', examplePt: 'Ela apontou uma falha no plano.' },
  { verb: 'hold on', ipa: '/hoʊld ɑːn/', pt: 'aguardar um instante', category: 'Conversação', example: 'Hold on, let me check my calendar.', examplePt: 'Espere um segundo, deixe-me olhar minha agenda.' },
  { verb: 'make up', ipa: '/meɪk ʌp/', pt: 'inventar / fazer as pazes / compensar', category: 'Conversação', example: 'I will make up for the lost time.', examplePt: 'Vou compensar o tempo perdido.' },
  { verb: 'turn down', ipa: '/tɜːrn daʊn/', pt: 'recusar / abaixar o volume', category: 'Trabalho', example: 'He turned down the job offer.', examplePt: 'Ele recusou a proposta de emprego.' },
  { verb: 'set up', ipa: '/sɛt ʌp/', pt: 'configurar / montar / agendar', category: 'Trabalho', example: 'Can you set up a meeting for Monday?', examplePt: 'Você pode agendar uma reunião para segunda?' },
];

export const IRREGULAR_VERBS: IrregularVerbItem[] = [
  { base: 'be', past: 'was / were', participle: 'been', ipa: '/biː · wʌz · bɪn/', pt: 'ser / estar' },
  { base: 'become', past: 'became', participle: 'become', ipa: '/bɪˈkʌm · bɪˈkeɪm/', pt: 'tornar-se' },
  { base: 'begin', past: 'began', participle: 'begun', ipa: '/bɪˈɡɪn · bɪˈɡæn · bɪˈɡʌn/', pt: 'começar' },
  { base: 'break', past: 'broke', participle: 'broken', ipa: '/breɪk · broʊk · ˈbroʊkən/', pt: 'quebrar' },
  { base: 'bring', past: 'brought', participle: 'brought', ipa: '/brɪŋ · brɔːt/', pt: 'trazer' },
  { base: 'build', past: 'built', participle: 'built', ipa: '/bɪld · bɪlt/', pt: 'construir' },
  { base: 'buy', past: 'bought', participle: 'bought', ipa: '/baɪ · bɔːt/', pt: 'comprar' },
  { base: 'catch', past: 'caught', participle: 'caught', ipa: '/kætʃ · kɔːt/', pt: 'pegar / alcançar' },
  { base: 'choose', past: 'chose', participle: 'chosen', ipa: '/tʃuːz · tʃoʊz · ˈtʃoʊzən/', pt: 'escolher' },
  { base: 'come', past: 'came', participle: 'come', ipa: '/kʌm · keɪm/', pt: 'vir' },
  { base: 'cost', past: 'cost', participle: 'cost', ipa: '/kɔːst/', pt: 'custar' },
  { base: 'do', past: 'did', participle: 'done', ipa: '/duː · dɪd · dʌn/', pt: 'fazer' },
  { base: 'drink', past: 'drank', participle: 'drunk', ipa: '/drɪŋk · dræŋk · drʌŋk/', pt: 'beber' },
  { base: 'drive', past: 'drove', participle: 'driven', ipa: '/draɪv · droʊv · ˈdrɪvən/', pt: 'dirigir' },
  { base: 'eat', past: 'ate', participle: 'eaten', ipa: '/iːt · eɪt · ˈiːtən/', pt: 'comer' },
  { base: 'fall', past: 'fell', participle: 'fallen', ipa: '/fɔːl · fɛl · ˈfɔːlən/', pt: 'cair' },
  { base: 'feel', past: 'felt', participle: 'felt', ipa: '/fiːl · fɛlt/', pt: 'sentir' },
  { base: 'find', past: 'found', participle: 'found', ipa: '/faɪnd · faʊnd/', pt: 'encontrar' },
  { base: 'fly', past: 'flew', participle: 'flown', ipa: '/flaɪ · fluː · floʊn/', pt: 'voar' },
  { base: 'forget', past: 'forgot', participle: 'forgotten', ipa: '/fərˈɡɛt · fərˈɡɑːt/', pt: 'esquecer' },
  { base: 'get', past: 'got', participle: 'gotten / got', ipa: '/ɡɛt · ɡɑːt · ˈɡɑːtən/', pt: 'obter / ficar / chegar' },
  { base: 'give', past: 'gave', participle: 'given', ipa: '/ɡɪv · ɡeɪv · ˈɡɪvən/', pt: 'dar' },
  { base: 'go', past: 'went', participle: 'gone', ipa: '/ɡoʊ · wɛnt · ɡɔːn/', pt: 'ir' },
  { base: 'grow', past: 'grew', participle: 'grown', ipa: '/ɡroʊ · ɡruː · ɡroʊn/', pt: 'crescer / cultivar' },
  { base: 'have', past: 'had', participle: 'had', ipa: '/hæv · hæd/', pt: 'ter' },
  { base: 'hear', past: 'heard', participle: 'heard', ipa: '/hɪr · hɜːrd/', pt: 'ouvir' },
  { base: 'keep', past: 'kept', participle: 'kept', ipa: '/kiːp · kɛpt/', pt: 'manter / guardar' },
  { base: 'know', past: 'knew', participle: 'known', ipa: '/noʊ · nuː · noʊn/', pt: 'saber / conhecer' },
  { base: 'leave', past: 'left', participle: 'left', ipa: '/liːv · lɛft/', pt: 'sair / deixar' },
  { base: 'lose', past: 'lost', participle: 'lost', ipa: '/luːz · lɔːst/', pt: 'perder' },
  { base: 'make', past: 'made', participle: 'made', ipa: '/meɪk · meɪd/', pt: 'fazer / criar' },
  { base: 'meet', past: 'met', participle: 'met', ipa: '/miːt · mɛt/', pt: 'encontrar / conhecer' },
  { base: 'pay', past: 'paid', participle: 'paid', ipa: '/peɪ · peɪd/', pt: 'pagar' },
  { base: 'put', past: 'put', participle: 'put', ipa: '/pʊt/', pt: 'colocar' },
  { base: 'read', past: 'read', participle: 'read', ipa: '/riːd · rɛd · rɛd/', pt: 'ler' },
  { base: 'run', past: 'ran', participle: 'run', ipa: '/rʌn · ræn · rʌn/', pt: 'correr / administrar' },
  { base: 'say', past: 'said', participle: 'said', ipa: '/seɪ · sɛd/', pt: 'dizer' },
  { base: 'see', past: 'saw', participle: 'seen', ipa: '/siː · sɔː · siːn/', pt: 'ver' },
  { base: 'sell', past: 'sold', participle: 'sold', ipa: '/sɛl · soʊld/', pt: 'vender' },
  { base: 'send', past: 'sent', participle: 'sent', ipa: '/sɛnd · sɛnt/', pt: 'enviar' },
  { base: 'show', past: 'showed', participle: 'shown', ipa: '/ʃoʊ · ʃoʊd · ʃoʊn/', pt: 'mostrar' },
  { base: 'sleep', past: 'slept', participle: 'slept', ipa: '/sliːp · slɛpt/', pt: 'dormir' },
  { base: 'speak', past: 'spoke', participle: 'spoken', ipa: '/spiːk · spoʊk · ˈspoʊkən/', pt: 'falar' },
  { base: 'spend', past: 'spent', participle: 'spent', ipa: '/spɛnd · spɛnt/', pt: 'gastar / passar tempo' },
  { base: 'take', past: 'took', participle: 'taken', ipa: '/teɪk · tʊk · ˈteɪkən/', pt: 'pegar / levar' },
  { base: 'teach', past: 'taught', participle: 'taught', ipa: '/tiːtʃ · tɔːt/', pt: 'ensinar' },
  { base: 'tell', past: 'told', participle: 'told', ipa: '/tɛl · toʊld/', pt: 'contar / dizer' },
  { base: 'think', past: 'thought', participle: 'thought', ipa: '/θɪŋk · θɔːt/', pt: 'pensar' },
  { base: 'understand', past: 'understood', participle: 'understood', ipa: '/ˌʌndərˈstænd · ˌʌndərˈstʊd/', pt: 'entender' },
  { base: 'write', past: 'wrote', participle: 'written', ipa: '/raɪt · roʊt · ˈrɪtən/', pt: 'escrever' },
];
