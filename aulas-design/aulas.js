/* ============================================================
   CADASTRO DO CURSO. Tudo que aparece na área de membros sai daqui.
   (As aulas e os vídeos são de exemplo: troque pelos reais.)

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
  nome: 'Design Visionário',
  descricao: 'Curso da comunidade Design Visionário: perfil, cores e fontes, feed e o processo de criação da etapa Design por Bíblia Clash, com videoaulas e aulas escritas.'
};

/* MÓDULOS (6). etapa = agrupa módulos sob um título (ex.: a etapa Design por Bíblia Clash). desc = descrição que aparece dentro do módulo aberto. */
window.MODULOS = [
  { nome: 'Criando seu perfil', desc: '' },
  { nome: 'Cores e fontes',     desc: '' },
  { nome: 'Feed',               desc: '' },
  { nome: 'Construção da mensagem', etapa: 'Design por Bíblia Clash', desc: 'Definição do tema, pesquisa e escolha da referência bíblica, interpretação do versículo e desenvolvimento da frase principal.' },
  { nome: 'Preparação visual', etapa: 'Design por Bíblia Clash', desc: 'Seleção da referência visual (anime, filme, jogo ou personagem) e aprimoramento da imagem: resolução, iluminação, cores, nitidez e enquadramento.' },
  { nome: 'Aplicação prática — Design', etapa: 'Design por Bíblia Clash', desc: 'Desenvolvimento da arte, composição dos elementos, aplicação da tipografia, organização do texto bíblico e identidade visual da Bíblia Clash.' }
];

/* TRILHAS: os 3 pôsteres do carrossel (capas do Lucas). Cada um abre o módulo indicado em modulo. */
window.TRILHAS = [
  { titulo: 'Criando seu perfil', modulo: 'Criando seu perfil', img: 'img/trilha-criando-perfil.webp' },
  { titulo: 'Cores e fontes',     modulo: 'Cores e fontes',     img: 'img/trilha-cores-e-fontes.webp' },
  { titulo: 'Feed',               modulo: 'Feed',               img: 'img/trilha-feed.webp' }
];

