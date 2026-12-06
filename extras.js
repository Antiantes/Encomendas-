/* Fase 2: curtidas, guardar, comentários, foto melhorada e dados de pagamento editáveis */
var ST={},EX={},MYL={l:[],s:[]},EXR=null,EXD='';
async function loadStats(){var r=(await sb.from('product_stats').select('*')).data||[];ST={};r.forEach(function(x){ST[x.product_id]=x})}
async function loadMine(){if(!S.me){MYL={l:[],s:[]};return}var a=(await sb.from('product_likes').select('product_id')).data||[],b=(await sb.from('product_saves').select('product_id')).data||[];MYL={l:a.map(function(x){return x.product_id}),s:b.map(function(x){return x.product_id})}}
async function loadSettings(){var r=await sb.from('settings').select('*').eq('key','pay').maybeSingle();if(r.data&&r.data.value&&r.data.value.length)PAY=r.data.value}
var _pcard=pcard;pcard=function(p){var h=_pcard(p),s=ST[p.id]||{likes:0,comments:0},i=h.lastIndexOf('</div></div>');return h.slice(0,i)+'<div class="sm" style="margin:4px 0 0">♥ '+s.likes+' · 💬 '+s.comments+'</div>'+h.slice(i)};
var _prod=prod;prod=function(){return _prod()+'<div id="ex"></div>'};
var _profV=profV;profV=function(){var h=_profV();if(!isAdm())return h;return h+'<div class="card"><b>Dados de pagamento (visíveis aos clientes)</b>'+PAY.map(function(p,i){return '<input id="py'+i+'" placeholder="'+p[0]+'" value="'+esc(p[1]==='a definir'?'':p[1])+'">'}).join('')+'<button class="btn" onclick="exPaySave()">Guardar dados de pagamento</button></div>'};
async function exPaySave(){var v=[['IBAN',gv('py0').trim()||'a definir'],['Multicaixa Express',gv('py1').trim()||'a definir'],['PayPay',gv('py2').trim()||'a definir']];var r=await sb.from('settings').upsert({key:'pay',value:v});if(r.error)return toast(r.error.message,1);PAY=v;toast('Dados de pagamento guardados.')}
var _render=render;render=function(){_render();if(S.v==='prod'){var p=S.prods.filter(function(x){return x.id===S.sel})[0];if(p){if(EX[p.id])exShow(p);else exLoad(p.id)}}};
var _boot=boot;boot=async function(){await _boot();await Promise.all([loadStats(),loadMine(),loadSettings()]);render()};
async function exLoad(pid){var cs=(await sb.from('comments').select('*').eq('product_id',pid).order('created_at')).data||[],ids=cs.map(function(x){return x.id}),us=[],nm={},ls={},my=[];
  cs.forEach(function(c){if(us.indexOf(c.user_id)<0)us.push(c.user_id)});
  if(us.length)((await sb.from('public_profiles').select('*').in('id',us)).data||[]).forEach(function(u){nm[u.id]=u.name});
  if(ids.length){((await sb.from('comment_stats').select('*').in('comment_id',ids)).data||[]).forEach(function(x){ls[x.comment_id]=x.likes});if(S.me)my=((await sb.from('comment_likes').select('comment_id')).data||[]).map(function(x){return x.comment_id})}
  EX[pid]={cs:cs,nm:nm,ls:ls,my:my};var p=S.prods.filter(function(x){return x.id===pid})[0];if(p&&S.v==='prod'&&S.sel===pid)exShow(p)}
