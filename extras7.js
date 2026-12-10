/* Fase 8: instrutor passo a passo, atividades por tipo, avisos e correções */
(function(){var s=document.createElement('style');s.textContent='.nav button{position:relative}.bdg{position:absolute;top:2px;left:calc(50% + 6px);background:var(--cta);color:var(--oncta);border-radius:999px;font-size:11px;font-weight:700;padding:1px 6px}.gd{background:var(--chip);border-radius:16px;padding:12px;margin:10px 0}.gd b{display:block;margin-bottom:4px}.gd p{margin:4px 0;font-size:14px}.trk{display:flex;gap:4px;margin-bottom:12px}.st{flex:1;text-align:center;font-size:10.5px;color:var(--muted)}.st span{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;margin:0 auto 3px;background:var(--line);color:var(--ink);font-weight:700;font-size:12px}.st.dn span{background:var(--pri);color:var(--onpri)}.st.cr span{background:var(--cta);color:var(--oncta);box-shadow:0 0 0 4px rgba(200,50,90,.22)}.st.cr{color:var(--ink);font-weight:600}.ac{display:flex;gap:10px;padding:10px 0;border-bottom:1px solid var(--line)}.ac:last-child{border:0}.ac.nw{background:rgba(200,50,90,.07);border-radius:12px;padding:10px}.ac i{font-style:normal;font-size:22px}details.card summary{cursor:pointer}details.card p{font-size:14px;margin:8px 0 0}';document.head.appendChild(s)})();
// ----- correções -----
if(typeof loadRef==='function'){loadRef=async function(){if(!S.me){RFL=false;return}RFL=true;var r=await sb.rpc('referral_summary');if(r.data)RF=r.data;render()}}
var _pv7=profV;profV=function(){var h=_pv7();if(isAdm())return h;var a=h.indexOf('<div class="card"><b>Registo de erros</b>'),b=h.lastIndexOf('<button class="btn g" onclick="logout()">');return a<0||b<a?h:h.slice(0,a)+h.slice(b)};
// ----- instrutor -----
var GP={c:{
aguarda_comprovativo:['Pague a entrada e envie o comprovativo','Você pediu este produto. Para o comprarmos no fornecedor, pague a entrada para uma das contas abaixo e envie a foto do comprovativo em até 1 hora.','Porquê? A entrada é a nossa comissão de serviço: compramos o produto só para si e, sem ela, qualquer pessoa poderia pedir e desistir. Ela é descontada do preço total, e o resto só é pago quando o produto chegar. Se não enviar a tempo, o pedido expira sem custo nenhum.'],
comprovativo_enviado:['A confirmar o seu pagamento','Recebemos o comprovativo. A administração está a conferir no banco, o que leva alguns minutos.','Não precisa fazer mais nada: vai receber um aviso aqui assim que for confirmado.'],
comprovativo_recusado:['Comprovativo não aceite','Não conseguimos confirmar o pagamento (veja o motivo abaixo).','Envie um novo comprovativo. Se já pagou, confira se enviou a imagem certa.'],
entrada_confirmada:['Entrada confirmada: vamos comprar o seu produto','O pagamento foi confirmado. A administração vai agora comprar o produto no fornecedor.','Será avisado quando o produto estiver comprado.'],
adquirido:['O seu produto já foi comprado','Compramos o produto para si e a entrega vai começar.','Vai receber um aviso quando o entregador sair, com o prazo de entrega.'],
em_entrega:['O produto está a caminho','O entregador está a levar o seu produto, dentro do prazo mostrado abaixo.','Escolha já como vai pagar o saldo na entrega (transferência ou dinheiro). Se o prazo terminar e o produto não chegar, você decide: esperar mais um pouco ou pedir o reembolso da entrada.'],
chegada:['O entregador chegou','O entregador está à sua porta.','Confira o produto. Se estiver certo, pague o saldo. Só depois de o pagamento ser confirmado é que o produto lhe é entregue, e você diz o código de entrega ao entregador. Se não estiver certo, use "Recusar produto".'],
pagamento_enviado:['A confirmar o pagamento do saldo','O entregador está a conferir o seu pagamento.','Assim que confirmar, ele entrega o produto: tenha o código de entrega à mão.'],
pago:['Pagamento confirmado: receba o produto','O saldo foi confirmado.','Diga o código de entrega ao entregador para receber o produto.'],
concluido:['Pedido concluído','O produto foi entregue e o pedido está fechado. Obrigado!','Avalie a entrega: ajuda outros clientes a confiar.'],
prorrogacao:['A pedir mais prazo','A administração vai definir o novo prazo (24 a 72 horas).','Será avisado quando for definido.'],
reembolso_pedido:['Reembolso pedido','Vamos devolver a sua entrada.','Em 24 a 72 horas o valor ficará pronto e você será avisado para indicar onde quer receber.'],
reembolso_disponivel:['Reembolso pronto','O valor da sua entrada está pronto para ser devolvido.','Toque em "Receber valor" e informe o IBAN ou o número do Express.'],
reembolso_dados:['A enviar o reembolso','A administração está a enviar o valor.','Será avisado quando for enviado.'],
reembolsado:['Reembolso enviado','A sua entrada foi devolvida.','Confira a sua conta. Se não receber, fale com o Apoio.'],
nao_conforme:['A analisar a sua recusa','Recebemos a sua recusa e a administração vai decidir.','Será avisado do resultado.'],
desistencia:['Pedido cancelado','Você desistiu na entrega. Como o produto já tinha sido comprado, a entrada não é devolvida.','Esta regra foi mostrada antes de você pedir.'],
expirado:['Pedido expirado','O prazo de 1 hora para enviar o comprovativo passou e o pedido foi cancelado, sem custo.','Se ainda quiser o produto, faça um novo pedido.']},
a:{
aguarda_comprovativo:['A aguardar o cliente','O cliente tem 1 hora para enviar o comprovativo da entrada.','Nada a fazer por agora.'],
comprovativo_enviado:['Confira o comprovativo','O cliente enviou o comprovativo da entrada.','Veja no seu banco se o valor chegou. Se sim, confirme; se não, recuse com um motivo.'],
entrada_confirmada:['Compre o produto','A entrada está confirmada.','Compre o produto no fornecedor e toque em "Produto adquirido".'],
adquirido:['Inicie a entrega','O produto foi comprado.','Escolha o responsável (você ou um entregador) e toque em "Iniciar entrega". O prazo do cliente começa a contar.'],
em_entrega:['Entrega em curso','O cliente já foi avisado.','Aguarde o entregador tocar em "Cheguei".'],
prorrogacao:['Defina o novo prazo','O cliente pediu mais prazo.','Escolha 24, 48 ou 72 horas.'],
reembolso_pedido:['Prepare o reembolso','O cliente pediu o reembolso da entrada.','Tenha o valor pronto em até 72 horas e toque em "Valor pronto".'],
reembolso_dados:['Envie o reembolso','O cliente indicou os dados abaixo.','Transfira e toque em "Reembolso enviado".'],
nao_conforme:['Decida sobre a recusa','O cliente recusou o produto na entrega.','Aceite e reembolse, ou rejeite.']},
e:{
em_entrega:['Leve o produto ao cliente','Vá ao endereço indicado.','Quando chegar, toque em "Cheguei" (o cliente precisa ter escolhido como vai pagar o saldo).'],
chegada:['Receba o pagamento','Confirme o valor a receber.','Em dinheiro: receba e toque em "Dinheiro recebido". Por transferência: aguarde o comprovativo do cliente.'],
pagamento_enviado:['Confira a transferência','O cliente enviou o comprovativo do saldo.','Confira a notificação do seu banco e toque em "Pagamento confirmado".'],
pago:['Entregue o produto','O pagamento está confirmado.','Peça o código de 4 dígitos ao cliente, digite-o e toque em "Entregar produto".']}};
var GS={c:{
aguarda_comprovativo:['Pague a taxa de visita','Para um técnico ir ao seu local, ver o trabalho e preparar o orçamento, pague a taxa de visita e envie o comprovativo em até 1 hora.','Porquê? A taxa cobre a deslocação e o tempo do técnico. Se avançar com o serviço, ela é descontada do valor final. Se recusar o orçamento, não é devolvida; se o técnico não aparecer, é devolvida.'],
comprovativo_enviado:['A confirmar o seu pagamento','A administração está a conferir o comprovativo.','Será avisado aqui assim que for confirmado.'],
comprovativo_recusado:['Comprovativo não aceite','Não conseguimos confirmar o pagamento (veja o motivo abaixo).','Envie um novo comprovativo.'],
visita_confirmada:['Taxa confirmada','Vamos agendar a visita do técnico.','Será avisado do dia e da hora.'],
visita_agendada:['Visita agendada','O técnico vai ao seu local na data indicada.','Quando ele chegar, toque em "Sim, técnico recebido". Se não vier, toque em "Não veio".'],
visita_nao_ocorreu:['A reagendar a visita','Vamos marcar uma nova visita.','Será avisado da nova data.'],
tecnico_no_local:['O técnico está a medir e a orçamentar','Ele regista medições e prepara o orçamento aqui no aplicativo.','Não precisa tratar de preços com ele: o orçamento chega-lhe aqui.'],
orcamento_enviado:['O seu orçamento está pronto','Veja abaixo o valor, os materiais, o prazo e as condições.','Se aceitar, pague 50% para começar (a taxa de visita já conta). Se recusar, o pedido termina.'],
aguarda_pagamento:['Pague 50% para iniciar','Orçamento aceito.','Pague o valor indicado e envie o comprovativo. Depois compramos os materiais e começamos.'],
pagamento_enviado:['A confirmar o pagamento','A administração está a conferir.','Será avisado aqui.'],
materiais:['A comprar os materiais','Pagamento confirmado. Estamos a comprar o material do orçamento.','Será avisado quando o serviço começar.'],
pronto:['Tudo pronto para começar','Materiais comprados.','O serviço vai iniciar em breve.'],
em_execucao:['Serviço em execução','O técnico está a trabalhar dentro do prazo mostrado.','Será avisado quando terminar.'],
concluido_tecnico:['O serviço terminou?','O técnico informa que concluiu.','Confira o trabalho e confirme. Os 50% finais só são pagos depois da sua confirmação.'],
aguarda_saldo:['Pague os 50% finais','O serviço foi confirmado como concluído.','Pague o valor indicado e envie o comprovativo para fechar o serviço.'],
saldo_enviado:['A confirmar o pagamento final','A administração está a conferir.','Será avisado aqui.'],
concluido:['Serviço concluído','O serviço está fechado. Obrigado!','Avalie o serviço.'],
recusado:['Orçamento recusado','O pedido terminou. A taxa de visita não é devolvida.','Pode fazer um novo pedido quando quiser.'],
expirado:['Pedido expirado','O prazo de 1 hora para enviar o comprovativo passou e o pedido foi cancelado, sem custo.','Faça um novo pedido se ainda precisar.']},
a:{
comprovativo_enviado:['Confira o comprovativo','O cliente enviou o comprovativo da taxa de visita.','Veja no banco e confirme ou recuse.'],
visita_confirmada:['Agende a visita','Taxa confirmada.','Escolha o dia e a hora e, se quiser, atribua um técnico.'],
visita_nao_ocorreu:['Reagende a visita','O cliente diz que o técnico não veio.','Escolha nova data e toque em "Agendar visita".'],
pagamento_enviado:['Confira o pagamento inicial','O cliente enviou o comprovativo dos 50%.','Confira no banco e confirme.'],
materiais:['Compre os materiais','Pagamento confirmado.','Compre os materiais do orçamento e toque em "Materiais adquiridos".'],
pronto:['Inicie o serviço','Materiais comprados.','Toque em "Iniciar serviço": o prazo de execução começa a contar.'],
saldo_enviado:['Confira o pagamento final','O cliente enviou o comprovativo dos 50% finais.','Confira no banco e confirme para fechar o serviço.']},
t:{
visita_agendada:['Vá ao local na data marcada','Veja o endereço e o contacto abaixo.','O cliente confirma no aplicativo quando você chegar.'],
tecnico_no_local:['Faça as medições e o orçamento','Você está no local.','Preencha valor, medições, materiais, prazo e condições e envie o orçamento.'],
em_execucao:['Execute o serviço','O prazo está a contar.','Quando terminar, toque em "Serviço concluído".']}};
var PS=['Pedido e entrada','Compra','Entrega','Pagamento do saldo','Concluído'],SS7=['Taxa de visita','Visita','Orçamento','Execução','Pagamento final','Concluído'];
var PI={aguarda_comprovativo:0,comprovativo_enviado:0,comprovativo_recusado:0,entrada_confirmada:1,adquirido:1,em_entrega:2,prorrogacao:2,reembolso_pedido:2,chegada:3,pagamento_enviado:3,pago:3,concluido:4};
var SI={aguarda_comprovativo:0,comprovativo_enviado:0,comprovativo_recusado:0,visita_confirmada:1,visita_agendada:1,visita_nao_ocorreu:1,tecnico_no_local:1,orcamento_enviado:2,aguarda_pagamento:2,pagamento_enviado:2,materiais:3,pronto:3,em_execucao:3,concluido_tecnico:3,aguarda_saldo:4,saldo_enviado:4,concluido:5};
function guideHtml(o){var r={cliente:'c',administrador:'a',entregador:'e',tecnico:'t'}[S.role],g=((o.kind==='product'?GP:GS)[r]||{})[o.state];if(!g)return '';var h='<div class="gd">';
  if(r==='c'){var L=o.kind==='product'?PS:SS7,cur=(o.kind==='product'?PI:SI)[o.state];if(cur!=null)h+='<div class="trk">'+L.map(function(l,i){return '<div class="st '+(i<cur||(i===cur&&o.state==='concluido')?'dn':i===cur?'cr':'')+'"><span>'+(i<cur||(i===cur&&o.state==='concluido')?'✓':i+1)+'</span>'+l+'</div>'}).join('')+'</div>'}
  return h+'<b>'+g[0]+'</b><p>'+g[1]+'</p><p class="sm">'+g[2]+'</p></div>'}
