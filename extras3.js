/* Fase 4: pedido personalizado */
var CU=[],CUL=false,CF={},CL={enviado:'A aguardar proposta',proposta:'Proposta recebida',aceite:'Aceite',recusado:'Recusado',cancelado:'Cancelado'},CFS=[['b','Marca'],['m','Modelo'],['y','Ano'],['c','Cor'],['z','Tamanho ou medidas']];
function cgrab(){['d','b','m','y','c','z','a'].forEach(function(k){var e=document.getElementById('cf'+k);if(e)CF[k]=e.value});var s=document.getElementById('cfk');if(s)CF.k=s.value}
function custV(){
  if(!S.me)return '<h1>Pedido personalizado</h1><p class="sm">Entre na sua conta para fazer um pedido.</p><button class="btn" onclick="go(\'acct\')">Entrar</button>';
  var c=CF.k||'cal';
  return '<button class="back" onclick="go(\'feed\')">← Voltar</button><h1>Pedido personalizado</h1><p class="sm">Conte o que procura. A administração responde com preço, entrada e prazo, e você decide se aceita.</p><div class="card"><select id="cfk">'+CATS.filter(function(x){return x.id!=='ser'}).map(function(x){return '<option value="'+x.id+'"'+(c===x.id?' selected':'')+'>'+x.n+'</option>'}).join('')+'</select><textarea id="cfd" rows="3" placeholder="Descreva o que procura">'+esc(CF.d||'')+'</textarea>'
   +CFS.map(function(f){return '<input id="cf'+f[0]+'" placeholder="'+f[1]+'" value="'+esc(CF[f[0]]||'')+'">'}).join('')
   +'<input id="cfa" placeholder="Endereço de entrega" value="'+esc(CF.a||S.me.address||'')+'"><p class="sm">Fotos de referência (até 4)</p><input id="cff" type="file" accept="image/*" multiple><button class="btn" onclick="custSend()">Enviar pedido</button></div>'}
custSend=async function(){cgrab();var d=(CF.d||'').trim(),a=(CF.a||'').trim();if(d.length<5)return toast('Descreva o que procura.',1);if(a.length<4)return toast('Informe o endereço.',1);
  var fs=$('#cff').files,ph=[];try{for(var i=0;i<Math.min(fs.length,4);i++)ph.push(await up('proofs',fs[i],S.me.id+'/c_'+Date.now()+'_'+i+'.jpg',1000))}catch(e){return toast(e.message,1)}
  var det={};CFS.forEach(function(x){var v=(CF[x[0]]||'').trim();if(v)det[x[1]]=v});
  var r=await sb.rpc('create_custom',{p_category:CF.k||'cal',p_description:d,p_details:det,p_photos:ph,p_address:a});if(r.error)return toast(r.error.message,1);
  CF={};CUL=false;S.v='orders';S.role='cliente';render();toast('Pedido enviado. Aguarde a proposta da administração.')};