function exCm(c,E,pid,lvl){var mine=S.me&&c.user_id===S.me.id,l=E.ls[c.id]||0,lk=E.my.indexOf(c.id)>-1;
  return '<div class="card" style="margin-left:'+(lvl?18:0)+'px"><div class="sm" style="margin:0"><b>'+esc(E.nm[c.user_id]||'Cliente')+'</b> · '+new Date(c.created_at).toLocaleDateString('pt-PT')+(c.hidden?' · oculto':'')+'</div><p style="margin:6px 0">'+esc(c.body)+'</p><div style="display:flex;flex-wrap:wrap;gap:14px;font-size:13px">'
   +'<a href="#" onclick="exCL(\''+c.id+'\',\''+pid+'\');return false">'+(lk?'♥':'♡')+' '+l+'</a>'+(lvl?'':'<a href="#" onclick="exRp(\''+c.id+'\');return false">Responder</a>')+(mine?'':'<a href="#" onclick="exRep(\''+c.id+'\');return false">Denunciar</a>')
   +((mine||isAdm())?'<a href="#" onclick="exDel(\''+c.id+'\',\''+pid+'\');return false">Apagar</a>':'')+(isAdm()&&!c.hidden?'<a href="#" onclick="exHide(\''+c.id+'\',\''+pid+'\');return false">Ocultar</a>':'')+(isAdm()&&!mine?'<a href="#" onclick="exBlock(\''+c.user_id+'\');return false">Bloquear</a>':'')+'</div></div>'}
function exShow(p){var e=document.getElementById('ex'),E=EX[p.id];if(!e||!E)return;var s=ST[p.id]||{likes:0,comments:0},lk=MYL.l.indexOf(p.id)>-1,sv=MYL.s.indexOf(p.id)>-1,roots=E.cs.filter(function(c){return !c.parent_id}),h='';
  h+='<div class="two" style="margin-top:12px"><button class="btn g" onclick="exLike(\''+p.id+'\')">'+(lk?'♥':'♡')+' Curtir ('+s.likes+')</button><button class="btn g" onclick="exSave(\''+p.id+'\')">'+(sv?'Guardado':'Guardar')+'</button></div><h2 style="margin-top:14px">Comentários ('+s.comments+')</h2>';
  if(!S.me)h+='<p class="sm">Entre na sua conta para comentar.</p>';
  else if(S.me.can_comment===false)h+='<p class="sm">Você não pode comentar neste momento.</p>';
  else{var rc=EXR&&E.cs.filter(function(c){return c.id===EXR})[0];h+=(rc?'<p class="sm">Respondendo a '+esc(E.nm[rc.user_id]||'Cliente')+' · <a href="#" onclick="EXR=null;exShow(S.prods.filter(function(x){return x.id===S.sel})[0]);return false">cancelar</a></p>':'')+'<textarea id="exc" rows="2" maxlength="500" placeholder="Escreva um comentário" oninput="EXD=this.value">'+esc(EXD)+'</textarea><button class="btn" onclick="exPost(\''+p.id+'\')">Comentar</button>'}
  roots.forEach(function(c){h+=exCm(c,E,p.id,0);E.cs.filter(function(r){return r.parent_id===c.id}).forEach(function(r){h+=exCm(r,E,p.id,1)})});
  e.innerHTML=h}
function exNeed(){if(S.me)return true;go('acct');return false}
async function exLike(pid){if(!exNeed())return;var on=MYL.l.indexOf(pid)>-1,r=on?await sb.from('product_likes').delete().eq('product_id',pid).eq('user_id',S.me.id):await sb.from('product_likes').insert({product_id:pid,user_id:S.me.id});if(r.error)return toast(r.error.message,1);
  MYL.l=on?MYL.l.filter(function(x){return x!==pid}):MYL.l.concat(pid);ST[pid]=ST[pid]||{likes:0,comments:0};ST[pid].likes+=on?-1:1;exShow(S.prods.filter(function(x){return x.id===pid})[0])}
async function exSave(pid){if(!exNeed())return;var on=MYL.s.indexOf(pid)>-1,r=on?await sb.from('product_saves').delete().eq('product_id',pid).eq('user_id',S.me.id):await sb.from('product_saves').insert({product_id:pid,user_id:S.me.id});if(r.error)return toast(r.error.message,1);
  MYL.s=on?MYL.s.filter(function(x){return x!==pid}):MYL.s.concat(pid);exShow(S.prods.filter(function(x){return x.id===pid})[0])}
