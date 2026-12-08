/* ============================================================
   CADASTRO DO CURSO. Tudo que aparece na área de membros sai daqui.
   (Conteúdo de exemplo: troque nomes, textos e vídeos pelos reais.)

   COMO ADICIONAR UMA VIDEOAULA
   1. Copie um bloco com tipo:'video' e cole no fim da lista AULAS.
   2. Troque id (sem espaços, minúsculo), titulo, modulo, duracao, resumo.
   3. ytId = código do vídeo no YouTube. Em youtube.com/watch?v=AbC123xyz o código é AbC123xyz.
      Apague a linha exemplo:true quando o vídeo for seu.
   4. Miniatura (thumb): arquivo da pasta img/ (16:9) ou a do YouTube:
      thumb:'https://i.ytimg.com/vi/CODIGO/hqdefault.jpg'

   COMO ADICIONAR UMA AULA ESCRITA
   1. Duplique o arquivo da aula escrita de exemplo (escrita-hierarquia, com final .html), dê outro nome
      e edite texto e imagens.
   2. Cadastre aqui um bloco com tipo:'escrita' e arquivo:'nome da cópia com .html' (veja os blocos abaixo).
      (Na página, mude também o valor data-aula para o mesmo id.)

   MÓDULOS: o campo modulo precisa ser igual a um nome da lista MODULOS.
   A ordem dos módulos e a ordem das aulas aqui define "Continue de onde parou" e anterior/próxima.
   TRILHAS: os pôsteres do carrossel. Cada um abre o módulo indicado em modulo.
   ============================================================ */

window.CURSO = {
  nome: 'Design para influenciadores (curso de exemplo)',
  descricao: 'Aprenda a montar a identidade visual do seu perfil, criar posts com hierarquia, stories legíveis e capas de destaques que combinam entre si. Cada módulo mistura videoaulas e aulas escritas com imagens, para você estudar do seu jeito. Este é um conteúdo de exemplo, os textos e vídeos finais serão colocados depois.'
};

window.MODULOS = [
  { nome: 'Identidade do perfil' },
  { nome: 'Cores e fontes' },
  { nome: 'Feed e posts' },
  { nome: 'Stories' },
  { nome: 'Capas e destaques' }
];

window.TRILHAS = [
  { titulo: 'PERFIL',        modulo: 'Identidade do perfil', cor: 'p1' },
  { titulo: 'CORES E FONTES', modulo: 'Cores e fontes',       cor: 'p2' },
  { titulo: 'FEED',          modulo: 'Feed e posts',         cor: 'p3' },
  { titulo: 'STORIES',       modulo: 'Stories',              cor: 'p4' }
];

window.AULAS = [
  /* ---------- Identidade do perfil ---------- */
  { id:'v-perfil', tipo:'video', thumb:'img/thumb-v-perfil.svg', modulo:'Identidade do perfil', exemplo:true,
    titulo:'Montando o perfil: foto, nome e bio', duracao:'6 min', ytId:'jNQXAC9IVRw',
    resumo:'O que precisa estar claro para quem chega no seu perfil pela primeira vez.',
    topicos:['Foto de perfil que aparece bem pequena','Nome e bio que dizem o que você faz','Link e botões na ordem certa'] },

  /* ---------- Cores e fontes ---------- */
  { id:'v-paleta', tipo:'video', thumb:'img/thumb-v-paleta.svg', modulo:'Cores e fontes', exemplo:true,
    titulo:'Como escolher a paleta do seu perfil', duracao:'8 min', ytId:'jNQXAC9IVRw',
    resumo:'Escolha uma cor principal e monte cores de apoio e de destaque.',
    topicos:['Como partir de uma cor principal','Cor base, de apoio e de destaque','Como testar se o texto fica legível'] },
  { id:'e-paleta', tipo:'escrita', thumb:'img/thumb-e-paleta.svg', modulo:'Cores e fontes', exemplo:true,
    titulo:'Paleta de cores para o seu perfil', duracao:'7 min de leitura', arquivo:'escrita-paleta.html',
    resumo:'Como montar três papéis de cor e testar o contraste do texto.' },
  { id:'v-fontes', tipo:'video', thumb:'img/thumb-v-fontes.svg', modulo:'Cores e fontes', exemplo:true,
    titulo:'Fontes: quantas usar e como combinar', duracao:'7 min', ytId:'jNQXAC9IVRw',
    resumo:'Menos fontes, mais personalidade: um par simples resolve quase tudo.',
    topicos:['Uma fonte para títulos e outra para texto','Pesos e tamanhos em vez de mais fontes','Onde usar cada uma no feed e nos stories'] },

  /* ---------- Feed e posts ---------- */
  { id:'v-feed-padrao', tipo:'video', thumb:'img/thumb-v-feed-padrao.svg', modulo:'Feed e posts', exemplo:true,
    titulo:'Montando um feed com padrão visual', duracao:'12 min', ytId:'jNQXAC9IVRw',
    resumo:'Crie modelos que se repetem para o perfil ser reconhecido de longe.',
    topicos:['Modelos de post que você reaproveita','Ritmo entre post de texto e post de imagem','Como revisar o feed todo de uma vez'] },
  { id:'e-hierarquia', tipo:'escrita', thumb:'img/thumb-e-hierarquia.svg', modulo:'Feed e posts', exemplo:true,
    titulo:'Hierarquia visual em um post', duracao:'6 min de leitura', arquivo:'escrita-hierarquia.html',
    resumo:'Passo a passo para o olhar do seu seguidor saber por onde começar.' },
  { id:'v-feed-hierarquia', tipo:'video', thumb:'img/thumb-v-feed-hierarquia.svg', modulo:'Feed e posts', exemplo:true,
    titulo:'Hierarquia em posts: o que o olho vê primeiro', duracao:'9 min', ytId:'jNQXAC9IVRw',
    resumo:'Use tamanho, peso e espaço para guiar a leitura do post.',
    topicos:['Uma mensagem por post','Título, apoio e detalhe','O teste de apertar os olhos'] },

  /* ---------- Stories ---------- */
  { id:'v-stories-layout', tipo:'video', thumb:'img/thumb-v-stories-layout.svg', modulo:'Stories', exemplo:true,
    titulo:'Layout de stories fáceis de ler no celular', duracao:'10 min', ytId:'jNQXAC9IVRw',
    resumo:'Posicione texto e elementos sem esbarrar nos botões do aplicativo.',
    topicos:['Formato 9:16 e zonas livres','Texto curto e grande','Um modelo repetido em toda a sequência'] },
  { id:'e-stories', tipo:'escrita', thumb:'img/thumb-e-stories.svg', modulo:'Stories', exemplo:true,
    titulo:'Layout de story: zonas livres e leitura rápida', duracao:'6 min de leitura', arquivo:'escrita-stories.html',
    resumo:'Onde colocar texto, o que deixar livre e como repetir um modelo.' },

  /* ---------- Capas e destaques ---------- */
  { id:'v-capas', tipo:'video', thumb:'img/thumb-v-capas.svg', modulo:'Capas e destaques', exemplo:true,
    titulo:'Capas de destaques que combinam entre si', duracao:'6 min', ytId:'jNQXAC9IVRw',
    resumo:'Padronize ícones, cores e margens das capas dos destaques.',
    topicos:['Um ícone simples por assunto','Margem de segurança no recorte redondo','Cores da paleta, sem exceções'] }
];