/* duracao: deixe '' para não mostrar. Todas as aulas abaixo são de exemplo (exemplo:true). */
window.AULAS = [
  /* ---------- Criando seu perfil ---------- */
  { id:'v-perfil-bio', tipo:'video', thumb:'img/thumb-v-perfil-bio.svg', modulo:'Criando seu perfil', exemplo:true,
    titulo:'Bio do perfil', duracao:'', ytId:'jNQXAC9IVRw', resumo:'', topicos:[] },
  { id:'v-perfil-foto', tipo:'video', thumb:'img/thumb-v-perfil-foto.svg', modulo:'Criando seu perfil', exemplo:true,
    titulo:'Foto de perfil', duracao:'', ytId:'jNQXAC9IVRw', resumo:'', topicos:[] },
  { id:'v-perfil-destaques', tipo:'video', thumb:'img/thumb-v-perfil-destaques.svg', modulo:'Criando seu perfil', exemplo:true,
    titulo:'Destaques', duracao:'', ytId:'jNQXAC9IVRw', resumo:'', topicos:[] },

  /* ---------- Cores e fontes ---------- */
  { id:'v-cores-paleta', tipo:'video', thumb:'img/thumb-v-cores-paleta.svg', modulo:'Cores e fontes', exemplo:true,
    titulo:'Paleta de cores', duracao:'', ytId:'jNQXAC9IVRw', resumo:'', topicos:[] },
  { id:'e-paleta', tipo:'escrita', thumb:'img/thumb-e-paleta.svg', modulo:'Cores e fontes', exemplo:true,
    titulo:'Paleta de cores para o seu perfil', duracao:'', arquivo:'escrita-paleta.html', resumo:'Como montar três papéis de cor e testar o contraste do texto.' },
  { id:'v-cores-tipografia', tipo:'video', thumb:'img/thumb-v-cores-tipografia.svg', modulo:'Cores e fontes', exemplo:true,
    titulo:'Tipografia', duracao:'', ytId:'jNQXAC9IVRw', resumo:'', topicos:[] },

  /* ---------- Feed ---------- */
  { id:'v-feed-organizacao', tipo:'video', thumb:'img/thumb-v-feed-organizacao.svg', modulo:'Feed', exemplo:true,
    titulo:'Organização do feed', duracao:'', ytId:'jNQXAC9IVRw', resumo:'', topicos:[] },
  { id:'v-feed-consistencia', tipo:'video', thumb:'img/thumb-v-feed-consistencia.svg', modulo:'Feed', exemplo:true,
    titulo:'Consistência visual', duracao:'', ytId:'jNQXAC9IVRw', resumo:'', topicos:[] },

  /* ---------- Construção da mensagem ---------- */
  { id:'v-msg-tema', tipo:'video', thumb:'img/thumb-v-msg-tema.svg', modulo:'Construção da mensagem', exemplo:true,
    titulo:'Definição do tema', duracao:'', ytId:'jNQXAC9IVRw', resumo:'', topicos:[] },
  { id:'v-msg-referencia', tipo:'video', thumb:'img/thumb-v-msg-referencia.svg', modulo:'Construção da mensagem', exemplo:true,
    titulo:'Pesquisa e escolha da referência bíblica', duracao:'', ytId:'jNQXAC9IVRw', resumo:'', topicos:[] },
  { id:'v-msg-versiculo', tipo:'video', thumb:'img/thumb-v-msg-versiculo.svg', modulo:'Construção da mensagem', exemplo:true,
    titulo:'Interpretação do versículo', duracao:'', ytId:'jNQXAC9IVRw', resumo:'', topicos:[] },
  { id:'v-msg-frase', tipo:'video', thumb:'img/thumb-v-msg-frase.svg', modulo:'Construção da mensagem', exemplo:true,
    titulo:'Desenvolvimento da frase principal', duracao:'', ytId:'jNQXAC9IVRw', resumo:'', topicos:[] },

  /* ---------- Preparação visual ---------- */
  { id:'v-vis-referencia', tipo:'video', thumb:'img/thumb-v-vis-referencia.svg', modulo:'Preparação visual', exemplo:true,
    titulo:'Seleção da referência visual', duracao:'', ytId:'jNQXAC9IVRw', resumo:'', topicos:[] },
  { id:'v-vis-resolucao', tipo:'video', thumb:'img/thumb-v-vis-resolucao.svg', modulo:'Preparação visual', exemplo:true,
    titulo:'Aprimoramento da imagem: resolução e nitidez', duracao:'', ytId:'jNQXAC9IVRw', resumo:'', topicos:[] },
  { id:'v-vis-iluminacao', tipo:'video', thumb:'img/thumb-v-vis-iluminacao.svg', modulo:'Preparação visual', exemplo:true,
    titulo:'Aprimoramento da imagem: iluminação e cores', duracao:'', ytId:'jNQXAC9IVRw', resumo:'', topicos:[] },
  { id:'v-vis-enquadramento', tipo:'video', thumb:'img/thumb-v-vis-enquadramento.svg', modulo:'Preparação visual', exemplo:true,
    titulo:'Aprimoramento da imagem: enquadramento', duracao:'', ytId:'jNQXAC9IVRw', resumo:'', topicos:[] },

  /* ---------- Aplicação prática — Design ---------- */
  { id:'v-art-desenvolvimento', tipo:'video', thumb:'img/thumb-v-art-desenvolvimento.svg', modulo:'Aplicação prática — Design', exemplo:true,
    titulo:'Desenvolvimento da arte', duracao:'', ytId:'jNQXAC9IVRw', resumo:'', topicos:[] },
  { id:'v-art-composicao', tipo:'video', thumb:'img/thumb-v-art-composicao.svg', modulo:'Aplicação prática — Design', exemplo:true,
    titulo:'Composição dos elementos', duracao:'', ytId:'jNQXAC9IVRw', resumo:'', topicos:[] },
  { id:'v-art-tipografia', tipo:'video', thumb:'img/thumb-v-art-tipografia.svg', modulo:'Aplicação prática — Design', exemplo:true,
    titulo:'Aplicação da tipografia', duracao:'', ytId:'jNQXAC9IVRw', resumo:'', topicos:[] },
  { id:'e-hierarquia', tipo:'escrita', thumb:'img/thumb-e-hierarquia.svg', modulo:'Aplicação prática — Design', exemplo:true,
    titulo:'Hierarquia visual na arte', duracao:'', arquivo:'escrita-hierarquia.html', resumo:'Passo a passo para o olhar saber por onde começar.' },
  { id:'v-art-texto-biblico', tipo:'video', thumb:'img/thumb-v-art-texto-biblico.svg', modulo:'Aplicação prática — Design', exemplo:true,
    titulo:'Organização do texto bíblico', duracao:'', ytId:'jNQXAC9IVRw', resumo:'', topicos:[] },
  { id:'v-art-identidade', tipo:'video', thumb:'img/thumb-v-art-identidade.svg', modulo:'Aplicação prática — Design', exemplo:true,
    titulo:'Identidade visual da Bíblia Clash', duracao:'', ytId:'jNQXAC9IVRw', resumo:'', topicos:[] }
];