async function exPost(pid){var b=gv('exc').trim();if(!b)return toast('Escreva o comentário.',1);var r=await sb.from('comments').insert({product_id:pid,user_id:S.me.id,parent_id:EXR,body:b});if(r.error)return toast(r.error.message,1);EXD='';EXR=null;await exRefresh(pid)}
async function exRefresh(pid){delete EX[pid];await loadStats();await exLoad(pid)}
function exRp(id){EXR=id;exShow(S.prods.filter(function(x){return x.id===S.sel})[0])}
async function exCL(cid,pid){if(!exNeed())return;var E=EX[pid],on=E.my.indexOf(cid)>-1,r=on?await sb.from('comment_likes').delete().eq('comment_id',cid).eq('user_id',S.me.id):await sb.from('comment_likes').insert({comment_id:cid,user_id:S.me.id});if(r.error)return toast(r.error.message,1);
  E.my=on?E.my.filter(function(x){return x!==cid}):E.my.concat(cid);E.ls[cid]=(E.ls[cid]||0)+(on?-1:1);exShow(S.prods.filter(function(x){return x.id===pid})[0])}
async function exRep(cid){if(!exNeed())return;var m=prompt('Motivo da denúncia (opcional):');if(m===null)return;var r=await sb.from('comment_reports').insert({comment_id:cid,user_id:S.me.id,reason:m||null});toast(r.error?'Você já denunciou este comentário.':'Denúncia enviada.',!!r.error)}
async function exDel(cid,pid){if(!confirm('Apagar este comentário?'))return;var r=await sb.from('comments').delete().eq('id',cid);if(r.error)return toast(r.error.message,1);await exRefresh(pid)}
async function exHide(cid,pid){var r=await sb.from('comments').update({hidden:true}).eq('id',cid);if(r.error)return toast(r.error.message,1);await exRefresh(pid)}
async function exBlock(uid){if(!confirm('Impedir este utilizador de comentar?'))return;var r=await sb.rpc('set_can_comment',{p_user:uid,p_value:false});toast(r.error?r.error.message:'Utilizador bloqueado nos comentários.',!!r.error)}
// foto melhorada nos anúncios (luz, cor e nitidez automáticas)
function exEnh(c){var x=c.getContext('2d'),id=x.getImageData(0,0,c.width,c.height),d=id.data,n=d.length,hs=new Uint32Array(256),t=n/4,lo=0,hi=255,a=0,i,ch;
  for(i=0;i<n;i+=4)hs[(d[i]*.299+d[i+1]*.587+d[i+2]*.114)|0]++;while(lo<254&&a+hs[lo]<t*.01){a+=hs[lo];lo++}a=0;while(hi>1&&a+hs[hi]<t*.01){a+=hs[hi];hi--}if(hi-lo<40){lo=0;hi=255}
  var sc=255/(hi-lo);for(i=0;i<n;i+=4){var R=(d[i]-lo)*sc,G=(d[i+1]-lo)*sc,B=(d[i+2]-lo)*sc,y=R*.299+G*.587+B*.114;d[i]=y+(R-y)*1.12;d[i+1]=y+(G-y)*1.12;d[i+2]=y+(B-y)*1.12}
  var s=new Uint8ClampedArray(d),W=c.width*4;for(var yy=1;yy<c.height-1;yy++)for(var xx=1;xx<c.width-1;xx++){i=yy*W+xx*4;for(ch=0;ch<3;ch++){var q=s[i+ch],e=q*5-s[i+ch-4]-s[i+ch+4]-s[i+ch-W]-s[i+ch+W];d[i+ch]=q+.45*(e-q)}}
  x.putImageData(id,0,0)}
function exShrink(f,max){return new Promise(function(ok,no){var r=new FileReader();r.onload=function(){var i=new Image();i.onload=function(){var s=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*s);c.height=Math.round(i.height*s);c.getContext('2d').drawImage(i,0,0,c.width,c.height);exEnh(c);c.toBlob(function(b){b?ok(b):no(new Error('Imagem inválida'))},'image/jpeg',.85)};i.onerror=function(){no(new Error('Escolha uma imagem válida'))};i.src=r.result};r.readAsDataURL(f)})}
var _up=up;up=async function(b,f,path,max){if(b!=='media')return _up(b,f,path,max);var blob=await exShrink(f,max),r=await sb.storage.from(b).upload(path,blob,{contentType:'image/jpeg'});if(r.error)throw r.error;return sb.storage.from(b).getPublicUrl(path).data.publicUrl};
Promise.all([loadStats(),loadSettings()]).then(function(){render()});