var _card7=card;card=function(o){var h=_card7(o),i=h.indexOf('</div>');return i<0?h:h.slice(0,i+6)+guideHtml(o)+h.slice(i+6)};
// ----- como funciona (antes de pedir) -----
var HOWP='<ol style="margin:8px 0 0;padding-left:20px;font-size:14px;line-height:1.5"><li>Toque em <b>Solicitar</b> e pague a <b>entrada</b>: a entrada serve para garantir a aquisição do produto. Ela é descontada do preço total.</li><li>Envie o comprovativo em até 1 hora e acompanhe tudo aqui: compra, entrega e prazo, sempre com aviso.</li><li>Quando o entregador chegar, confira o produto e pague o <b>saldo</b>. Só depois disso recebe o produto, com o seu código.</li><li>Se o produto não chegar no prazo, pode solicitar o reembolso imediato ou estender o prazo<b>reembolso da entrada</b>.</li></ol><p class="sm">Pague só nas contas mostradas dentro do aplicativo. A conclusão do pagamento deve ser concluída apenas quando o produto chegar.</p>',
HOWS='<ol style="margin:8px 0 0;padding-left:20px;font-size:14px;line-height:1.5"><li>Pague a <b>taxa de visita</b>: um técnico vai ao seu local ver o trabalho e fazer o orçamento.</li><li>O orçamento chega-lhe aqui, com valor, materiais, prazo e condições. Aceita ou recusa, sem compromisso.</li><li>Se aceitar, paga <b>50%</b> para começar (a taxa já conta) e os outros 50% só depois de confirmar que ficou pronto.</li></ol><p class="sm">Pague só nas contas mostradas dentro do aplicativo.</p>';
var _f7=feed;feed=function(){var h=_f7();return S.v==='feed'?h.replace('</h1>','</h1><details class="card"><summary><b>Como funciona o Encomendas?</b></summary>'+HOWP+'</details>'):h};
var _rq7=req;req=function(){var h=_rq7(),p=S.prods.filter(function(x){return x.id===S.sel})[0];return h.replace('<div class="card">','<div class="gd"><b>Como vai ser, passo a passo</b>'+(p&&p.kind==='service'?HOWS:HOWP)+'</div><div class="card">')};
// ----- atividades por tipo e avisos -----
var SUB='ped',AF='',LASTN=null;
function typeOf(t){t=t.toLowerCase();if(/^pedido criado/.test(t))return 'Pedido';if(/reembols|desist|produto recusado|recusa (aceita|rejeitada)/.test(t))return 'Reembolso';if(/adquirid|materiais/.test(t))return 'Aquisição';if(/visita|orçamento|técnico|serviço|execução/.test(t))return 'Serviço';if(/entrega|entregador|prazo|código|chegou|entregue/.test(t))return 'Entrega';if(/comprovativo|pagamento|entrada|saldo|dinheiro|transfer/.test(t))return 'Pagamento';return 'Pedido'}
var TI={Pedido:'📝',Pagamento:'💳','Aquisição':'🛒',Entrega:'🚚','Serviço':'🛠️',Reembolso:'↩️'};
function myOrders(){return S.orders.filter(function(o){return S.role!=='cliente'||o.client_id===S.me.id}).filter(function(o){return typeof mineFor!=='function'||mineFor(o)})}
function allEv(){var l=[];myOrders().forEach(function(o){(S.ev[o.id]||[]).forEach(function(e){l.push({e:e,o:o})})});return l.sort(function(a,b){return b.e.created_at<a.e.created_at?-1:1})}
function seenKey(){return 'seen_'+S.me.id}
function seenAt(){try{var v=localStorage.getItem(seenKey());if(!v){v=new Date().toISOString();localStorage.setItem(seenKey(),v)}return v}catch(e){return new Date().toISOString()}}
function exUnread(){if(!S.me)return 0;var s=seenAt();return allEv().filter(function(x){return x.e.created_at>s&&x.e.actor_id!==S.me.id}).length}
function actV(){var s=seenAt(),l=allEv(),h='<div class="chips"><button class="chip'+(AF?'':' on')+'" onclick="AF=\'\';render()">Tudo</button>'+Object.keys(TI).map(function(k){return '<button class="chip'+(AF===k?' on':'')+'" onclick="AF=\''+k+'\';render()">'+TI[k]+' '+k+'</button>'}).join('')+'</div>';
  l=l.filter(function(x){return !AF||typeOf(x.e.text)===AF}).slice(0,80);
  return h+'<div class="card">'+(l.length?l.map(function(x){var t=typeOf(x.e.text);return '<div class="ac'+(x.e.created_at>s&&x.e.actor_id!==S.me.id?' nw':'')+'"><i>'+TI[t]+'</i><div><b style="font-size:14px">'+t+'</b> · <span class="sm" style="margin:0">'+esc(x.o.title)+'</span><div style="font-size:14px">'+esc(x.e.text)+'</div><div class="sm" style="margin:2px 0 0">'+new Date(x.e.created_at).toLocaleString('pt-PT',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})+'</div></div></div>'}).join(''):'<p class="sm">Ainda não há atividades.</p>')+'</div>'}
