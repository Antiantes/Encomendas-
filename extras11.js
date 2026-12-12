/* Fase 12: editar anúncios, esgotado, produto indisponível e cancelamento de pedidos */
var PCS={},CANC=['Cliente pediu para cancelar','Pedido duplicado','Pedido de teste','Erro de preço no anúncio','Outro motivo'];
var PAIDP=['entrada_confirmada','adquirido','em_entrega','prorrogacao'],PAIDS=['visita_confirmada','visita_agendada','visita_nao_ocorreu','tecnico_no_local','orcamento_enviado'],UNP=['aguarda_comprovativo','comprovativo_enviado','comprovativo_recusado'];
var _ls11=loadSup;loadSup=async function(){await _ls11();if(!S.me||!isAdm())return;var r=await sb.from('product_costs').select('*');PCS={};(r.data||[]).forEach(function(x){PCS[x.product_id]=x})};
// ----- esgotado -----
var _pc11=pcard;pcard=function(p){var h=_pc11(p);return p.kind==='product'&&p.stock<=0?h.replace('<div class="ph">','<div class="ph"><span class="badge" style="top:8px;left:8px;bottom:auto;background:#8a1f2b">Esgotado</span>'):h};
// ----- editar anúncio -----
var _p11=prod;prod=function(){var h=_p11(),p=S.prods.filter(function(x){return x.id===S.sel})[0];if(!p)return h;
  if(p.kind==='product'&&p.stock<=0)h=h.replace(/<button class="btn" onclick="[^"]*">Solicitar produto<\/button>/,'<button class="btn" disabled style="opacity:.5">Esgotado no momento</button><p class="sm">Pode fazer um pedido personalizado para um produto parecido.</p>');
  if(!isAdm())return h;var i=h.lastIndexOf('<div id="ex">');if(i<0)return h;var c=PCS[p.id]||{supplier_price:'',margin:''},svc=p.kind==='service',days=Math.round((p.delivery_hours||24)/24);
  var f='<div class="card"><b>Editar anúncio</b><input id="en_n" placeholder="Nome" value="'+esc(p.name)+'">'+(svc?'<input id="en_e" type="number" inputmode="numeric" placeholder="Taxa de visita (Kz)" value="'+p.entry+'">':'<input id="en_s" type="number" inputmode="numeric" placeholder="Preço no fornecedor (Kz)" value="'+esc(c.supplier_price)+'"><input id="en_m" type="number" inputmode="numeric" placeholder="Sua margem (Kz)" value="'+esc(c.margin)+'"><input id="en_e" type="number" inputmode="numeric" placeholder="Entrada ao cliente (Kz)" value="'+p.entry+'"><input id="en_d" type="number" inputmode="numeric" placeholder="Prazo de entrega em dias" value="'+days+'"><input id="en_k" type="number" inputmode="numeric" placeholder="Quantidade disponível" value="'+p.stock+'">')+'<label class="row"><input type="checkbox" id="en_c" checked><span>Preço confirmado hoje com o fornecedor</span></label><button class="btn" onclick="prodEdit(\''+p.id+'\')">Guardar alterações</button></div>';
  return h.slice(0,i)+f+h.slice(i)};
prodEdit=async function(id){var p=S.prods.filter(function(x){return x.id===id})[0],svc=p.kind==='service',n=gv('en_n').trim(),e=+gv('en_e');if(n.length<2)return toast('Escreva o nome.',1);if(!(e>0))return toast('Defina a entrada ou a taxa.',1);var u={name:n,entry:e};
  if(!svc){var s=+gv('en_s'),m=+gv('en_m'),d=Math.round(+gv('en_d')),k=Math.round(+gv('en_k'));if(!(s>0&&m>=0))return toast('Preencha o preço do fornecedor e a margem.',1);if(!(d>=1))return toast('Defina o prazo em dias.',1);if(!(k>=0))return toast('Quantidade inválida.',1);if(e>s+m)return toast('A entrada não pode ser maior que o preço.',1);
    u.price=s+m;u.delivery_hours=d*24;u.delivery_text=d===1?'1 dia':d+' dias';u.stock=k;var r2=await sb.from('product_costs').upsert({product_id:id,supplier_price:s,margin:m});if(r2.error)return toast(r2.error.message,1)}
  if($('#en_c').checked)u.price_confirmed_at=new Date().toISOString();
  var r=await sb.from('products').update(u).eq('id',id);if(r.error)return toast(r.error.message,1);await loadProds();await loadSup();render();toast('Anúncio atualizado.')};
// ----- produto indisponível e cancelamento -----
LB.cancelado='Cancelado';
GP.c.cancelado=GS.c.cancelado=['Pedido cancelado','Este pedido foi cancelado pela administração.','Veja o motivo no pedido. Se já tinha pago algo, o reembolso aparece nos seus pedidos.'];
['reembolso_pedido','reembolso_disponivel','reembolso_dados','reembolsado'].forEach(function(k){if(GP.c[k])GS.c[k]=GP.c[k];if(GP.a[k])GS.a[k]=GP.a[k]});
GP.a.entrada_confirmada[2]+=' Se o fornecedor não tiver o produto, use "Produto indisponível: devolver a entrada".';GP.a.adquirido[2]+=' Se o produto deixar de estar disponível, use "Produto indisponível: devolver a entrada".';
ACT.push(
{r:'administrador',s:PAIDP,k:'product',a:'unavail',t:'Produto indisponível: devolver a entrada',g:1,in:'hours',fn:'order_unavailable',args:function(oid,k){return{p_order:oid,p_hours:+gv('x'+k)}}},
{r:'administrador',s:UNP,a:'cancel0',t:'Cancelar pedido (nada foi pago)',g:1,in:'reason',o:CANC,fn:'order_cancel',args:function(oid,k){return{p_order:oid,p_reason:gv('x'+k),p_refund:false}}},
{r:'administrador',s:PAIDP.concat(PAIDS),a:'cancel1',t:'Cancelar e devolver a entrada',g:1,in:'reason',o:CANC,fn:'order_cancel',args:function(oid,k){return{p_order:oid,p_reason:gv('x'+k),p_refund:true}}});
var _act11=act;act=async function(oid,i){var a=ACT[i];if(!a||!a.args)return _act11(oid,i);if(BUSY)return;BUSY=true;document.body.classList.add('busy');
  try{if(!confirm(a.t+'?'))return;var r=await sb.rpc(a.fn,a.args(oid,oid+'_'+i));if(r.error)throw r.error}catch(e){toast(e.message||'Erro',1);return}finally{BUSY=false;document.body.classList.remove('busy')}await loadOrders(true)};
['prodEdit'].forEach(function(n){var f=window[n];window[n]=async function(){if(BUSY)return;BUSY=true;document.body.classList.add('busy');try{return await f.apply(this,arguments)}finally{BUSY=false;document.body.classList.remove('busy')}}});
if(S.me&&isAdm())loadSup().then(function(){render()});
