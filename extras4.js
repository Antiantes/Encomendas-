/* Fase 5: convites com pontos e botões de copiar dados de pagamento */
try{var rm=location.search.match(/[?&]ref=([A-Za-z0-9]+)/);if(rm)localStorage.setItem('ref',rm[1].toUpperCase())}catch(e){}
var _su=sb.auth.signUp.bind(sb.auth);sb.auth.signUp=function(o){try{var r=localStorage.getItem('ref');if(r){o.options=o.options||{};o.options.data=o.options.data||{};o.options.data.ref=r}}catch(e){}return _su(o)};
var RF={code:'',points:0,invited:[]},RFL=false;
async function loadRef(){RFL=true;var r=await sb.rpc('referral_summary');if(r.data)RF=r.data;render()}
function exCopy(t){var ok=function(){toast('Copiado.')};if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,function(){exCopy2(t);ok()})}else{exCopy2(t);ok()}}
function exCopy2(t){var a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove()}
function exLink(){return location.origin+location.pathname+'?ref='+RF.code}
function exInvite(){var t='Conheça o Encomendas: peça produtos e serviços e receba em casa. Crie a sua conta pelo meu convite:',u=exLink();if(navigator.share){navigator.share({title:'Encomendas',text:t,url:u}).catch(function(){})}else window.open('https://wa.me/?text='+encodeURIComponent(t+' '+u),'_blank')}
var _pv4=profV;profV=function(){var h=_pv4(),i=h.lastIndexOf('<button class="btn g" onclick="logout()">');
  var c='<div class="card"><b>Convide amigos e ganhe pontos</b><p class="sm">Você ganha 1 ponto quando um amigo convidado concluir uma compra de pelo menos 10.000 Kz.</p>'+(RF.code?'<div class="code" style="font-size:22px">'+esc(RF.code)+'</div>':'')+kv('Os seus pontos','<b>'+(RF.points||0)+'</b>')+kv('Amigos convidados',(RF.invited||[]).length)+'<button class="btn" onclick="exInvite()">Convidar amigos</button><button class="btn g" onclick="exCopy(exLink())">Copiar link do convite</button>'
   +(RF.invited||[]).map(function(x){return kv(esc(x.name),x.awarded?'ponto ganho ✓':'aguarda a 1.ª compra')}).join('')+'</div>';
  return i<0?h+c:h.slice(0,i)+c+h.slice(i)};
var _go4=go;go=function(v){if(v==='prof')RFL=false;_go4(v)};
var _boot4=boot;boot=async function(){await _boot4();await loadRef()};
function payFix(){if(!PAY.some(function(p){return p[0]==='Titular da conta'}))PAY.push(['Titular da conta','a definir'])}
payFix();var _ls4=loadSettings;loadSettings=async function(){await _ls4();payFix()};
exPaySave=async function(){var v=PAY.map(function(p,i){return [p[0],gv('py'+i).trim()||'a definir']}),r=await sb.from('settings').upsert({key:'pay',value:v});if(r.error)return toast(r.error.message,1);PAY=v;toast('Dados de pagamento guardados.')};
var _r4=render;render=function(){_r4();
  if(S.v==='prof'&&S.me&&!RFL)loadRef();
  document.querySelectorAll('.kv').forEach(function(row){var a=row.children[0],b=row.children[1];if(!a||!b||row.querySelector('.cp'))return;var t=b.textContent;
    if(PAY.some(function(p){return p[0]===a.textContent&&p[1]===t})&&t!=='a definir'){var x=document.createElement('button');x.className='lnk cp';x.textContent='Copiar';x.style.marginLeft='8px';x.onclick=function(){exCopy(t)};b.appendChild(x)}})};
var _lk=window.exPaySave;window.exPaySave=async function(){if(BUSY)return;BUSY=true;document.body.classList.add('busy');try{return await _lk.apply(this,arguments)}finally{BUSY=false;document.body.classList.remove('busy')}};