var _ov7=ordersV;ordersV=function(){var u=exUnread(),sw='<div class="seg"><button class="'+(SUB==='ped'?'on':'')+'" onclick="SUB=\'ped\';render()">Pedidos</button><button class="'+(SUB==='act'?'on':'')+'" onclick="SUB=\'act\';render()">Atividades'+(u?' ('+u+')':'')+'</button></div>';
  if(SUB==='act'){var rs=S.roles.length>1?'<div class="seg">'+S.roles.map(function(r){return '<button class="'+(S.role===r?'on':'')+'" onclick="S.role=\''+r+'\';render()">'+{cliente:'Cliente',administrador:'Admin',entregador:'Entregador',tecnico:'Técnico'}[r]+'</button>'}).join('')+'</div>':'';return '<h1>Pedidos</h1>'+sw+rs+actV()}
  return _ov7().replace('</h1>','</h1>'+sw)};
var _lo7=loadOrders;loadOrders=async function(f){await _lo7(f);if(!S.me)return;var l=allEv().filter(function(x){return x.e.actor_id!==S.me.id});var m=l.length?l[0].e.created_at:'';
  if(LASTN===null){LASTN=m;return}if(m&&m>LASTN){LASTN=m;S.toast={m:'Novidade no seu pedido: '+l[0].e.text};try{navigator.vibrate&&navigator.vibrate(120)}catch(e){}render();setTimeout(function(){S.toast=null;render()},6500)}};
var _r7=render;render=function(){_r7();if(!S.me)return;var u=exUnread();if(u&&!(S.v==='orders'&&SUB==='act'))document.querySelectorAll('.nav button').forEach(function(b){if(b.textContent.indexOf('Pedidos')>-1&&!b.querySelector('.bdg'))b.insertAdjacentHTML('beforeend','<span class="bdg">'+u+'</span>')});
  if(S.v==='orders'&&SUB==='act'){var e=allEv();if(e.length)try{localStorage.setItem(seenKey(),e[0].e.created_at>seenAt()?e[0].e.created_at:seenAt())}catch(x){}}};
setInterval(function(){var t=(document.activeElement||{}).tagName||'';if(S.me&&document.visibilityState==='visible'&&!/INPUT|TEXTAREA|SELECT/.test(t))loadOrders(false)},20000);
