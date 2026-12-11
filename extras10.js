/* Fase 11: prazo de entrega em dias, a contar a partir das 8h */
HOWP=HOWP.replace('A partir daí, o <b>prazo de entrega</b> começa a contar','A partir daí, o <b>prazo de entrega</b> (em dias) começa a contar, sempre a partir das 8h');
var NT=' As entregas são feitas das 8h às 20h: se o seu pedido for confirmado fora desse horário, o prazo começa a contar às 8h.';
GP.c.entrada_confirmada[2]+=NT;GP.c.adquirido[2]+=NT;
GP.c.prorrogacao[1]='A administração vai definir o novo prazo (de 1 a 3 dias).';
GP.a.prorrogacao[2]='Escolha 1, 2 ou 3 dias.';
GP.a.reembolso_pedido[2]='Escolha em quantos dias vai devolver (1, 2 ou 3) e toque em "Aprovar reembolso".';
GP.a.nao_conforme[2]='Se aceitar, escolha o prazo do reembolso (1, 2 ou 3 dias) e toque em "Aprovar reembolso". Se não, toque em "Rejeitar".';
var _from10=sb.from.bind(sb);sb.from=function(t){var q=_from10(t);if(t==='products'){var _i=q.insert.bind(q);q.insert=function(row){if(row&&!Array.isArray(row)&&row.kind==='product'){var d=Math.max(1,Math.round(+row.delivery_hours||1));row.delivery_hours=d*24;row.delivery_text=d===1?'1 dia':d+' dias'}return _i(row)}}return q};
var _inp10=inp;inp=function(a,o,i){if(a.in==='hours')return '<select id="x'+o.id+'_'+i+'"><option value="24">1 dia</option><option value="48">2 dias</option><option value="72">3 dias</option></select>';return _inp10(a,o,i)};
var _card10=card;card=function(o){var h=_card10(o);if((S.role==='cliente'||S.role==='administrador')&&o.kind==='product'&&['entrada_confirmada','adquirido'].indexOf(o.state)>-1&&o.started_at&&new Date(o.started_at)>new Date()){var i=h.indexOf('</div>');if(i>-1)h=h.slice(0,i+6)+'<p class="sm">As entregas começam às 8h de '+new Date(o.started_at).toLocaleDateString('pt-PT',{day:'2-digit',month:'2-digit'})+'. O prazo começa a contar a partir daí.</p>'+h.slice(i+6)}return h};
var _r10=render;render=function(){_r10();if(S.v==='pub'){var e=$('#hr');if(e)e.placeholder='Prazo de entrega em dias (ex.: 2)'}};
render();