async function loadCust(){CUL=true;CU=(await sb.from('custom_requests').select('*').order('created_at',{ascending:false})).data||[];custPaint()}
function cuCard(c){var adm=S.role==='administrador',h='<div class="card"><div class="hd"><h2>Pedido personalizado</h2><span class="tag">'+CL[c.state]+'</span></div><p style="margin:8px 0">'+esc(c.description)+'</p>'+kv('Categoria',esc(cat(c.category).n))+Object.keys(c.details||{}).map(function(k){return kv(esc(k),esc(c.details[k]))}).join('');
  if(adm)h+=kv('Cliente',esc(c.client_name)+' · '+esc(c.client_contact))+kv('Endereço',esc(c.address||''));
  (c.photos||[]).forEach(function(p){h+='<img class="pf" alt="Foto de referência" data-p="'+esc(p)+'">'});
  if(c.price)h+=kv('Preço',kz(c.price))+kv('Entrada',kz(c.entry))+kv('Saldo na entrega',kz(c.price-c.entry))+kv('Prazo',c.delivery_hours+' horas');
  if(c.reason)h+=kv('Motivo',esc(c.reason));
  var B=function(a,t,g){return '<button class="btn '+(g?'g':'')+'" onclick="custAct(\''+c.id+'\',\''+a+'\')">'+t+'</button>'};
  if(adm&&c.state==='enviado')h+='<input id="cpp'+c.id+'" type="number" inputmode="numeric" placeholder="Preço final (Kz)"><input id="cpe'+c.id+'" type="number" inputmode="numeric" placeholder="Entrada (Kz)"><input id="cph'+c.id+'" type="number" inputmode="numeric" placeholder="Prazo de entrega (horas)">'+B('propose','Enviar proposta')+'<select id="cpr'+c.id+'"><option>Não conseguimos esse produto</option><option>Produto indisponível no mercado</option><option>Fora da nossa zona de entrega</option></select>'+B('refuse','Recusar pedido',1);
  if(!adm&&c.state==='proposta')h+=B('accept','Aceitar proposta')+B('cancel','Recusar proposta',1);
  if(!adm&&c.state==='enviado')h+=B('cancel','Cancelar pedido',1);
  return h+'</div>'}
function custPaint(){var e=$('#cu');if(!e)return;var l=CU.filter(function(c){return S.role==='administrador'||c.client_id===S.me.id});e.innerHTML=l.length?l.map(cuCard).join(''):'<div class="card sm">Ainda não há pedidos personalizados.</div>';
  e.querySelectorAll('img[data-p]').forEach(function(im){sb.storage.from('proofs').createSignedUrl(im.getAttribute('data-p'),600).then(function(r){if(r.data)im.src=r.data.signedUrl})})}
custAct=async function(id,a){var d={};if(a==='propose'){d={price:+gv('cpp'+id),entry:+gv('cpe'+id),hours:+gv('cph'+id)};if(!(d.price>0&&d.entry>0&&d.entry<=d.price&&d.hours>0))return toast('Preencha preço, entrada (não maior que o preço) e prazo.',1)}if(a==='refuse')d={reason:gv('cpr'+id)};
  var r=await sb.rpc('custom_action',{p_id:id,p_action:a,p_data:d});if(r.error)return toast(r.error.message,1);
  if(a==='accept'){await loadOrders(true);CUL=false;S.v='orders';S.role='cliente';render();return toast('Proposta aceite. Tem 1 hora para enviar o comprovativo da entrada.')}
  await loadCust();toast('Feito.')};
var _ov=ordersV;ordersV=function(){return _ov()+(S.role==='cliente'||S.role==='administrador'?'<h2 style="margin-top:22px">Pedidos personalizados</h2><div id="cu"></div>':'')};
var _f3=feed;feed=function(){if(S.v==='cust')return custV();var h=_f3();return S.v==='feed'?h+'<div class="card"><b>Não encontrou o que procura?</b><p class="sm">Envie fotos e detalhes e nós conseguimos para si.</p><button class="btn" onclick="S.cd=\'\';go(\'cust\')">Fazer um pedido personalizado</button></div>':h};
var _p3=prod;prod=function(){var h=_p3(),i=h.lastIndexOf('<div id="ex">');if(i<0)return h;var p=S.prods.filter(function(x){return x.id===S.sel})[0];return h.slice(0,i)+(p&&p.kind==='product'?'<button class="btn g" onclick="S.cd=\''+p.category+'\';go(\'cust\')">Pedido personalizado: quero algo parecido</button>':'')+h.slice(i)};
var _go3=go;go=function(v){if(v==='orders')CUL=false;if(v==='cust')CF=S.cd?{k:S.cd}:{};_go3(v)};
var _r3=render;render=function(){_r3();if(S.v==='orders'&&S.me){if(CUL)custPaint();else loadCust()}};
['custSend','custAct'].forEach(function(n){var f=window[n];window[n]=async function(){if(BUSY)return;BUSY=true;document.body.classList.add('busy');try{return await f.apply(this,arguments)}finally{BUSY=false;document.body.classList.remove('busy')}}});
