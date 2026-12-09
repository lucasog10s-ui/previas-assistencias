(function(){
var A0=window.AULAS||[],M=window.MODULOS||[],T=window.TRILHAS||[],C=window.CURSO||{};
var $=function(s,c){return(c||document).querySelector(s)};
var page=document.body.getAttribute('data-page');
var KD='ead_concluidas',KU='ead_ultima';
/* ordem global: por módulo, depois a ordem da lista */
var A=[];M.forEach(function(m){A0.forEach(function(a){if(a.modulo===m.nome)A.push(a)})});
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function get(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function done(){return get(KD,[])}
function isDone(id){return done().indexOf(id)>-1}
function toggle(id){var d=done(),i=d.indexOf(id);if(i<0)d.push(id);else d.splice(i,1);put(KD,d);return i<0}
function url(a){return a.tipo==='video'?'video.html?id='+encodeURIComponent(a.id):a.arquivo}
function thumb(a){return a.thumb||'img/thumb-'+a.id+'.svg'}
function byId(id){for(var i=0;i<A.length;i++)if(A[i].id===id)return A[i]}
var I={
 play:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z"/></svg>',
 doc:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
 chk:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16 10"/></svg>'
};
function row(a){
  var ok=isDone(a.id),v=a.tipo==='video';
  return '<a class="row'+(ok?' ok':'')+'" href="'+esc(url(a))+'"><span class="th"><img src="'+esc(thumb(a))+'" alt="" width="640" height="360" loading="lazy">'+(a.duracao?'<span class="dur">'+esc(a.duracao.replace(' de leitura',''))+'</span>':'')+'</span><span class="rt"><span class="kind">'+(v?I.play+'Videoaula':I.doc+'Aula escrita')+'</span><span class="rtitle">'+esc(a.titulo)+'</span><span class="rmeta">'+(a.exemplo?'Exemplo · ':'')+(ok?'Concluída':'Não concluída')+'</span></span><span class="chk">'+I.chk+'</span></a>';
}
function pct(){return A.length?Math.round(done().filter(byId).length/A.length*100):0}
function paintProgress(){
  var n=done().filter(byId).length,el=$('#pg');
  if(el)el.innerHTML='<p>'+n+'/'+A.length+' conteúdos · '+pct()+'%</p><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+A.length+'" aria-valuenow="'+n+'" aria-label="Progresso no curso"><i style="width:'+pct()+'%"></i></div>';
}
function nextTarget(){
  var u=byId(get(KU,'')),d=done();
  if(u&&d.indexOf(u.id)<0)return u;
  for(var i=0;i<A.length;i++)if(d.indexOf(A[i].id)<0)return A[i];
  return null;
}
/* efeitos de entrada: reveal dos pôsteres das trilhas (observa o trilho, que é o pai)
   e rv-mask das ilustrações (observa o pai, porque um elemento totalmente recortado não dispara o IntersectionObserver) */
function fxReveals(){
  var items=[].slice.call(document.querySelectorAll('.rv,.rv-mask'));
  if(!items.length)return;
  var show=function(e){e.classList.add('in')};
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce||!('IntersectionObserver' in window)){items.forEach(show);return}
  var parents=new Map();
  items.forEach(function(e){var p=e.parentElement;if(!parents.has(p))parents.set(p,[]);parents.get(p).push(e)});
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){(parents.get(en.target)||[]).forEach(show);io.unobserve(en.target)}})},{threshold:0,rootMargin:'0px 0px -4% 0px'});
  parents.forEach(function(v,p){io.observe(p)});
  setTimeout(function(){parents.forEach(function(v,p){var r=p.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)v.forEach(show)})},150);
}
/* ---------- home ---------- */
function home(){
  var ds=$('#desc');ds.textContent=C.descricao;
  var mb=$('#more');
  mb.addEventListener('click',function(){var c=ds.classList.toggle('clamp');mb.textContent=c?'ler mais':'ler menos';mb.setAttribute('aria-expanded',String(!c))});
  var rail=$('#rail');
  rail.innerHTML=T.map(function(t){
    var i=M.map(function(m){return m.nome}).indexOf(t.modulo),n=A.filter(function(a){return a.modulo===t.modulo}).length;
    return '<a class="poster rv d'+Math.min(i,5)+'" href="#mod-'+i+'" data-i="'+i+'" aria-label="Trilha '+esc(t.titulo)+', '+n+' conteúdos"><img src="'+esc(t.img)+'" alt="'+esc(t.titulo)+'" width="600" height="750" loading="lazy"><span class="pc">'+n+' conteúdos</span></a>';
  }).join('');
  rail.addEventListener('click',function(e){var p=e.target.closest('.poster');if(!p)return;e.preventDefault();openMod(+p.getAttribute('data-i'),true)});
  /* abas */
  document.querySelectorAll('.tab').forEach(function(b){b.addEventListener('click',function(){
    var open=b.getAttribute('aria-expanded')==='true';
    document.querySelectorAll('.tab').forEach(function(x){x.setAttribute('aria-expanded','false');$('#'+x.getAttribute('aria-controls')).hidden=true});
    if(!open){b.setAttribute('aria-expanded','true');$('#'+b.getAttribute('aria-controls')).hidden=false}
  })});
  /* lista */
  var f={tipo:'',q:''},openSet={};
  var list=$('#lista'),cnt=$('#count');
  function norm(s){return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
  function match(a){
    if(f.tipo==='video'&&a.tipo!=='video')return false;
    if(f.tipo==='escrita'&&a.tipo!=='escrita')return false;
    if(f.tipo==='ok'&&!isDone(a.id))return false;
    if(f.q&&norm(a.titulo+' '+a.resumo+' '+a.modulo).indexOf(f.q)<0)return false;
    return true;
  }
  function draw(){
    var filtering=!!(f.tipo||f.q),shown=0,html='',lastEt='';
    M.forEach(function(m,i){
      var all=A.filter(function(a){return a.modulo===m.nome}),l=all.filter(match);
      if(!l.length)return;shown+=l.length;
      var n=all.filter(function(a){return isDone(a.id)}).length,op=filtering||openSet[i];
      if(m.etapa&&m.etapa!==lastEt){html+='<div class="etapa"><span>Etapa do curso · colaboração</span><b>'+esc(m.etapa)+'</b><small>Processo de criação e publicação</small></div>'}lastEt=m.etapa||'';
      html+='<section class="acc" id="mod-'+i+'"><h3><button type="button" aria-expanded="'+op+'" aria-controls="pn-'+i+'" data-i="'+i+'"><span class="mt"><b>'+esc(m.nome)+'</b><small>'+n+'/'+all.length+' aulas concluídas</small></span><svg class="chev" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button></h3><div class="rows" id="pn-'+i+'"'+(op?'':' hidden')+'>'+(m.desc?'<p class="mdesc">'+esc(m.desc)+'</p>':'')+l.map(row).join('')+'</div></section>';
    });
    list.innerHTML=html||'<div class="empty">Nenhum conteúdo encontrado. Tente outro filtro ou outra palavra.</div>';
    cnt.textContent=shown+(shown===1?' conteúdo':' conteúdos');
    document.querySelectorAll('#filtros .chip').forEach(function(c){c.setAttribute('aria-pressed',String((c.getAttribute('data-t')||'')===f.tipo))});
    paintProgress();paintCta();
  }
  list.addEventListener('click',function(e){
    var b=e.target.closest('.acc>h3>button');if(!b)return;var i=+b.getAttribute('data-i'),x=b.getAttribute('aria-expanded')!=='true';
    openSet[i]=x;b.setAttribute('aria-expanded',String(x));$('#pn-'+i).hidden=!x;
  });
  $('#filtros').addEventListener('click',function(e){var c=e.target.closest('.chip');if(!c)return;f.tipo=c.getAttribute('data-t')||'';draw()});
  $('#busca').addEventListener('input',function(){f.q=norm(this.value.trim());draw()});
  function openMod(i,scroll){
    f.tipo='';f.q='';$('#busca').value='';openSet[i]=true;draw();
    var s=$('#mod-'+i);if(s&&scroll){s.scrollIntoView({block:'start'});var b=$('button',s);if(b)b.focus({preventScroll:true})}
  }
  function paintCta(){
    var t=nextTarget(),c=$('#cta'),n=$('#proximo'),started=done().length>0||!!get(KU,'');
    if(!t){c.textContent='Curso concluído · rever do começo';c.href=url(A[0]);n.innerHTML='<span class="sub">Você concluiu todos os conteúdos de exemplo.</span>';return}
    c.textContent=started?'Continue de onde parou':'Começar o curso';c.href=url(t);
    n.innerHTML='<span class="sub">Sugestão com base no seu progresso</span>'+row(t);
  }
  draw();
  if(location.hash.indexOf('#mod-')===0)openMod(+location.hash.slice(5),true);
}
/* ---------- aula: anterior/próxima, concluir ---------- */
function aula(a){
  put(KU,a.id);
  var i=A.indexOf(a),p=A[i-1],n=A[i+1],el=$('#navaula');
  if(el)el.innerHTML=(p?'<a href="'+esc(url(p))+'"><small>← Anterior</small>'+esc(p.titulo)+'</a>':'<span></span>')+(n?'<a class="nx" href="'+esc(url(n))+'"><small>Próxima →</small>'+esc(n.titulo)+'</a>':'');
  var ac=$('#acoes');
  if(ac){
    var b=document.createElement('button');b.type='button';
    function set(){var ok=isDone(a.id);b.setAttribute('aria-pressed',String(ok));b.className='btn full'+(ok?' done':'');b.textContent=ok?'Aula concluída ✓ (toque para desmarcar)':'Marcar como concluída'}
    b.addEventListener('click',function(){toggle(a.id);set()});set();ac.appendChild(b);
  }
}
/* ---------- vídeo ---------- */
function video(){
  var id=new URLSearchParams(location.search).get('id'),a=byId(id),box=$('#conteudo');
  if(!a||a.tipo!=='video'){box.innerHTML='<div class="empty">Não encontramos essa videoaula. <a href="index.html">Voltar aos conteúdos</a></div>';return}
  document.title=a.titulo+' · Estúdio de Design (nome de exemplo)';
  var tops=(a.topicos||[]).map(function(t){return'<li>'+esc(t)+'</li>'}).join('');
  box.innerHTML='<div class="tags"><span class="tag">'+esc(a.modulo)+'</span>'+(a.exemplo?'<span class="tag ex">Vídeo de exemplo</span>':'')+'</div><h1>'+esc(a.titulo)+'</h1><p class="meta">Videoaula · '+esc(a.duracao)+'</p>'
   +'<div class="player mask-open" id="player"><button class="facade" type="button" aria-label="Reproduzir vídeo: '+esc(a.titulo)+'"><img src="'+esc(thumb(a))+'" alt="" width="640" height="360"><span class="big">'+I.play.replace('width="16" height="16"','width="32" height="32"')+'</span></button></div>'
   +(a.exemplo?'<p class="note">Vídeo de exemplo: este player mostra um vídeo qualquer do YouTube só para testar. Troque o código em aulas.js pelo vídeo real da aula.</p>':'')
   +'<div class="prose">'+(a.resumo?'<p>'+esc(a.resumo)+'</p>':'')+(tops?'<h2>Nesta aula</h2><ul>'+tops+'</ul>':'')+'</div><div class="actions" id="acoes"></div><nav class="pn" id="navaula" aria-label="Navegação entre aulas"></nav>';
  var f=$('.facade'),pl=$('#player');
  f.addEventListener('click',function(){
    var i=document.createElement('iframe');
    i.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(a.ytId)+'?autoplay=1&rel=0';
    i.title=a.titulo;i.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    i.setAttribute('allowfullscreen','');i.referrerPolicy='strict-origin-when-cross-origin';
    pl.innerHTML='';pl.appendChild(i);i.focus();
  });
  aula(a);
}
if(page==='home')home();
else if(page==='video')video();
else if(page==='escrita'){var a=byId(document.body.getAttribute('data-aula'));if(a)aula(a)}
fxReveals();
})();
