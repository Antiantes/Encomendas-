/* Fase 13: robustez com ligação lenta e formulários que não perdem o que foi escrito */
(function(){var s=document.createElement('style');s.textContent='body.busy::after{content:"A processar…";position:fixed;top:calc(64px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);background:var(--pri);color:var(--onpri);padding:6px 14px;border-radius:999px;font-size:13px;font-weight:600;z-index:70}';document.head.appendChild(s)})();
// 1. tempo limite nos pedidos ao servidor (fotos têm mais tempo)
var _fetch12=window.fetch.bind(window);
window.fetch=function(u,o){var url=typeof u==='string'?u:(u&&u.url)||'';if(url.indexOf('supabase.co')>-1&&!(o&&o.signal)){var c=new AbortController(),t=setTimeout(function(){c.abort()},url.indexOf('/storage/')>-1?90000:25000);return _fetch12(u,Object.assign({},o,{signal:c.signal})).finally(function(){clearTimeout(t)})}return _fetch12(u,o)};
// 2. mensagens de erro em português claro
function friendly(m){m=String(m==null?'':m);if(/failed to fetch|networkerror|load failed|aborted|network request failed/i.test(m))return 'Sem ligação à internet, ou a ligação está muito lenta. Verifique o sinal e tente de novo.';if(/jwt expired|invalid jwt|not authenticated/i.test(m))return 'A sua sessão terminou. Saia e entre de novo.';return m}
// 3. o que foi escrito não se perde quando o ecrã atualiza
function snap(){var l=[];document.querySelectorAll('#app input,#app select,#app textarea').forEach(function(el){if(el.id&&el.type!=='file')l.push([el.id,el.type==='checkbox'?el.checked:el.value])});return l}
function unsnap(l){l.forEach(function(x){var el=document.getElementById(x[0]);if(!el||el.type==='file')return;if(el.type==='checkbox')el.checked=x[1];else if(el.tagName!=='SELECT'||[].some.call(el.options,function(o){return o.value===x[1]}))el.value=x[1]})}
var KEEP=false;
var _r12=render;render=function(){var l=KEEP?snap():null;_r12();if(l)unsnap(l);var t=document.querySelector('.toast');if(t)t.onclick=function(){S.toast=null;t.remove()}};
var _lo12=loadOrders;loadOrders=async function(f){KEEP=!f;try{await _lo12(f)}finally{KEEP=false}};
toast=function(m,e){var l=e?snap():null;S.toast={m:friendly(m),e:e};render();if(l)unsnap(l);clearTimeout(window.__tt);window.__tt=setTimeout(function(){S.toast=null;var t=document.querySelector('.toast');if(t)t.remove()},e?7000:3200)};
// 4. se um pedido ficar preso mais de 14 segundos, liberta os botões
var BZ=0;setInterval(function(){if(document.body.classList.contains('busy')){BZ++;if(BZ>=14){BZ=0;BUSY=false;document.body.classList.remove('busy');toast('O pedido demorou demais. Verifique o sinal e tente de novo.',1)}}else BZ=0},1000);
// 5. aviso de falta de internet
function net(){var d=document.getElementById('nobar');if(!navigator.onLine){if(!d){d=document.createElement('div');d.id='nobar';d.style.cssText='position:fixed;left:0;right:0;top:calc(56px + env(safe-area-inset-top,0px));z-index:7;background:#8a1f2b;color:#fff;text-align:center;padding:6px 10px;font-size:13px';d.textContent='Sem ligação à internet. Os botões voltam a funcionar quando o sinal voltar.';document.body.appendChild(d)}}else if(d)d.remove()}
window.addEventListener('online',net);window.addEventListener('offline',net);net();
