/* ======================= pruebas ======================= */
(function buildM1(){
  const temas=(window.TEMAS||[]).sort((a,b)=>a.n-b.n);
  temas.forEach(t=>{
    const ex=(window.EXPLICA||{})[t.id]||[];
    t.partes.forEach((p,i)=>{if(ex[i]) p.body=ex[i]});
    t.guias=((window.GUIAS||{})[t.id])||[];
    t.qs.forEach(q=>{if(!q.st&&q.style) q.st=q.style});
  });
  window.PRUEBAS=window.PRUEBAS||{};
  window.PRUEBAS.m1={
    id:"m1",short:"M1",name:"Competencia Matemática 1",tipo:"Obligatoria",legacy:true,
    kicker:"Obligatoria · PAES 2027",h1:`Competencia<br>Matemática <em>1</em>`,
    lead:`Los 16 temas de la prueba, explicados parte por parte con ejemplos, y preguntas estilo PAES que se corrigen solas. Cada pregunta tiene su pizarra.`,
    facts:[["65","preguntas (60 cuentan)"],["2 h 20 min","≈ 2 min c/u"],["Sin calculadora","practica a mano"],["Sin descuento","no dejes en blanco"]],
    ejes:[{id:"N",name:"Números"},{id:"A",name:"Álgebra y funciones"},{id:"G",name:"Geometría"},{id:"D",name:"Probabilidad y estadística"}],
    invCol:"Junio 2025",
    radar:{rows:[{label:"Regular · Adm. 2024",sub:"rendida fines de 2023",parts:[["N",21],["A",19],["G",12],["D",13]]},{label:"Invierno · Adm. 2026",sub:"rendida junio 2025",parts:[["N",22],["A",18],["G",10],["D",15]]},{label:"Invierno · Adm. 2027",sub:"rendida junio 2026 (aprox.)",parts:[["N",18],["A",20],["G",11],["D",16]]}],total:65,
      note:`La columna de preguntas por tema usa la prueba de junio 2025, que revisé pregunta por pregunta. La de junio 2026 está clasificada de forma aproximada.`},
    novedades:`El DEMRE agregó <mark>semejanza y escalas</mark> y <mark>cilindros</mark>. Nunca han salido en una PAES y tu libro Moraleja (septiembre 2025) usa el temario anterior. Están completos en el <a href="#t-semejanza">tema 12</a> y el <a href="#t-cuerpos">tema 11</a>.`,
    formatos:[["Análisis de error","Un desarrollo por pasos: ¿en cuál está el primer error?"],["¿Cuál afirmación es verdadera?","Revisa todas las alternativas."],["Traducir un enunciado","De palabras a una expresión o ecuación."],["Leer tablas y gráficos","Casi un tercio de la prueba."]],
    extra:["Sobre los \"10 años anteriores\"","La PAES existe desde fines de 2022; antes, la PDT y la PSU tenían otro temario. Por eso la predicción usa solo pruebas PAES. Las PSU antiguas sirven para practicar porcentajes, potencias, Pitágoras, probabilidad y semejanza; sáltate logaritmos, trigonometría, Euclides y ángulos en la circunferencia."],
    plan:[["Semana 1","Temas 1, 2, 3 y 14. Casi un 40% de la prueba."],["Semana 2","Temas 13, 10, 5 y 6, más los nuevos 11 y 12."],["Semana 3","Temas 16, 8, 4, 9, 15 y 7."],["Última semana","Ensayos con reloj (2 h 20 min) y repaso de lo que fallaste."]],
    temas
  };
})();
const ORDER=["cl","m1","m2","bio","fis","qui","his"];
const rangeTxt=t=>t.freq||`${t.range} preg.`;
const PRUEBAS=ORDER.map(id=>window.PRUEBAS[id]).filter(Boolean);
/* Explicaciones ampliadas del resto de las pruebas (d-explica-<prueba>.js): EXPLICA["m2:reales"][i] se agrega al final de la parte i (más pasos, ejemplos resueltos y trampas). */
PRUEBAS.forEach(p=>{if(p.id==="m1") return; p.temas.forEach(t=>{const ex=(window.EXPLICA||{})[p.id+":"+t.id]; if(ex) t.partes.forEach((pt,i)=>{if(ex[i]) pt.body+=ex[i]})})});
/* Materia completa (d-materia-<prueba>.js, todas las pruebas incluida M1): MATERIA["<prueba>:<tema>"] = {add:[html para la parte i], nuevas:[{t:"título",body:"html"}]}.
   "add" se agrega al final de cada parte existente; "nuevas" son partes completas que se suman al final del tema.
   Son archivos grandes: se descargan solo al abrir un tema de esa prueba (loadMateria) para que la portada siga liviana. */
const matEstado={};
function aplicarMateria(p){p.temas.forEach(t=>{const m=(window.MATERIA||{})[p.id+":"+t.id]; if(!m||t._mat) return; t._mat=1;
  (m.add||[]).forEach((h,i)=>{if(h&&t.partes[i]) t.partes[i].body+=h});
  (m.nuevas||[]).forEach(x=>{if(x&&x.t&&x.body) t.partes.push({t:x.t,body:x.body,extra:1})})})}   // extra: va en "Profundizar"
function loadMateria(p){
  if(matEstado[p.id]>0) return; matEstado[p.id]=1;   // 1 cargando, 2 lista, -1 falló (se puede reintentar)
  const me=[...document.scripts].find(x=>/main\.js/.test(x.src)), v=me&&me.src.includes("?")?me.src.slice(me.src.indexOf("?")):"";
  const sc=document.createElement("script"); sc.src=(PATHS?"/":"")+"d-materia-"+p.id+".js"+v; sc.async=true;
  sc.onload=()=>{matEstado[p.id]=2; aplicarMateria(p); ltMateria(p)};   // sin route(): no sube la página ni cierra hojas
  sc.onerror=()=>{matEstado[p.id]=-1; sc.remove(); ltMateria(p)};
  document.head.appendChild(sc);
}
PRUEBAS.forEach(p=>{p.temas.sort((a,b)=>a.n-b.n);p.priority=[...p.temas].sort((a,b)=>b.mid-a.mid||a.n-b.n);p.maxMid=Math.max(...p.temas.map(t=>t.mid));p.invCol=p.invCol||"Junio 2026"});
const PBY=Object.create(null); PRUEBAS.forEach(p=>PBY[p.id]=p);
const LEVEL={siempre:["siempre","Sale siempre"],frecuente:["frecuente","Frecuente"],aveces:["aveces","A veces"],nuevo:["nuevo","Nuevo"]};
const LVL={1:"Básico",2:"Intermedio",3:"Nivel PAES"};
const LETTERS=["A","B","C","D","E"];
const PALETTE=["var(--eN)","var(--eA)","var(--eG)","var(--eD)","var(--eE)"];
const ejeIdx=(p,id)=>Math.max(0,p.ejes.findIndex(e=>e.id===id));
const ejeColor=(p,id)=>PALETTE[ejeIdx(p,id)%PALETTE.length];

const store={
  get(k,f){try{const v=localStorage.getItem(k);return v?JSON.parse(v):f}catch(e){return f}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
};
/* Lo que se lee del navegador se valida antes de usarlo: si alguien lo altera, se descarta lo que no tenga la forma esperada. */
function cleanAnswers(a){const out=Object.create(null);if(a&&typeof a==="object"&&!Array.isArray(a)) Object.keys(a).forEach(k=>{const v=a[k];if(/^[a-z0-9.\-]{1,60}$/.test(k)&&Number.isInteger(v)&&v>=0&&v<6) out[k]=v});return out}
function cleanStrokes(a){if(!Array.isArray(a)) return [];
  return a.filter(s=>s&&typeof s==="object"&&typeof s.c==="string"&&/^#[0-9a-fA-F]{3,8}$/.test(s.c)&&typeof s.w==="number"&&s.w>0&&s.w<100&&Array.isArray(s.p)&&s.p.length<=40000&&s.p.every(n=>typeof n==="number"&&isFinite(n)))
    .slice(-3000).map(s=>({c:s.c,w:s.w,e:!!s.e,p:s.p}))}
const answers=cleanAnswers(store.get("m1v2:answers",{}));
const curQ={};

/* rutas: direcciones limpias (/inicio, /login, /m1, /m1-t-x…). Abierto como archivo (file://) usa #m1 como antes.
   Los enlaces antiguos con # (#inicio, #t-x, #p-x, #ensayos…) se convierten solos (legacyH). */
const PATHS=/^https?:$/.test(location.protocol);
const L=h=>(PATHS?"/":"#")+h;
const curH=()=>PATHS?decodeURIComponent(location.pathname.slice(1)).replace(/\/+$/,""):(location.hash||"").slice(1);
function legacyH(h){
  if(h==="portada") return ""; if(h==="ensayos") return "m1-ensayos";
  if(PBY[h]) return "inicio"+h;                                   // /m1 → /iniciom1
  let m=h.match(/^inicio-([a-z0-9]+)$/); if(m&&PBY[m[1]]) return "inicio"+m[1];
  m=h.match(/^([tp])-([a-z0-9]+)$/); return m?`m1-${m[1]}-${m[2]}`:h;
}
const conHoja=()=>!!(history.state&&history.state.hoja);   // la entrada del historial que agrega una hoja abierta
function nav(h,replace){
  if(!PATHS){location.hash=h;return}
  if(conHoja()){   // enlace dentro de una hoja: ocupa la entrada de la hoja, así Atrás vuelve de una a la página anterior
    if(curH()===h&&!location.hash){closeSheet();return}
    history.replaceState(null,"",L(h)); history.scrollRestoration="auto"}
  else if(curH()!==h||location.hash) history[replace?"replaceState":"pushState"](null,"",L(h));
  route();
}
const navTo=href=>nav(String(href).replace(/^[#/]/,""));
const pre=p=>p.legacy?"":p.id+"-";
const homeHref=p=>L("inicio"+p.id);
const temaHref=(p,t,kind)=>L(`${p.id}-${kind==="p"?"p":"t"}-${t.id}`);
const qidOf=(p,t,i)=>p.legacy?`${t.id}-${i+1}`:`${p.id}.${t.id}-${i+1}`;
const parteKey=(p,t,i)=>p.legacy?`parte-${t.id}-${i+1}`:`parte-${p.id}.${t.id}-${i+1}`;

function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const QS={};
PRUEBAS.forEach(p=>p.temas.forEach(t=>t.qs.forEach((q,i)=>{
  const id=qidOf(p,t,i), correct=q.keep?q.a:0;
  let order=q.o.map((_,j)=>j);
  if(!q.keep){const r=rng(hash(id));for(let j=order.length-1;j>0;j--){const k=Math.floor(r()*(j+1));[order[j],order[k]]=[order[k],order[j]]}}
  QS[id]={p,t,q,i,correct,order};
})));
const isRight=id=>answers[id]!==undefined&&answers[id]===QS[id].correct;
function temaProgress(p,t){let ok=0,done=0;t.qs.forEach((q,i)=>{const id=qidOf(p,t,i);if(answers[id]!==undefined){done++;if(isRight(id))ok++}});return{ok,done,n:t.qs.length}}
function pruebaProgress(p){let ok=0,done=0,n=0;p.temas.forEach(t=>{const r=temaProgress(p,t);ok+=r.ok;done+=r.done;n+=r.n});return{ok,done,n}}
function ring(ok,n,size){const r=15,c=2*Math.PI*r,f=n?ok/n:0;return `<svg class="ring" viewBox="0 0 40 40" ${size?`style="width:${size}px;height:${size}px"`:""} aria-hidden="true"><circle class="bg" cx="20" cy="20" r="${r}"/><circle class="fg" cx="20" cy="20" r="${r}" stroke-dasharray="${(c*f).toFixed(1)} ${c.toFixed(1)}"/>${size?"":`<text x="20" y="24" text-anchor="middle">${ok}/${n}</text>`}</svg>`}

const ICON={
  home:'<svg class="i" viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  list:'<svg class="i" viewBox="0 0 24 24"><path d="M9 6h12M9 12h12M9 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></svg>',
  book:'<svg class="i" viewBox="0 0 24 24"><path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/></svg>',
  pencil:'<svg class="i" viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/></svg>',
  board:'<svg class="i" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20l2-4M16 20l-2-4M7 9l3 2 4-4"/></svg>',
  left:'<svg class="i" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
  right:'<svg class="i" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
  play:'<svg class="i" viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>',
  swap:'<svg class="i" viewBox="0 0 24 24"><path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/></svg>'
};
/* Íconos propios (mismo trazo, sin emojis). sv() arma cualquiera con la clase .i */
const sv=d=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
Object.assign(ICON,{
  flag:sv('<path d="M6 21V4M6 5h11l-2.5 3.5L17 12H6"/>'),
  flame:sv('<path d="M12 3c.6 3-1.2 4.4-2.8 6.3C7.8 11 7 12.6 7 14.8a5 5 0 0 0 10 0c0-2.3-1.1-3.8-2.1-5.1-.5.9-1.1 1.500-1.900 1.800.400-3-.100-5.900-1-8.500z"/>'),
  week:sv('<rect x="4" y="5" width="16" height="15" rx="2.500"/><path d="M4 10h16M8 3v4M16 3v4M8.500 15l2.200 2 4.300-4"/>'),
  peak:sv('<path d="M2.500 20l7-11 4 6 2.500-3.500L21.500 20zM9.500 9V4h4l-1 1.500 1 1.500h-4"/>'),
  goal:sv('<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4.500"/><circle cx="12" cy="12" r=".800"/>'),
  plus:sv('<rect x="4" y="4" width="16" height="16" rx="5"/><path d="M12 8.500v7M8.500 12h7"/>'),
  clock:sv('<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>'),
  lock:sv('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
  check:sv('<path d="M5 12.500l4.500 4.500L19 7"/>'),
  cloud:sv('<path d="M7 18h10a4 4 0 0 0 .500-7.960A6 6 0 0 0 6 11a3.500 3.500 0 0 0 1 7z"/>'),
  user:sv('<circle cx="12" cy="8" r="4"/><path d="M4 20c1.500-4 4.500-5 8-5s6.500 1 8 5"/>'),
  doc:sv('<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>'),
  key:sv('<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2.500 2.500"/>'),
  trash:sv('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
  tent:sv('<path d="M12 4L3 20h18zM12 12l-4 8M12 12l4 8"/>')
});

/* ======================= pizarra ======================= */
/* Pizarra verde simple: lápiz negro, deshacer, borrar y cerrar. Los trazos se guardan en coordenadas de un ancho fijo de 1000,
   así se ven igual aunque la ventana cambie de tamaño. */
const strokesMem={};
function getStrokes(k){if(!strokesMem[k]) strokesMem[k]=cleanStrokes(store.get("m1v2:board:"+k,[]));return strokesMem[k]}
function saveStrokes(k){store.set("m1v2:board:"+k,getStrokes(k))}
const CHALK="#141414", LW=6;
class Pad{
  constructor(canvas){
    this.c=canvas; this.ctx=canvas.getContext("2d"); this.key=null; this.drawing=null; this.s=1; this.dpr=1;
    canvas.addEventListener("pointerdown",e=>this.down(e));
    canvas.addEventListener("pointermove",e=>this.move(e));
    canvas.addEventListener("pointerup",()=>this.up());
    canvas.addEventListener("pointercancel",()=>this.up());
    new ResizeObserver(()=>this.fit()).observe(canvas);
  }
  fit(){
    const cw=this.c.clientWidth, ch=this.c.clientHeight; if(!cw||!ch) return;
    this.dpr=Math.min(window.devicePixelRatio||1,2.5);
    this.c.width=Math.round(cw*this.dpr); this.c.height=Math.round(ch*this.dpr);
    this.s=cw/1000; this.redraw();
  }
  setKey(k){this.key=k;this.drawing=null;this.fit()}
  pt(e){const r=this.c.getBoundingClientRect();return[Math.round((e.clientX-r.left)/this.s*10)/10,Math.round((e.clientY-r.top)/this.s*10)/10]}
  down(e){
    if(!this.key) return; e.preventDefault(); this.c.setPointerCapture(e.pointerId);
    const w=e.pointerType==="pen"&&e.pressure?Math.max(2,LW*(0.6+e.pressure*0.8)):LW;
    this.drawing={c:CHALK,w,e:false,p:this.pt(e)}; this.stroke(this.drawing);
  }
  move(e){
    if(!this.drawing) return; e.preventDefault();
    (e.getCoalescedEvents?e.getCoalescedEvents():[e]).forEach(ev=>this.drawing.p.push(...this.pt(ev)));
    this.redraw(); this.stroke(this.drawing);
  }
  up(){if(!this.drawing) return; getStrokes(this.key).push(this.drawing); this.drawing=null; saveStrokes(this.key); padSync(); inkDots()}
  undo(){const st=this.key&&getStrokes(this.key); if(st&&st.length){st.pop();saveStrokes(this.key);this.redraw();padSync();inkDots()}}
  clear(){if(!this.key) return; strokesMem[this.key]=[]; saveStrokes(this.key); this.redraw(); padSync(); inkDots()}
  stroke(s){
    const p=s.p, ctx=this.ctx; if(p.length<2) return;
    ctx.globalCompositeOperation=s.e?"destination-out":"source-over";
    ctx.strokeStyle=s.c; ctx.fillStyle=s.c; ctx.lineWidth=s.w; ctx.lineCap="round"; ctx.lineJoin="round";
    if(p.length===2){ctx.beginPath();ctx.arc(p[0],p[1],s.w/2,0,Math.PI*2);ctx.fill();ctx.globalCompositeOperation="source-over";return}
    ctx.beginPath(); ctx.moveTo(p[0],p[1]);
    for(let i=2;i<p.length-2;i+=2){ctx.quadraticCurveTo(p[i],p[i+1],(p[i]+p[i+2])/2,(p[i+1]+p[i+3])/2)}
    ctx.lineTo(p[p.length-2],p[p.length-1]); ctx.stroke(); ctx.globalCompositeOperation="source-over";
  }
  redraw(){const k=this.dpr*this.s, ctx=this.ctx; ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0,0,this.c.width,this.c.height); ctx.setTransform(k,0,0,k,0,0); (this.key?getStrokes(this.key):[]).forEach(s=>this.stroke(s))}
}

/* textos de lectura */
/* Centra un botón dentro de su fila desplazable SIN mover la página.
   (scrollIntoView movía toda la página hacia arriba mientras bajabas: por eso la rueda "se trababa".) */
function centerInRow(el){const row=el.parentElement; if(!row||row.scrollWidth<=row.clientWidth) return;
  const r=row.getBoundingClientRect(), e=el.getBoundingClientRect(); row.scrollLeft+=(e.left+e.width/2)-(r.left+r.width/2)}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function wrapTables(h){return h.replace(/<table/g,'<div class="tbl-wrap"><table').replace(/<\/table>/g,'</table></div>')}
function textoBlock(t,q,open){
  if(!q.tx||!t.textos||!t.textos[q.tx]) return "";
  return `<details class="texto"${open?" open":""}><summary>Texto de lectura</summary><div class="tx">${t.textos[q.tx]}</div></details>`;
}

/* pizarra flotante: se mueve desde la barra de arriba y se agranda desde la esquina */
const drawer=document.getElementById("drawer");
const pad=new Pad(document.getElementById("pzCanvas"));
let drawerOpener=null, drawerQid=null;
function padSync(){const n=pad.key?getStrokes(pad.key).length:0;document.getElementById("pzUndo").disabled=!n;document.getElementById("pzClear").disabled=!n;resetClear()}
let clearArmed=null;
function resetClear(){const b=document.getElementById("pzClear");b.classList.remove("armed");b.querySelector("span").textContent="";clearTimeout(clearArmed);clearArmed=null}
let geo=(g=>g&&["x","y","w","h"].every(k=>typeof g[k]==="number"&&isFinite(g[k]))?{x:g.x,y:g.y,w:g.w,h:g.h}:null)(store.get("paes:pip",null));
function vp(){return{w:window.innerWidth,h:window.innerHeight}}
function bottomSpace(){const ab=document.getElementById("appbar");return ab&&getComputedStyle(ab).display!=="none"?ab.offsetHeight:0}
function defaultGeo(){const {w:vw,h:vh}=vp();const w=Math.min(380,vw-24),h=Math.min(Math.round(vh*0.42),460);return{x:vw-w-12,y:Math.max(70,vh-h-bottomSpace()-12),w,h}}
function clampGeo(g){const {w:vw,h:vh}=vp();g.w=Math.max(Math.min(200,vw-16),Math.min(g.w,vw-16));g.h=Math.max(Math.min(170,vh-16),Math.min(g.h,vh-16));
  g.x=Math.max(8,Math.min(g.x,vw-g.w-8));g.y=Math.max(8,Math.min(g.y,vh-g.h-8));return g}
function applyGeo(){if(!geo) geo=defaultGeo();clampGeo(geo);Object.assign(drawer.style,{left:geo.x+"px",top:geo.y+"px",width:geo.w+"px",height:geo.h+"px"})}
function saveGeo(){store.set("paes:pip",geo)}
function openDrawer({title,key,qid,opener}){
  drawerOpener=opener||null; drawerQid=qid||null;
  drawer.setAttribute("aria-label","Pizarra: "+title);
  drawer.hidden=false; applyGeo();
  requestAnimationFrame(()=>{pad.setKey(key);padSync()});
}
/* en Practica la pizarra sigue a la pregunta que estás viendo */
function syncDrawerToQ(qid,title){
  if(drawer.hidden||!drawerQid||drawerQid===qid) return;
  drawerQid=qid; drawer.setAttribute("aria-label","Pizarra: "+title); pad.setKey("q-"+qid); padSync();
}
function closeDrawer(){drawer.hidden=true;pad.key=null;drawerQid=null;if(drawerOpener&&document.contains(drawerOpener)) drawerOpener.focus({preventScroll:true})}
document.getElementById("drawerClose").onclick=closeDrawer;
document.getElementById("pzUndo").onclick=()=>pad.undo();
document.getElementById("pzClear").onclick=()=>{const b=document.getElementById("pzClear");
  if(clearArmed){pad.clear();return}
  b.classList.add("armed");b.querySelector("span").textContent="¿Borrar todo?";clearArmed=setTimeout(resetClear,3000)};
(function pipDrag(){
  const head=document.getElementById("pipHead"), rs=document.getElementById("pipResize");
  let st=null;
  head.addEventListener("pointerdown",e=>{
    if(e.target.closest("button")) return;
    e.preventDefault(); head.setPointerCapture(e.pointerId);
    st={mx:e.clientX,my:e.clientY,x:geo.x,y:geo.y}; drawer.classList.add("dragging");
  });
  head.addEventListener("pointermove",e=>{if(!st) return;geo.x=st.x+e.clientX-st.mx;geo.y=st.y+e.clientY-st.my;clampGeo(geo);drawer.style.left=geo.x+"px";drawer.style.top=geo.y+"px"});
  const end=()=>{if(!st) return;st=null;drawer.classList.remove("dragging");saveGeo()};
  head.addEventListener("pointerup",end); head.addEventListener("pointercancel",end);
  let rz=null;
  rs.addEventListener("pointerdown",e=>{e.preventDefault();rs.setPointerCapture(e.pointerId);rz={mx:e.clientX,my:e.clientY,w:geo.w,h:geo.h};drawer.classList.add("dragging")});
  rs.addEventListener("pointermove",e=>{if(!rz) return;geo.w=rz.w+e.clientX-rz.mx;geo.h=rz.h+e.clientY-rz.my;clampGeo(geo);applyGeo()});
  const rend=()=>{if(!rz) return;rz=null;drawer.classList.remove("dragging");saveGeo()};
  rs.addEventListener("pointerup",rend); rs.addEventListener("pointercancel",rend);
  window.addEventListener("resize",()=>{if(!drawer.hidden) applyGeo()});
})();
function inkDots(){document.querySelectorAll("[data-board]").forEach(b=>b.classList.toggle("has-ink",getStrokes(b.dataset.board).length>0))}

/* hojas: temas y pruebas */
const sheet=document.getElementById("sheet"), backdrop=document.getElementById("backdrop");
let CUR=PBY[String(store.get("paes:prueba","m1"))]||PBY.m1, curTemaId=null;
function openSheet(mode,pid){
  hojaSuelta();
  sheet.classList.toggle("sheet-acct",mode==="cuenta"); sheet.classList.toggle("mn-alta",mode==="temas");
  /* Con la pantalla de registro a la vista, el formulario ya está en la página: no se abre otro igual. */
  if(mode==="cuenta"&&document.body.classList.contains("gated")){const f=document.querySelector("#gateForm input"); if(f) f.focus(); return}
  const body=document.getElementById("sheetBody"), titulo=document.getElementById("sheetTitle");
  if(mode==="cuenta"){renderAccount(body)}
  else if(mode==="mas"){titulo.textContent="Más"; hojaMas(body)}
  else if(mode==="pruebas"){
    titulo.textContent="Elige tu prueba";
    body.innerHTML=`<p class="sheet-note">Tu avance se guarda por separado en cada prueba.</p>`+PRUEBAS.map(p=>{const r=pruebaProgress(p), pct=r.n?Math.round(r.ok/r.n*100):0;
      return `<a class="trow${p===CUR?" on":""}" href="${homeHref(p)}"${p===CUR?' aria-current="true"':""}><span class="tn" style="background:${P_COL[p.id]}">${P_IC[p.id]||ICON.book}</span><span class="tname">${p.name}<small>${p.tipo} · ${p.temas.length} temas</small></span><span class="mn-pct">${pct}%</span></a>`}).join("");
  } else {
    body.innerHTML=`<div class="mn-pruebas" role="group" aria-label="Prueba">${PRUEBAS.map(x=>`<button type="button" class="mn-pr" data-pr="${x.id}" style="--dc:${P_COL[x.id]}" aria-pressed="false" aria-label="${x.name}">${x.short}</button>`).join("")}</div><div class="mn-mapa" id="mnMapa"></div>`;
    body.querySelectorAll("[data-pr]").forEach(b=>b.onclick=()=>{mapaTemas(PBY[b.dataset.pr]); centraAqui()});
    mapaTemas(PBY[pid]||CUR);
  }
  sheet.hidden=false; backdrop.hidden=false; document.body.classList.add("locked");
  body.scrollTop=0; if(mode==="temas") centraAqui();   // con la hoja ya visible: antes no se puede mover
  document.getElementById("sheetClose").focus({preventScroll:true});
}
/* El tema en que estás: el que tienes abierto o el último que usaste en esa prueba */
function temaAqui(p){
  if(p===CUR&&curTemaId&&document.body.classList.contains("en-tema")) return {tid:curTemaId,tab:/(^|-)p-/.test(curH())?"p":"t"};
  const a=aquiGet(); return a&&a.pid===p.id?{tid:a.tid,tab:a.tab}:null;
}
/* Temas como la cordillera: un campamento por eje, el sendero y las mismas marcas del inicio */
function mapaTemas(p){
  const box=document.getElementById("mnMapa"), aq=temaAqui(p), E=ensOf(p); let k=0;
  const EST={hecho:"hecho",curso:"en curso",porhacer:"por hacer"};
  document.getElementById("sheetTitle").textContent=`Temas · ${p.short}`;
  document.querySelectorAll("#sheetBody [data-pr]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.pr===p.id));
  box.style.setProperty("--pc",P_COL[p.id]);
  box.innerHTML=`<div class="mn-atajos"><a class="mn-atajo" href="${homeHref(p)}">${P_IC[p.id]||ICON.home}<span>Inicio de ${p.short}</span></a>${E?`<a class="mn-atajo" href="${ensHomeHref(p)}">${ICON.flag}<span>Ensayos completos</span></a>`:""}</div>`+
    p.ejes.map(e=>{const ts=p.temas.filter(t=>t.eje===e.id); if(!ts.length) return "";
      return `<section class="camp" style="--c:${ejeColor(p,e.id)}"><h3>${ICON.tent}<span>${e.name}</span></h3><ol>${ts.map(t=>{
        const r=temaProgress(p,t), est=r.done===r.n?"hecho":r.done?"curso":"porhacer", yo=!!aq&&aq.tid===t.id;
        return `<li class="est ${r.ok===r.n?"dom":est}${yo?" sigue":""}" style="--d:${Math.min(k++,12)}"><a href="${temaHref(p,t,yo?aq.tab:"t")}" aria-label="Tema ${t.n}, ${t.name}, ${EST[est]}${yo?", estás aquí":""}"${yo?' aria-current="step"':""}><span class="est-m" style="--f:${r.n?Math.round(r.done/r.n*100):0}" aria-hidden="true">${est==="hecho"?ICON.check:""}</span><span class="est-t">${yo?"<em>Estás aquí</em>":""}<b>${t.n}. ${t.name}</b></span></a></li>`}).join("")}</ol></section>`}).join("");
  box.classList.remove("mn-nuevo"); void box.offsetWidth; box.classList.add("mn-nuevo");   // fundido corto y el sendero se dibuja
}
/* deja el tema actual al medio de la hoja (mueve la hoja, no la página) */
function centraAqui(){
  const body=document.getElementById("sheetBody"), el=body.querySelector(".est.sigue");
  if(!el){body.scrollTop=0;return}
  body.scrollTop+=el.getBoundingClientRect().top-body.getBoundingClientRect().top-(body.clientHeight-el.offsetHeight)/2;
}
/* "Más": todo lo que no es la lección, en dos grupos */
function hojaMas(body){
  const p=CUR, h=curH(), n=repCuenta();
  const aqui=/(^|-)ensayos$|^ens-/.test(h)?"ensayos":/(^|-)crear$/.test(h)?"crear":h;
  let k=0;
  const it=(id,ic,txt,col,href,extra)=>`<a class="mn-it" href="${href}" style="--c:${col};--d:${k++}"${aqui===id?' aria-current="page"':""}><span class="mn-ic" aria-hidden="true">${ic}</span><span class="mn-tx">${txt}</span>${extra||""}</a>`;
  body.innerHTML=`<h4 class="mn-g">Entrenar</h4><div class="mn-gr">
    <button type="button" class="mn-it" id="mnTemas" style="--c:${P_COL[p.id]};--d:${k++}"><span class="mn-ic" aria-hidden="true">${ICON.tent}</span><span class="mn-tx">Temas de ${p.short}</span></button>
    ${ensOf(p)?it("ensayos",ICON.flag,"Ensayos","var(--sol)",ensHomeHref(p)):""}
    ${it("repaso",ICON.rep,"Repaso","var(--accent)",L("repaso"),n?`<b class="mn-n">${n}<span class="sr-only"> por repasar</span></b>`:"")}
    ${it("desafio",ICON.flame,"Desafío de hoy","#ffb07a",L("desafio"))}
    ${it("semanal",ICON.week,"Mini-ensayo semanal","#b9a3ff",L("semanal"))}
    ${it("crear",ICON.plus,"Crea tu ensayo","#7fdbe8",L(p.id+"-crear"))}
  </div><h4 class="mn-g">Tu meta</h4><div class="mn-gr">
    ${it("me-alcanza",ICON.goal,"¿Me alcanza?","var(--mint)",L("me-alcanza"))}
    ${it("meta",ICON.peak,"Mi meta","#ff9ccf",L("meta"))}
  </div>
  <nav class="mn-pie" aria-label="Otras páginas"><a href="${L("")}"${aqui===""?' aria-current="page"':""}>Portada</a><a href="${L("planes")}"${aqui==="planes"?' aria-current="page"':""}>Planes</a></nav>`;
  document.getElementById("mnTemas").onclick=()=>openSheet("temas");
}
function closeSheet(){if(PATHS&&curH()==="login"){history.replaceState(null,"",L("")); routedPath=location.pathname} hojaSuelta(); sheet.hidden=true;backdrop.hidden=true;document.body.classList.remove("locked")}
document.getElementById("sheetClose").onclick=hojaBajar;
backdrop.onclick=hojaBajar;
document.getElementById("pick").onclick=()=>openSheet("pruebas");
document.getElementById("acct").onclick=()=>openSheet("cuenta");
document.addEventListener("keydown",e=>{if(e.key!=="Escape") return; if(!sheet.hidden) hojaBajar(); else if(!drawer.hidden) closeDrawer()});

/* ---------- hojas: Atrás las cierra, se arrastran hacia abajo y devuelven el foco ----------
   Se resuelve aquí mirando el atributo "hidden" de la hoja, porque varias pantallas la abren por su cuenta. */
let hojaAbierta=false, hojaPend=0, hojaVolviendo=false, hojaFoco=null, hojaRuta="", hojaBaja=0;
const quieto=()=>window.matchMedia("(prefers-reduced-motion:reduce)").matches;
const aquiRuta=()=>location.pathname+location.hash;
if(PATHS&&conHoja()){history.replaceState(null,"",location.href); history.scrollRestoration="auto"}   // se recargó con una hoja abierta
const anotaFoco=e=>{const el=e.target.closest&&e.target.closest("a[href],button,input,select,textarea,summary,[tabindex]"); if(el&&!sheet.contains(el)) hojaFoco=el};
document.addEventListener("focusin",anotaFoco); document.addEventListener("click",anotaFoco,true);
function hojaEstado(){
  const abierta=!sheet.hidden;
  if(abierta){
    if(PATHS&&curH()!=="login"&&!conHoja()){
      history.scrollRestoration="manual"; history.replaceState({y:Math.round(window.scrollY)},"",location.href); history.pushState({hoja:1},"",location.href)}
    if(!hojaAbierta){hojaRuta=aquiRuta(); sheet.setAttribute("aria-modal","true")}
  } else if(PATHS&&conHoja()){hojaVolviendo=true; history.back()}
  [".topbar",".layout",".appbar",".skip","#drawer","#focoFab"].forEach(q=>{const el=document.querySelector(q); if(el) el.inert=abierta});
  if(!abierta&&hojaAbierta&&hojaRuta===aquiRuta()){
    const a=document.activeElement, f=hojaFoco&&(hojaFoco.isConnected?hojaFoco:hojaFoco.id&&document.getElementById(hojaFoco.id));
    if(f&&(!a||a===document.body||sheet.contains(a))) f.focus({preventScroll:true})}
  hojaAbierta=abierta;
}
new MutationObserver(()=>{clearTimeout(hojaPend); hojaPend=setTimeout(hojaEstado,0)}).observe(sheet,{attributes:true,attributeFilter:["hidden"]});
/* quita lo que dejó un arrastre o una bajada */
function hojaSuelta(){clearTimeout(hojaBaja); sheet.style.cssText=""; backdrop.style.cssText=""}
/* cerrar con la mano (Cerrar, fondo, Escape o arrastre): baja y recién ahí se cierra */
function hojaBajar(){
  if(sheet.hidden) return; clearTimeout(hojaBaja);
  if(quieto()){closeSheet();return}
  sheet.style.animation="none"; sheet.style.transition="transform .18s ease-in,opacity .18s ease-in"; backdrop.style.transition="opacity .18s ease-in";
  void sheet.offsetHeight;
  sheet.style.transform="translateY(100%)"; sheet.style.opacity="0"; backdrop.style.opacity="0";
  hojaBaja=setTimeout(closeSheet,180);
}
/* arrastrar desde la manija o el título: la hoja sigue al dedo; pasados 80 px se va, si no vuelve */
[sheet.querySelector(".grab"),sheet.querySelector(".sheet-head")].forEach(z=>{
  let y0=null, dy=0, id=null;
  z.addEventListener("pointerdown",e=>{if(e.button>0||y0!==null||e.target.closest("button")) return;
    y0=e.clientY; dy=0; id=e.pointerId; z.setPointerCapture(id); clearTimeout(hojaBaja);
    sheet.style.animation="none"; sheet.style.transition=backdrop.style.transition="none"});
  z.addEventListener("pointermove",e=>{if(y0===null||e.pointerId!==id) return;
    const d=e.clientY-y0; dy=d>0?d:Math.max(-24,d/4);
    sheet.style.transform=`translateY(${dy}px)`; backdrop.style.opacity=1-Math.max(0,dy)/(sheet.offsetHeight||1)*.8});
  const fin=e=>{if(y0===null||e.pointerId!==id) return; y0=null;
    if(e.type==="pointerup"&&dy>80){hojaBajar();return}
    if(!quieto()){sheet.style.transition="transform .2s var(--ease)"; backdrop.style.transition="opacity .2s"}
    sheet.style.transform=""; backdrop.style.opacity=""};
  ["pointerup","pointercancel","lostpointercapture"].forEach(t=>z.addEventListener(t,fin));
});

/* ======================= páginas legales y datos ======================= */
const CFG=Object.assign({contacto:"",supabaseUrl:"",supabaseKey:"",exigirCuenta:"todo",adManagerIzq:"",adManagerDer:"",adsenseCliente:"",adsenseSlotIzq:"",adsenseSlotDer:"",anunciosDemo:false,estadisticasCloudflare:""},window.PAES_CONFIG||{});
const CUENTAS_CF=CFG.cuentas==="cloudflare";   /* cuentas en el propio sitio (Cloudflare) en vez de Supabase */
const STATS_ON=/^[a-f0-9]{32}$/.test(String(CFG.estadisticasCloudflare));
/* Anuncios: Google Ad Manager (rutas como "/1234567/paes_izquierda") o AdSense (ca-pub-… y números de bloque). Si están los dos, se usa Ad Manager. */
const GAM_RE=/^\/\d{3,15}(\/[A-Za-z0-9_.\-]{1,100}){1,5}$/;
const ADS_GAM=GAM_RE.test(String(CFG.adManagerIzq))&&GAM_RE.test(String(CFG.adManagerDer));
const ADS_ADSENSE=!ADS_GAM&&/^ca-pub-\d{10,20}$/.test(String(CFG.adsenseCliente))&&/^\d{6,12}$/.test(String(CFG.adsenseSlotIzq))&&/^\d{6,12}$/.test(String(CFG.adsenseSlotDer));
const ADS_REAL=ADS_GAM||ADS_ADSENSE;
const ACCOUNT_MODE=["todo","practica","no"].includes(CFG.exigirCuenta)?CFG.exigirCuenta:"todo";
const SITE={name:"DalePAES",contact:String(CFG.contacto||"").trim(),updated:"29 de diciembre de 2026"};
const contactHTML=()=>/^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i.test(SITE.contact)?`<a href="mailto:${esc(SITE.contact)}">${esc(SITE.contact)}</a>`:`<b>(correo de contacto pendiente)</b>`;
const validContact=()=>/^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i.test(SITE.contact);
const reportHref=(p,t,i,id)=>"mailto:"+SITE.contact+"?subject="+encodeURIComponent(`Error en ${p.short} · ${t.name} · pregunta ${i+1}`)+"&body="+encodeURIComponent(`Código: ${id}\n\nQué está mal:\n`);
const STORAGE_PREFIXES=["m1v2:","m1:","paes:"];
function localKeys(){const ks=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(STORAGE_PREFIXES.some(p=>k.startsWith(p))) ks.push(k)}}catch(e){}return ks}
const DOCS=Object.assign(Object.create(null),{
 privacidad:{title:"Política de privacidad",body:()=>`
  <p class="doc-lead">Resumen: ${mustAccount()?(ACCOUNT_MODE==="todo"?"para usar el cuaderno":"para practicar")+" necesitas una <b>cuenta gratis</b>. De ella":"si creas una cuenta,"} solo guardamos tu <b>correo</b>, tu <b>nombre</b>, tu <b>contraseña cifrada</b> y, si lo aceptas, tu <b>avance de estudio</b>. No guardamos tu IP ni tu navegador, y no te mandamos publicidad. Si no usas tu cuenta en un año, se borra sola.${ADS_REAL?" En pantallas grandes se muestran anuncios de Google en los costados; Google sí recibe datos técnicos de tu conexión (ver punto 6).":""}</p>
  <h2>1. Quiénes somos</h2>
  <p>${SITE.name} es un proyecto independiente y gratuito de estudio para la PAES, responsable de los datos descritos aquí. Contacto: ${contactHTML()}.</p>
  <h2>2. Qué datos guardamos de tu cuenta</h2>
  <p>${mustAccount()?(ACCOUNT_MODE==="todo"?"Para usar el cuaderno debes crear una cuenta gratis (estas páginas legales se pueden leer sin cuenta).":"Para usar la sección de práctica debes crear una cuenta gratis; las lecciones se pueden leer sin cuenta."):"Crear una cuenta es opcional."} De tu cuenta guardamos solo:</p>
  <ul><li><b>Correo:</b> para que entres a tu cuenta. No lo usamos para mandarte publicidad ni lo compartimos.</li><li><b>Nombre:</b> para saludarte en la página. Puede ser solo tu primer nombre o un apodo.</li><li><b>Contraseña cifrada:</b> la transformamos con bcrypt antes de guardarla. Es un proceso de una sola vía: nadie, ni siquiera nosotros, puede ver tu contraseña.</li><li><b>Avance de estudio</b> (solo si lo aceptas al entrar o en <b>Mi cuenta</b>): qué alternativa marcaste en cada pregunta, tus ensayos y su historial de puntajes. Los dibujos de la pizarra no se suben: quedan solo en tu dispositivo.</li><li><b>Día de tu último ingreso:</b> solo la fecha, sin hora. Sirve únicamente para borrar las cuentas que nadie usa.</li></ul>
  <p>Las cuentas creadas antes del 11 de noviembre de 2026 tenían un usuario y una región en vez de correo y nombre. Al entrar, se les pide agregar correo y nombre, y en ese momento borramos su usuario y su región.</p>
  <p>Para proteger tu cuenta de ataques, también se guardan dos datos técnicos: cuántos intentos fallidos de inicio de sesión lleva y, si corresponde, hasta cuándo está bloqueada (se bloquea 15 minutos tras 5 intentos fallidos).</p>
  <p><b>No guardamos</b> tu dirección IP, tu navegador o dispositivo, tu apellido ni tu fecha de nacimiento. Tampoco registramos a qué hora entras ni qué páginas visitas.</p>
  <h2>3. Para qué los usamos</h2>
  <ul><li>Correo y contraseña: para que puedas entrar a tu cuenta.</li><li>Nombre: para saludarte dentro de la página.</li><li>Avance: para que lo recuperes en cualquier dispositivo donde inicies sesión. Nadie más lo ve y no lo usamos para nada más.</li></ul>
  <p>No vendemos, arrendamos ni compartimos tus datos con nadie, ni los usamos para publicidad.</p>
  <h2>4. Dónde se guardan y por cuánto tiempo</h2>
  <p>Las cuentas se guardan en una base de datos de ${CUENTAS_CF?"Cloudflare":"Supabase"}, nuestro proveedor, cuyos servidores pueden estar fuera de Chile. Se conservan mientras tengas la cuenta: puedes borrarla en cualquier momento desde <b>Mi cuenta</b> y se elimina para siempre, con tu avance. <b>Si no inicias sesión durante un año, la cuenta y su avance se borran solos.</b> En <b>Mi cuenta</b> también puedes borrar solo tu avance o dejar de guardarlo.</p>${CUENTAS_CF?`
  <p>Cloudflare conserva copias automáticas de seguridad de la base por hasta 30 días; lo que borras también desaparece de ellas al cumplirse ese plazo. Antes las cuentas estaban en Supabase, donde queda una copia de respaldo que borraremos a más tardar 30 días después del cambio.</p>`:""}
  <p>Como cualquier servicio en internet, ${CUENTAS_CF?"Cloudflare (que aloja el sitio y las cuentas) procesa":"Supabase y Cloudflare (que aloja el sitio) procesan"} datos técnicos de cada conexión (como la dirección IP) para entregar la página y protegerse de ataques, y ${CUENTAS_CF?"los conserva":"los conservan"} por un tiempo limitado según sus propias políticas. Nosotros no los guardamos en nuestra base de datos ni los usamos.</p>
  <h2>5. Qué se guarda en tu dispositivo</h2>
  <p>Tu avance queda en el <b>almacenamiento local</b> de tu navegador: las alternativas que marcaste, lo que dibujaste en la pizarra, la última prueba que abriste y, si iniciaste sesión, tu sesión (que dura 30 días). Los puntajes que escribes en «¿Me alcanza?», la carrera de «Mi meta» y la racha del «Desafío diario», tu cola del «Repaso inteligente» (qué preguntas repasar y cuándo) y los resultados del «Mini-ensayo semanal» también quedan solo en tu navegador: nunca se envían a ningún servidor. Las tarjetas de racha y de resultado son imágenes que se arman en tu dispositivo, sin nombre ni datos personales, y no se suben a ningún lado. Si no tienes cuenta, nada de esto sale de tu dispositivo. Si tienes cuenta y aceptaste guardar tu avance, las respuestas, ensayos y puntajes también se copian a tu cuenta (la pizarra no). En computadores compartidos, al cerrar sesión puedes borrar el avance de ese equipo. También recordamos en tu dispositivo dónde vas (el último tema, tramo y pregunta) y, si lo marcas, por qué fallaste una pregunta. No se envía a ningún servidor.</p>
  <div class="doc-box" id="dataBox"></div>
  <h2>6. Servicios de terceros${ADS_REAL?" y anuncios":""}</h2>
  <ul>${ADS_REAL?`<li><b>Anuncios de Google:</b> en pantallas grandes mostramos anuncios en los costados de la página. Nunca bloquean el contenido y no es obligatorio verlos. Para mostrarlos, medirlos y evitar fraudes, Google recibe tu dirección IP y datos de tu navegador y usa cookies. Pedimos a Google anuncios <b>no personalizados</b>, es decir, que no se basen en tu historial de navegación. Nosotros no recibimos de Google datos que te identifiquen. Más información en <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">cómo usa Google la información de los sitios que usan sus servicios</a>.</li>`:""}${STATS_ON?`<li><b>Estadísticas de visitas:</b> usamos Cloudflare Web Analytics para saber cuántas personas visitan el sitio, desde qué país y qué secciones se usan, siempre en forma agregada. No usa cookies, no guarda nada en tu dispositivo y no te sigue entre sitios. Ver la <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">política de privacidad de Cloudflare</a>.</li>`:""}<li><b>Fuentes tipográficas:</b> las letras vienen incluidas en el propio sitio, así que tu navegador no se conecta a Google Fonts ni a otros servidores para mostrarlas.</li><li><b>Enlaces externos:</b> las guías y pruebas oficiales están en sitios del DEMRE, del Ministerio de Educación y de otras instituciones, con sus propias políticas.</li></ul>
  <h2>7. Menores de edad</h2>
  <p>El sitio está pensado para estudiantes, muchos menores de 18 años. Para crear una cuenta debes declarar que tienes 14 años o más, o que cuentas con autorización de tu madre, padre o tutor. Pedimos el mínimo de datos: correo, nombre (puede ser solo tu primer nombre o un apodo) y contraseña.</p>
  <h2>8. Tus derechos</h2>
  <p>En Chile la protección de datos personales se rige por la Ley N° 19.628 y por la Ley N° 21.719, que entró en vigencia el 1 de diciembre de 2026. Tienes derecho a acceder a tus datos, rectificarlos, suprimirlos y oponerte a su tratamiento. En <b>Mi cuenta → Mis datos</b> puedes <b>descargar</b> todo lo que guardamos de ti, borrar tu avance o borrar tu cuenta completa. Para otras solicitudes, escríbenos; te pediremos iniciar sesión para comprobar que la cuenta es tuya.</p>
  <h2>9. Seguridad</h2>
  <ul><li>Las contraseñas se guardan con bcrypt y nunca en texto legible.</li><li>Las tablas no son accesibles desde internet: la página solo puede usar unas pocas funciones (crear cuenta, iniciar sesión, ver o completar tu cuenta, cambiar la contraseña, borrar la cuenta, y leer, guardar o borrar tu avance). Cada una exige tu sesión y solo actúa sobre tu propia cuenta.</li><li>Rechazamos las contraseñas más usadas (como 12345678) y bloqueamos la cuenta 15 minutos tras 5 intentos fallidos.</li><li>El avance que llega a la base se revisa: si no tiene la forma esperada o es demasiado grande, se rechaza.</li><li>Las sesiones van firmadas y vencen a los 30 días.</li><li>El sitio se sirve por HTTPS y su política de seguridad impide ejecutar código de otros sitios.</li></ul>
  <h2>10. Cambios</h2>
  <p>Si cambiamos esta política, actualizaremos la fecha de arriba. Si un cambio implica guardar datos nuevos, lo avisaremos antes de forma visible.</p>`},
 terminos:{title:"Términos de uso",body:()=>`
  <p class="doc-lead">Al usar ${SITE.name} aceptas estos términos. Son cortos: léelos.</p>
  <h2>1. Qué es este sitio</h2>
  <p>Material de estudio gratuito para la PAES: explicaciones, ejemplos, preguntas de práctica y enlaces a documentos oficiales. Las preguntas y textos del sitio son <b>originales, de estilo PAES</b>; no son preguntas oficiales ni filtradas.</p>
  <h2>2. Sin garantías</h2>
  <p>Hacemos nuestro mejor esfuerzo para que el contenido sea correcto y esté al día con los temarios oficiales, pero puede tener errores. No garantizamos ningún puntaje ni resultado. Las predicciones sobre qué temas saldrán son estimaciones basadas en pruebas anteriores. Ante cualquier duda, vale la información oficial del DEMRE. Si encuentras un error, avísanos.</p>
  <h2>3. No afiliación</h2>
  <p>${SITE.name} no pertenece ni está asociado al DEMRE, a la Universidad de Chile, al Ministerio de Educación ni a ninguna institución oficial. La PAES es aplicada por el DEMRE de la Universidad de Chile. Los nombres de instituciones se usan solo para identificar sus documentos.</p>
  <h2>4. Cuentas</h2>
  <ul><li>${mustAccount()?(ACCOUNT_MODE==="todo"?"Para usar el cuaderno necesitas una cuenta gratis.":"Para usar la práctica necesitas una cuenta gratis."):"La cuenta es opcional."} Es personal y eres responsable de cuidar tu contraseña.</li><li><b>Por ahora no podemos recuperar contraseñas olvidadas</b>: no conocemos tu contraseña y todavía no enviamos correos. Guárdala en un lugar seguro.</li><li>Usa un correo tuyo y no uses nombres ofensivos o que suplanten a otra persona. Podemos eliminar cuentas que no cumplan estos términos.</li><li>Puedes borrar tu cuenta cuando quieras desde <b>Mi cuenta</b>.</li></ul>
${ADS_REAL?`  <h2>5. Anuncios</h2>
  <p>El sitio se financia con anuncios de Google que aparecen a los costados en pantallas grandes. No respaldamos los productos ni servicios anunciados. No hagas clic en anuncios para ayudarnos: va contra las reglas de Google y puede dejarnos sin anuncios.</p>
`:""}  <h2>${ADS_REAL?"6":"5"}. Uso permitido</h2>
  <p>Puedes usar el sitio para estudiar, solo o con tu curso, y compartir el enlace. No está permitido:</p>
  <ul><li>Copiar el sitio o su contenido para venderlo o publicarlo como propio.</li><li>Extraer el contenido o crear cuentas de forma masiva o automatizada.</li><li>Intentar vulnerar la seguridad del sitio, acceder a cuentas ajenas o usarlo para dañar a otras personas.</li></ul>
  <h2>6. Propiedad intelectual</h2>
  <p>Los textos, explicaciones, preguntas y el diseño del sitio son de ${SITE.name}. Los documentos enlazados (pruebas oficiales, temarios y textos escolares) pertenecen a sus autores e instituciones, y se enlazan sin copiarlos.</p>
  <h2>7. Enlaces externos</h2>
  <p>No controlamos los sitios a los que enlazamos ni respondemos por su contenido o disponibilidad.</p>
  <h2>8. Disponibilidad y tu avance</h2>
  <p>El sitio puede cambiar, mejorar o dejar de estar disponible. Sin cuenta, tu avance se guarda solo en tu navegador: si borras los datos de navegación, cambias de dispositivo o usas modo incógnito, se pierde. Con cuenta (y el guardado activado), se recupera al iniciar sesión.</p>
  <h2>9. Cambios y ley aplicable</h2>
  <p>Podemos actualizar estos términos; la fecha de arriba indica la última versión. Se rigen por las leyes de Chile.</p>
  <h2>10. Contacto</h2>
  <p>${contactHTML()}</p>`},
 aviso:{title:"Aviso legal y créditos",body:()=>`
  <h2>Identificación</h2>
  <p>${SITE.name}: proyecto independiente y gratuito de preparación para la PAES. Contacto: ${contactHTML()}.</p>
  <h2>No es un sitio oficial</h2>
  <p>No representamos al DEMRE, a la Universidad de Chile ni al Ministerio de Educación. Para fechas, inscripción, resultados y temarios oficiales, revisa siempre <a href="https://demre.cl" target="_blank" rel="noopener noreferrer">demre.cl</a> y <a href="https://acceso.mineduc.cl" target="_blank" rel="noopener noreferrer">acceso.mineduc.cl</a>.</p>
  <h2>Fuentes del contenido</h2>
  <ul><li>Temarios oficiales y pruebas publicadas por el DEMRE, usados para elegir los temas y estimar cuántas preguntas salen de cada uno.</li><li>Textos escolares y recursos del Ministerio de Educación (curriculumnacional.cl), enlazados como guías.</li><li>Guías de repaso de otras instituciones educativas, enlazadas en su sitio original.</li></ul>
  <p>Las explicaciones y preguntas son originales y fueron redactadas con ayuda de inteligencia artificial a partir de los temarios públicos; no usan preguntas oficiales. Pueden contener errores: si encuentras uno, avísanos.</p>
  <h2>Servicios usados</h2>
  <p>${CUENTAS_CF?"Alojamiento del sitio y base de datos de cuentas: Cloudflare.":"Alojamiento del sitio: Cloudflare. Base de datos de cuentas: Supabase."}${STATS_ON?" Estadísticas de visitas: Cloudflare Web Analytics.":""}${ADS_REAL?" Anuncios: Google "+(ADS_GAM?"Ad Manager":"AdSense")+".":""} Tipografías: Atkinson Hyperlegible (Braille Institute), Bricolage Grotesque y Caveat, con licencia SIL Open Font License, incluidas en el propio sitio.</p>
  <h2>Accesibilidad</h2>
  <p>El sitio usa una tipografía diseñada para baja visión, buen contraste y modo oscuro automático, y se puede usar con teclado. Si algo no te funciona, escríbenos.</p>`}
});
function renderDataBox(){
  const box=document.getElementById("dataBox"); if(!box) return;
  const n=localKeys().length;
  box.innerHTML=`<h3>Tus datos en este dispositivo</h3><p>${n?`Hay <b>${n}</b> registros guardados por este sitio en tu navegador.`:"No hay nada guardado por este sitio en tu navegador."} Borrarlos no elimina tu cuenta ni el avance guardado en ella; para eso usa <b>Mi cuenta → Mis datos</b>.</p>
    <div class="doc-actions" id="delWrap">${n?`<button class="btn" type="button" id="delData">Borrar todo mi avance</button>`:""}</div>`;
  const b=document.getElementById("delData"); if(!b) return;
  b.onclick=()=>{document.getElementById("delWrap").innerHTML=`<span>Se borrarán tus respuestas y dibujos de todas las pruebas, y se cerrará tu sesión. ¿Seguro?</span><button class="btn danger" type="button" id="delYes">Sí, borrar</button><button class="btn" type="button" id="delNo">Cancelar</button>`;
    document.getElementById("delNo").onclick=renderDataBox;
    document.getElementById("delYes").onclick=()=>{localKeys().forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});location.href=L("privacidad")}};
}
function renderDoc(id){
  const d=DOCS[id]; curTemaId=null; renderSide("doc");
  document.getElementById("crumb").textContent=d.title; document.title=`${d.title} · ${SITE.name}`;
  document.getElementById("view").innerHTML=`<article class="doc"><p class="eyebrow">${SITE.name}</p><h1>${d.title}</h1><p class="doc-date">Última actualización: ${SITE.updated}</p>${d.body()}</article>`;
  renderDataBox();
  appbar([
    {icon:"swap",label:"Prueba",id:"abPrueba",onclick:()=>openSheet("pruebas")},
    {icon:"list",label:"Temas",id:"abTemas",onclick:()=>openSheet("temas")},
    {icon:"home",label:"Inicio",href:homeHref(CUR),primary:true}
  ]);
  updateScore();
}
function renderFoot(){
  const f=document.getElementById("siteFoot"); if(!f) return;
  f.innerHTML=`<nav aria-label="Información legal"><a href="${L("privacidad")}">Privacidad</a><a href="${L("terminos")}">Términos de uso</a><a href="${L("aviso")}">Aviso legal y créditos</a></nav>
  <p>${SITE.name} es un proyecto independiente y gratuito. No está afiliado al DEMRE, a la Universidad de Chile ni al Ministerio de Educación.</p>
  <p class="install" id="installBox" hidden><button class="btn" type="button" id="installBtn">Instalar la app en este dispositivo</button><small>Funciona sin internet.</small></p>`;
  if(installEvt) document.getElementById("installBox").hidden=false;
  document.getElementById("installBtn").onclick=async()=>{if(!installEvt) return; installEvt.prompt(); try{await installEvt.userChoice}catch(e){} installEvt=null; document.getElementById("installBox").hidden=true};
}
/* botón "instalar app" (Android y computador; en iPhone se instala desde Compartir → Agregar a inicio) */
let installEvt=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEvt=e;const b=document.getElementById("installBox");if(b) b.hidden=false});
window.addEventListener("appinstalled",()=>{installEvt=null;const b=document.getElementById("installBox");if(b) b.hidden=true});

/* ======================= cuentas ======================= */
/* Las cuentas viven en Supabase (db/supabase.sql) o, tras la mudanza, en el propio sitio (worker/cuentas.js y db/d1.sql):
   lo decide CFG.cuentas. En los dos casos la página solo llama a unas pocas funciones, con los mismos nombres y respuestas.
   Aquí no se cifra nada: la contraseña viaja por HTTPS y la base la transforma con bcrypt. */
const REGIONES=["Arica y Parinacota","Tarapacá","Antofagasta","Atacama","Coquimbo","Valparaíso","Metropolitana","O'Higgins","Maule","Ñuble","Biobío","La Araucanía","Los Ríos","Los Lagos","Aysén","Magallanes","Fuera de Chile"];
/* Las mismas contraseñas comunes que rechaza la base (clave_comun en supabase.sql, COMUNES en worker/cuentas.js). */
const COMMON_PW=new Set(["12345678","123456789","1234567890","12345678910","87654321","11111111","00000000","12341234","password","password1","contraseña","contrasena","qwertyui","qwerty123","asdfghjk","abcd1234","iloveyou","teamo123","chile123","chilechile","colocolo","universidad","uchile123","paes2026","paes2027","estudiante","12121212","123123123","abc12345","11223344"]);
const commonPw=pw=>COMMON_PW.has(pw.toLowerCase());
const USER_RE=/^[a-z0-9_.]{3,20}$/, TOKEN_RE=/^[0-9a-f-]{36}\.[0-9]{1,9}\.[0-9]{10}\.[0-9a-f]{64}$/;
function apiBase(){if(CUENTAS_CF) return /^https?:$/.test(location.protocol)?location.origin:null;
  const u=String(CFG.supabaseUrl||"").replace(/\/+$/,"");
  if(/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(u)) return u;
  if(/^http:\/\/127\.0\.0\.1:\d+$/.test(u)&&location.hostname==="127.0.0.1") return u;  /* solo para pruebas locales */
  return null}
const accountsOn=()=>!!apiBase()&&(CUENTAS_CF||String(CFG.supabaseKey||"").length>20);
const CORREO_RE=/^[a-z0-9._%+-]{1,64}@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,24}$/;
const limpCorreo=c=>String(c||"").trim().toLowerCase(), limpNombre=n=>String(n||"").trim().replace(/\s+/g," ");
const nombreOk=n=>n.length>=2&&n.length<=40&&/\p{L}/u.test(n)&&!/[<>"&\/\\@0-9\p{Cc}]/u.test(n);
/* Sesión guardada: correo y nombre; las cuentas antiguas traen usuario y sin correo ("completar": hay que pedirles correo y nombre). */
function okSess(s){
  if(!s||typeof s.token!=="string"||!TOKEN_RE.test(s.token)) return null;
  const correo=typeof s.correo==="string"&&CORREO_RE.test(s.correo)?s.correo:null;
  const usuario=typeof s.usuario==="string"&&USER_RE.test(s.usuario)?s.usuario:null;
  const nombre=typeof s.nombre==="string"&&nombreOk(s.nombre)?s.nombre:null;
  if(!correo&&!usuario) return null;
  return {token:s.token,correo,nombre,usuario,completar:!correo};
}
let session=okSess(store.get("paes:sesion",null));
const quien=()=>session?(session.nombre||session.correo||session.usuario||"?"):"";
/* La contraseña no puede contener el usuario ni lo que va antes de la @ del correo (igual que la base). */
const claveConNombre=(pw,usuario,correo)=>{const l=pw.toLowerCase(), loc=correo?correo.split("@")[0]:"";
  return !!(usuario&&usuario.length>=3&&l.includes(usuario))||(loc.length>=4&&l.includes(loc))};
function setSession(s){const was=!!session; session=s; if(s){store.set("paes:sesion",s);store.set("paes:visto",true)} else {try{localStorage.removeItem("paes:sesion")}catch(e){} try{localStorage.removeItem("paes:sync")}catch(e){}} renderAcctBtn(); if(mustAccount()&&was!==!!s) route(); if(s&&!was) syncNow(true)}
async function rpc(fn,args){
  const headers={"Content-Type":"application/json"};
  if(!CUENTAS_CF){const key=String(CFG.supabaseKey); headers.apikey=key; if(key.startsWith("eyJ")) headers.Authorization="Bearer "+key}
  const ctl=new AbortController(), timer=setTimeout(()=>ctl.abort(),15000), body=JSON.stringify(args);
  try{
    /* keepalive: deja terminar el envío aunque se cierre la pestaña (solo para envíos chicos) */
    const r=await fetch(CUENTAS_CF?`/api/cuentas/${fn}`:`${apiBase()}/rest/v1/rpc/${fn}`,{method:"POST",headers,body,signal:ctl.signal,credentials:"omit",cache:"no-store",referrerPolicy:CUENTAS_CF?"same-origin":"no-referrer",keepalive:body.length<60000});
    if(!r.ok) return {ok:false,error:"servidor"};
    const j=await r.json(); return j&&typeof j==="object"?j:{ok:false,error:"servidor"};
  }catch(e){return {ok:false,error:"red"}}
  finally{clearTimeout(timer)}
}
const ERR={usuario_invalido:"El usuario debe tener entre 3 y 20 caracteres: letras minúsculas, números, punto o guion bajo.",
  clave_invalida:"La contraseña debe tener entre 8 y 72 caracteres.",clave_actual:"Tu contraseña actual no es correcta.",
  no_coinciden:"Las dos contraseñas nuevas no coinciden.",misma_clave:"La contraseña nueva debe ser distinta de la actual.",
  muchos_registros:"Se están creando muchas cuentas en este momento. Espera un minuto e inténtalo de nuevo.",clave_con_usuario:"La contraseña no puede contener tu nombre de usuario.",
  usuario_ocupado:"Ese usuario ya existe. Prueba con otro.",region_invalida:"Elige una región de la lista.",
  correo_invalido:"Escribe un correo válido, como nombre@gmail.com.",correo_ocupado:"Ya hay una cuenta con ese correo. Toca «Iniciar sesión».",
  nombre_invalido:"Escribe tu nombre (2 a 40 letras, sin números ni símbolos).",clave_con_correo:"La contraseña no puede contener tu correo.",
  credenciales:"Correo o contraseña incorrectos.",sesion:"Tu sesión venció. Vuelve a iniciar sesión.",
  muchos_intentos:"Hay mucha gente entrando en este momento. Espera un minuto e inténtalo de nuevo.",mantencion:"Estamos haciendo una mejora en las cuentas. Vuelve en unos minutos: tu avance sigue guardado en este dispositivo.",
  red:"No hay conexión con el servidor. Revisa tu internet e inténtalo de nuevo.",servidor:"El servidor no respondió bien. Inténtalo en un rato.",
  clave_comun:"Esa contraseña es de las más usadas y se adivina fácil. Elige otra.",datos_invalidos:"No se pudo guardar tu avance en la cuenta. Sigue guardado en este dispositivo.",
  terminos:"Para crear la cuenta debes aceptar los términos y la política de privacidad.",edad:"Para crear la cuenta debes confirmar tu edad o la autorización de tu madre, padre o tutor."};
const errText=r=>r.error==="bloqueada"?`Demasiados intentos fallidos. Espera ${Math.max(1,Math.min(15,Number(r.minutos)||15))} minutos e inténtalo de nuevo.`:(ERR[r.error]||ERR.servidor);
const ICON_USER='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>';
function renderAcctBtn(){const b=document.getElementById("acct"); if(!b) return;
  b.classList.toggle("in",!!session);
  b.innerHTML=session?`<span>${esc(quien()[0].toUpperCase())}</span>`:ICON_USER;
  b.setAttribute("aria-label",session?`Mi cuenta: ${quien()}`:"Mi cuenta");}
let acctTab="login", acctPane="cuenta";
function renderAccount(body){
  document.getElementById("sheetTitle").textContent="Mi cuenta";
  if(!accountsOn()){
    body.innerHTML=`<p class="sheet-note">Las cuentas todavía no están activadas en este sitio. Puedes usar todo el cuaderno sin cuenta: tu avance se guarda en este dispositivo.</p>`;return}
  if(session&&session.completar){renderCompletar(body);return}
  if(session){
    const PANE=k=>`class="acct-p" data-p="${k}"${acctPane===k?"":" hidden"}`;
    body.innerHTML=`<div class="acct-wrap"><nav class="acct-nav" role="tablist" aria-label="Secciones de mi cuenta"><button type="button" role="tab" data-ap="cuenta" aria-selected="${acctPane==="cuenta"}" class="${acctPane==="cuenta"?"on":""}"><span aria-hidden="true">${ICON.user}</span>Mi cuenta</button><button type="button" role="tab" data-ap="datos" aria-selected="${acctPane==="datos"}" class="${acctPane==="datos"?"on":""}"><span aria-hidden="true">${ICON.doc}</span>Mis datos</button><button type="button" role="tab" data-ap="clave" aria-selected="${acctPane==="clave"}" class="${acctPane==="clave"?"on":""}"><span aria-hidden="true">${ICON.key}</span>Contraseña</button><button type="button" role="tab" data-ap="borrar" aria-selected="${acctPane==="borrar"}" class="${acctPane==="borrar"?"on":""} ap-danger"><span aria-hidden="true">${ICON.trash}</span>Borrar cuenta</button></nav>
    <div class="acct-main"><div ${PANE("cuenta")}><div class="acct-card"><span class="avatar">${esc(quien()[0].toUpperCase())}</span><div><b>${esc(session.nombre||session.usuario||"")}</b><small>${esc(session.correo||"")}</small></div></div>
    <div class="sync-box"><p id="syncLine" class="sync-line" role="status"></p>${avOn()?`<button class="btn" type="button" id="syncGo">Guardar ahora</button>`:`<button class="btn primary" type="button" id="avOnBtn">Activar</button>`}</div>
    <label class="chk"><input type="checkbox" id="logoutWipe"><span>Al cerrar sesión, borrar también mi avance de este dispositivo. <small>${avOn()?"Recomendado en computadores compartidos: queda a salvo en tu cuenta.":"Ojo: como el guardado en la cuenta está desactivado, ese avance se perdería."}</small></span></label>
    <button class="btn wide" type="button" id="logout">Cerrar sesión</button></div>
    <div ${PANE("datos")}><h4 class="acct-h">Mis datos</h4>
      <p class="sheet-note">Tu cuenta guarda solo: tu correo, tu nombre, tu contraseña cifrada, el día de tu último ingreso (sin hora) y tu avance de estudio (respuestas, ensayos y puntajes). Nada de IP ni datos del navegador. Si no entras por más de un año, la cuenta se borra sola.</p>
      <button class="btn wide" type="button" id="dlData">Descargar mis datos</button>
      ${avOn()?`<button class="btn wide" type="button" id="avOffBtn" style="margin-top:8px">Dejar de guardar mi avance en la cuenta</button>`:""}
      <div id="wipeWrap" style="margin-top:8px"><button class="btn wide" type="button" id="wipeAv">Empezar de cero: borrar mi avance</button></div>
    </div>
    <div ${PANE("clave")}><h4 class="acct-h">Cambiar contraseña</h4>
      <form id="pwForm" class="acct-form" novalidate>
        <label>Contraseña actual<input id="pwOld" type="password" autocomplete="current-password" maxlength="72" required></label>
        <label>Contraseña nueva<input id="pwNew" type="password" autocomplete="new-password" maxlength="72" required></label>
        <label>Repite la contraseña nueva<input id="pwNew2" type="password" autocomplete="new-password" maxlength="72" required></label>
        <small>Al cambiarla se cierran tus sesiones en otros dispositivos.</small>
        <p class="form-err" id="pwErr" role="alert"></p>
        <button class="btn primary wide" type="submit" id="pwGo">Cambiar contraseña</button>
      </form></div>
    <div ${PANE("borrar")}><div class="danger-zone"><h4 class="acct-h">Borrar mi cuenta</h4>
      <p>Se eliminan para siempre tu correo, tu nombre, tu contraseña y el avance guardado en tu cuenta. No se puede deshacer.</p>
      <form id="delForm" class="acct-form" novalidate>
        <label>Escribe tu contraseña para confirmar<input id="delPass" type="password" autocomplete="current-password" maxlength="72" required></label>
        <p class="form-err" id="delErr" role="alert"></p>
        <button class="btn danger wide" type="submit" id="delGo">Borrar mi cuenta para siempre</button>
      </form></div></div></div></div>`;
    body.querySelectorAll("[data-ap]").forEach(b=>b.onclick=()=>{acctPane=b.dataset.ap;
      body.querySelectorAll("[data-ap]").forEach(x=>{const on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-selected",on)});
      body.querySelectorAll(".acct-p").forEach(p=>p.hidden=p.dataset.p!==acctPane)});
    renderSyncLine();
    const sg=document.getElementById("syncGo"); if(sg) sg.onclick=()=>syncNow();
    const on=document.getElementById("avOnBtn"); if(on) on.onclick=()=>{store.set(AV_OK,true);renderAccount(body);syncNow(true)};
    const off=document.getElementById("avOffBtn"); if(off) off.onclick=()=>{store.set(AV_OK,"no");renderAccount(body)};
    document.getElementById("logout").onclick=async e=>{
      const b=e.currentTarget, wipe=document.getElementById("logoutWipe").checked;
      b.disabled=true; b.textContent="Guardando tu avance…";
      const saved=avOn()?await syncNow():true;
      if(wipe&&!saved){b.disabled=false;b.textContent="Cerrar sesión";
        document.getElementById("syncLine").textContent="No pude guardar tu avance en la cuenta (¿sin internet?). Para no perderlo, no lo borré. Inténtalo de nuevo con conexión.";return}
      setSession(null);
      if(wipe){wipeStudyLocal();localKeys().filter(k=>k.startsWith("m1v2:board:")||k===TOMB_KEY||k===AV_OK).forEach(k=>{try{localStorage.removeItem(k)}catch(_){}});location.href=L("inicio");return}
      if(document.contains(body)&&!body.closest("[hidden]")) renderAccount(body)};
    document.getElementById("dlData").onclick=async()=>{await syncNow();downloadMyData()};
    document.getElementById("wipeAv").onclick=()=>{
      document.getElementById("wipeWrap").innerHTML=`<p class="sheet-note">Se borran tus respuestas, ensayos y puntajes <b>de tu cuenta y de este dispositivo</b>. Tu cuenta sigue existiendo. No se puede deshacer.</p><div class="doc-actions"><button class="btn danger" type="button" id="wipeYes">Sí, borrar mi avance</button><button class="btn" type="button" id="wipeNo">Cancelar</button></div>`;
      document.getElementById("wipeNo").onclick=()=>renderAccount(body);
      document.getElementById("wipeYes").onclick=async()=>{
        const r=await rpc("borrar_avance",{p_token:session.token});
        if(!r.ok){if(r.error==="sesion"){setSession(null);renderAccount(body);return} document.getElementById("wipeWrap").innerHTML=`<p class="form-err">${esc(errText(r))}</p>`;return}
        wipeStudyLocal(); location.reload()}};
    document.getElementById("pwForm").onsubmit=async e=>{e.preventDefault();
      const er=document.getElementById("pwErr"), go=document.getElementById("pwGo");
      const old=document.getElementById("pwOld").value, nw=document.getElementById("pwNew").value, nw2=document.getElementById("pwNew2").value;
      let bad=null;
      if(!old) bad="clave_actual";
      else if(nw.length<8||new TextEncoder().encode(nw).length>72) bad="clave_invalida";
      else if(nw!==nw2) bad="no_coinciden";
      else if(nw===old) bad="misma_clave";
      else if(claveConNombre(nw,session.usuario,session.correo)) bad=session.correo?"clave_con_correo":"clave_con_usuario";
      else if(commonPw(nw)) bad="clave_comun";
      if(bad){er.textContent=ERR[bad];er.classList.remove("ok");return}
      go.disabled=true; go.textContent="Cambiando…"; er.textContent="";
      const r=await rpc("cambiar_clave",{p_token:session.token,p_clave_actual:old,p_clave_nueva:nw});
      go.disabled=false; go.textContent="Cambiar contraseña";
      if(r.ok&&typeof r.token==="string"&&TOKEN_RE.test(r.token)){session.token=r.token;store.set("paes:sesion",session);
        e.target.reset();er.classList.add("ok");er.textContent="Listo: tu contraseña cambió.";return}
      if(r.error==="sesion"){setSession(null);if(document.contains(body)&&!body.closest("[hidden]")) renderAccount(body);return}
      er.classList.remove("ok");er.textContent=errText(r)};
    document.getElementById("delForm").onsubmit=async e=>{e.preventDefault();
      const go=document.getElementById("delGo"), er=document.getElementById("delErr"), pw=document.getElementById("delPass").value;
      if(!pw){er.textContent="Escribe tu contraseña.";return}
      go.disabled=true; go.textContent="Borrando…"; er.textContent="";
      const r=await rpc("borrar_cuenta",{p_token:session.token,p_clave:pw});
      if(r.ok){body.innerHTML=`<p class="sheet-note"><b>Tu cuenta fue eliminada.</b> Tu avance en este dispositivo no se borró.</p>`;const keep=mustAccount();session=null;try{localStorage.removeItem("paes:sesion")}catch(e){}renderAcctBtn();if(keep) setTimeout(route,1800);return}
      if(r.error==="sesion"){setSession(null);renderAccount(body);return}
      er.textContent=errText(r); go.disabled=false; go.textContent="Borrar mi cuenta para siempre"};
    return;
  }
  const signup=acctTab==="signup";
  body.innerHTML=`<div class="acct-tabs" role="tablist"><button type="button" role="tab" data-tab="login" aria-selected="${!signup}" class="${signup?"":"on"}">Iniciar sesión</button><button type="button" role="tab" data-tab="signup" aria-selected="${signup}" class="${signup?"on":""}">Crear cuenta</button></div>
  <form id="acctForm" class="acct-form" novalidate>
    ${signup?`<label>Nombre<input id="fName" autocomplete="given-name" maxlength="40" required></label>`:""}
    <label>Correo<input id="fUser" type="${signup?"email":"text"}" autocomplete="${signup?"email":"username"}" maxlength="254" autocapitalize="none" autocorrect="off" spellcheck="false" inputmode="email" required></label>
    ${signup?"":`<small>Si tu cuenta es antigua y no tiene correo, escribe tu usuario.</small>`}
    <label>Contraseña<span class="pw"><input id="fPass" type="password" autocomplete="${signup?"new-password":"current-password"}" maxlength="72" required><button class="btn" type="button" id="pwShow" aria-label="Mostrar contraseña">Ver</button></span></label>
    ${signup?`<small>Mínimo 8 caracteres. <b>Por ahora no se puede recuperar si la olvidas</b>: guárdala bien.</small>
    <label class="chk"><input type="checkbox" id="fTerms"><span>Acepto los <a href="${L("terminos")}">términos de uso</a> y la <a href="${L("privacidad")}">política de privacidad</a>.</span></label>
    <label class="chk"><input type="checkbox" id="fAge"><span>Tengo 14 años o más, o cuento con autorización de mi madre, padre o tutor.</span></label>`:""}
    ${signup?`<div class="hp" aria-hidden="true"><label>No completes este campo<input id="fWeb" tabindex="-1" autocomplete="off"></label></div>`:""}
    <p class="form-err" id="fErr" role="alert"></p>
    <button class="btn primary wide" type="submit" id="fGo">${signup?"Crear cuenta":"Entrar"}</button>
    <small>Con la sesión iniciada, tu avance (respuestas, ensayos y puntajes) se guarda en tu cuenta para que no lo pierdas al cambiar de dispositivo. Puedes desactivarlo o borrarlo en <b>Mi cuenta</b>.</small>
  </form>
  <p class="sheet-note">${signup?"Solo guardamos tu correo, tu nombre, tu contraseña cifrada y tu avance de estudio. Nada de IP ni datos del navegador. No te mandamos publicidad.":mustAccount()?"¿Primera vez? Toca <b>Crear cuenta</b>: es gratis.":"La cuenta es opcional: puedes estudiar sin ella."}</p>`;
  body.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{acctTab=b.dataset.tab;renderAccount(body)});
  const pass=document.getElementById("fPass");
  document.getElementById("pwShow").onclick=e=>{const show=pass.type==="password";pass.type=show?"text":"password";e.currentTarget.textContent=show?"Ocultar":"Ver";e.currentTarget.setAttribute("aria-label",show?"Ocultar contraseña":"Mostrar contraseña")};
  document.getElementById("acctForm").onsubmit=async e=>{e.preventDefault();
    const er=document.getElementById("fErr"), go=document.getElementById("fGo");
    const user=limpCorreo(document.getElementById("fUser").value), pw=pass.value, nombre=signup?limpNombre(document.getElementById("fName").value):"";
    let bad=null;
    if(signup&&!nombreOk(nombre)) bad="nombre_invalido";
    else if(signup&&!CORREO_RE.test(user)) bad="correo_invalido";
    else if(!signup&&!CORREO_RE.test(user)&&!USER_RE.test(user)) bad="credenciales";
    else if(signup&&(pw.length<8||new TextEncoder().encode(pw).length>72)) bad="clave_invalida";
    else if(signup&&claveConNombre(pw,null,user)) bad="clave_con_correo";
    else if(signup&&commonPw(pw)) bad="clave_comun";
    else if(!signup&&!pw) bad="credenciales";
    else if(signup&&!document.getElementById("fTerms").checked) bad="terminos";
    else if(signup&&!document.getElementById("fAge").checked) bad="edad";
    if(!bad&&signup&&document.getElementById("fWeb").value) bad="servidor";   /* campo trampa: solo lo llenan los bots */
    if(bad){er.textContent=ERR[bad];return}
    go.disabled=true; go.textContent=signup?"Creando…":"Entrando…"; er.textContent="";
    const r=signup?await rpc("registrar",{p_correo:user,p_nombre:nombre,p_clave:pw})
                  :await rpc("iniciar_sesion",{p_usuario:user,p_clave:pw});
    const s=r.ok?okSess(r):null;
    if(s){store.set(AV_OK,true); setSession(s); if(document.contains(body)&&!body.closest("[hidden]")) renderAccount(body); return}
    er.textContent=errText(r); go.disabled=false; go.textContent=signup?"Crear cuenta":"Entrar";
  };
}
/* Cuentas antiguas (usuario + región): la primera vez se les pide correo y nombre. Al guardarlos se borran su usuario y su región. */
function renderCompletar(body){
  document.getElementById("sheetTitle").textContent="Completa tu cuenta";
  body.innerHTML=`<form id="cmpForm" class="acct-form" novalidate>
    <p class="sheet-note"><b>Hola, ${esc(session.usuario||"")}.</b> Ahora las cuentas de ${SITE.name} usan <b>correo y nombre</b>. Agrégalos para seguir: desde ahora entrarás con tu correo, y borraremos tu usuario y tu región. Tu avance no se pierde.</p>
    <label>Nombre<input id="cName" autocomplete="given-name" maxlength="40" required></label>
    <label>Correo<input id="cMail" type="email" autocomplete="email" maxlength="254" autocapitalize="none" autocorrect="off" spellcheck="false" inputmode="email" required></label>
    <label>Tu contraseña actual (para confirmar)<input id="cPass" type="password" autocomplete="current-password" maxlength="72" required></label>
    <p class="form-err" id="cErr" role="alert"></p>
    <button class="btn primary wide" type="submit" id="cGo">Guardar y seguir</button>
    <button class="btn wide" type="button" id="cOut">Cerrar sesión</button>
  </form>`;
  document.getElementById("cOut").onclick=()=>setSession(null);
  document.getElementById("cmpForm").onsubmit=async e=>{e.preventDefault();
    const er=document.getElementById("cErr"), go=document.getElementById("cGo");
    const nombre=limpNombre(document.getElementById("cName").value), correo=limpCorreo(document.getElementById("cMail").value), pw=document.getElementById("cPass").value;
    const bad=!nombreOk(nombre)?"nombre_invalido":!CORREO_RE.test(correo)?"correo_invalido":!pw?"clave_actual":null;
    if(bad){er.textContent=ERR[bad];return}
    go.disabled=true; go.textContent="Guardando…"; er.textContent="";
    const r=await rpc("completar_cuenta",{p_token:session.token,p_correo:correo,p_nombre:nombre,p_clave:pw});
    const s=r.ok?okSess(r):null;
    if(s&&!s.completar){setSession(s); route(); if(document.contains(body)&&!body.closest("[hidden]")) renderAccount(body); return}
    if(r.error==="sesion"){setSession(null);return}
    er.textContent=errText(r); go.disabled=false; go.textContent="Guardar y seguir"};
}
const mustAccount=()=>accountsOn()&&ACCOUNT_MODE!=="no";
const gated=kind=>mustAccount()&&(!session||session.completar)&&(ACCOUNT_MODE==="todo"||kind==="p");
let gateTabSet=false;
function renderGate(){
  document.body.classList.add("gated"); curTemaId=null;
  if(!document.body.dataset.cielo) document.body.dataset.cielo="prueba";
  document.getElementById("crumb").textContent=session?"Completa tu cuenta":"Crea tu cuenta"; document.title="DalePAES · Crea tu cuenta gratis";
  if(!gateTabSet){gateTabSet=true; if(!store.get("paes:visto",false)) acctTab="signup"}
  document.getElementById("view").innerHTML=`<section class="gate">
    <div class="gate-intro">
      <h1>${session?"Completa tu cuenta":"Crea tu cuenta gratis"}</h1>
      <p>Así guardas tu avance. Solo nombre, correo y contraseña.</p>
    </div>
    <div class="gate-form" id="gateForm"></div>
  </section>`;
  renderAccount(document.getElementById("gateForm"));
  document.getElementById("appbar").innerHTML="";
}
async function checkSession(){
  if(!session||!accountsOn()) return;
  const r=await rpc("mi_cuenta",{p_token:session.token});
  const s=r.ok?okSess(Object.assign({},r,{token:typeof r.token==="string"&&TOKEN_RE.test(r.token)?r.token:session.token})):null;
  if(s){const cambio=s.completar!==session.completar; setSession(s); if(cambio&&mustAccount()) route(); syncNow(true)}
  else if(r.error==="sesion") setSession(null);
}

/* ======================= avance guardado en la cuenta ======================= */
/* Con la sesión iniciada, el avance (respuestas de práctica, ensayos e historial de puntajes) se copia a la cuenta.
   Cada dispositivo tiene su copia; al sincronizar se mezclan, así que no se pierde nada al cambiar de celular a computador.
   Los dibujos de la pizarra NO se suben: quedan solo en el dispositivo. */
const TOMB_KEY="paes:borrados", HIST_KEY="paes:historial", SYNC_KEY="paes:sync", AV_OK="paes:avance-ok";
/* El guardado en la cuenta se activa solo si la persona lo acepta (al entrar o con el aviso). */
const avOn=()=>store.get(AV_OK,null)===true;
const ENS_ID_RE=/^[a-z0-9]{1,8}-\d{1,2}$/;
function cleanHist(h){
  if(!Array.isArray(h)) return [];
  return h.filter(x=>x&&typeof x==="object"&&typeof x.e==="string"&&ENS_ID_RE.test(x.e)&&Number.isFinite(x.f)&&x.f>0
      &&Number.isInteger(x.ok)&&x.ok>=0&&x.ok<=200&&Number.isInteger(x.n)&&x.n>0&&x.n<=200
      &&(x.pts===null||(Number.isInteger(x.pts)&&x.pts>=0&&x.pts<=1000))&&Number.isInteger(x.pct)&&x.pct>=0&&x.pct<=100&&Number.isFinite(x.el)&&x.el>=0)
    .map(x=>({e:x.e,f:Math.round(x.f),ok:x.ok,n:x.n,pts:x.pts,pct:x.pct,el:Math.min(Math.round(x.el),86400)})).slice(-300);
}
const getHist=()=>cleanHist(store.get(HIST_KEY,[]));
/* Para mezclar bien dos dispositivos se guarda CUÁNDO pasó cada cosa:
   "paes:resp-t" = hora de cada respuesta de práctica; "paes:borrados" = hora en que se borró algo
   (con "Intentar de nuevo" o "Repetir ensayo"). Gana lo más reciente: lo borrado no revive y lo nuevo no se pierde. */
const RT_KEY="paes:resp-t", KEEP_DEL=120*86400000;
const cleanTimes=(o,max)=>{const out={};if(o&&typeof o==="object"&&!Array.isArray(o)) Object.keys(o).slice(0,max||4000).forEach(k=>{const v=o[k];if(k.length<=60&&/^[a-z0-9.\-]+$/.test(k)&&Number.isFinite(v)&&v>0) out[k]=Math.round(v)});return out};
function getTomb(){const t=store.get(TOMB_KEY,null)||{},lim=Date.now()-KEEP_DEL,f=o=>{const c=cleanTimes(o);Object.keys(c).forEach(k=>{if(c[k]<lim) delete c[k]});return c};
  return {a:Array.isArray(t.a)?{}:f(t.a),e:Array.isArray(t.e)?{}:f(t.e)}}
function tomb(kind,id){const t=getTomb(); t[kind][id]=Date.now(); store.set(TOMB_KEY,t)}
const getRT=()=>cleanTimes(store.get(RT_KEY,{}));
function stampAnswer(id){const t=getRT(); t[id]=Date.now(); store.set(RT_KEY,t)}
function allEnsayos(){const out=[];Object.keys(ENS).forEach(pid=>(ENS[pid].ensayos||[]).forEach(e=>out.push(e)));return out}
function collectLocal(){
  const e={}; allEnsayos().forEach(x=>{const s=ensClean(x,store.get(ensKey(x),null)); if(s) e[x.id]=s});
  return {v:1,a:Object.assign({},answers),t:getRT(),e,h:getHist(),d:getTomb()};
}
const EMPTY_AV={v:1,a:{},t:{},e:{},h:[],d:{a:{},e:{}}};
/* Mezcla la copia de la cuenta (R) con la de este dispositivo (L). Nunca confía en lo que llega: todo se valida. */
function mergeAvance(R,L){
  R=R&&typeof R==="object"&&!Array.isArray(R)?R:{};
  const Ra=cleanAnswers(R.a), Rt=cleanTimes(R.t), RD=R.d&&typeof R.d==="object"?R.d:{};
  const t=Object.assign({},Rt), a={}, max=(x,y)=>Math.max(x||0,y||0);
  Object.keys(L.t).forEach(k=>t[k]=max(t[k],L.t[k]));
  /* si los dos tienen respuesta distinta, gana la más reciente (con empate, la de este dispositivo) */
  new Set([...Object.keys(Ra),...Object.keys(L.a)]).forEach(k=>{
    const inL=k in L.a, inR=k in Ra; a[k]=inL&&inR?((Rt[k]||0)>(L.t[k]||0)?Ra[k]:L.a[k]):(inL?L.a[k]:Ra[k])});
  const lim=Date.now()-KEEP_DEL, dA={}, dE={};
  [cleanTimes(RD.a),L.d.a].forEach(o=>Object.keys(o).forEach(k=>{if(o[k]>=lim) dA[k]=max(dA[k],o[k])}));
  [cleanTimes(RD.e,500),L.d.e].forEach(o=>Object.keys(o).forEach(k=>{if(o[k]>=lim) dE[k]=max(dE[k],o[k])}));
  Object.keys(dA).forEach(k=>{if((t[k]||0)<=dA[k]){delete a[k];delete t[k]}});
  Object.keys(t).forEach(k=>{if(!(k in a)) delete t[k]});
  const RE=R.e&&typeof R.e==="object"&&!Array.isArray(R.e)?R.e:{}, e={};
  new Set([...Object.keys(RE),...Object.keys(L.e)]).forEach(id=>{
    if(!ENS_ID_RE.test(id)) return; const f=ensFind(id); if(!f) return;
    const r=ensClean(f.e,RE[id]), l=L.e[id]||null;
    const pick=l&&r?((l.u||0)>=(r.u||0)?l:r):(l||r);
    if(pick&&!(dE[id]&&(pick.u||0)<=dE[id])) e[id]=pick});
  const hm=new Map(); [...cleanHist(R.h),...L.h].forEach(x=>hm.set(x.e+"|"+x.f,x));
  return {v:1,a,t,e,h:[...hm.values()].sort((x,y)=>x.f-y.f).slice(-300),d:{a:dA,e:dE}};
}
/* Escribe en este dispositivo el resultado de la mezcla. No toca un ensayo que estás respondiendo en este momento. */
function applyAvance(M){
  let changed=false;
  Object.keys(answers).forEach(k=>{if(!(k in M.a)){delete answers[k];changed=true}});
  Object.keys(M.a).forEach(k=>{if(answers[k]!==M.a[k]){answers[k]=M.a[k];changed=true}});
  if(changed) store.set("m1v2:answers",answers);
  store.set(RT_KEY,M.t); store.set(TOMB_KEY,M.d);
  allEnsayos().forEach(x=>{
    if(ensView&&ensView.e===x&&!ensView.rev) return;
    const k=ensKey(x), s=M.e[x.id], cur=store.get(k,null);
    if(s){if(JSON.stringify(cur)!==JSON.stringify(s)){store.set(k,s);changed=true}}
    else if(cur!==null){try{localStorage.removeItem(k)}catch(_){} changed=true}});
  if(JSON.stringify(getHist())!==JSON.stringify(M.h)){store.set(HIST_KEY,M.h);changed=true}
  return changed;
}
let syncP=null, syncTimer=null, syncState={estado:"",error:""};
function syncSoon(ms){if(!session||!accountsOn()||!avOn()||syncTimer) return; syncTimer=setTimeout(()=>{syncTimer=null;syncNow()},ms||15000)}
function setSyncState(estado,error){syncState={estado,error:error||""}; renderSyncLine(); if(estado!=="sync") renderRail()}
function renderSyncLine(){
  const el=document.getElementById("syncLine"); if(!el) return;
  const t=(store.get(SYNC_KEY,{})||{}).t, ago=Number.isFinite(t)?Math.max(0,Math.round((Date.now()-t)/60000)):null;
  const when=ago===null?"":ago<1?" hace un momento":ago<60?` hace ${ago} min`:ago<1440?` hace ${Math.round(ago/60)} h`:` hace ${Math.round(ago/1440)} días`;
  el.className="sync-line "+(syncState.estado||"");
  if(!avOn()){el.textContent="El guardado de tu avance en la cuenta está desactivado: solo queda en este dispositivo.";return}
  el.textContent=syncState.estado==="sync"?"Guardando tu avance en tu cuenta…"
    :syncState.estado==="error"?(syncState.error==="red"?"Sin conexión. Tu avance está a salvo en este dispositivo y se subirá a tu cuenta cuando vuelva internet.":(ERR[syncState.error]||ERR.datos_invalidos))
    :ago!==null?`✓ Tu avance está guardado en tu cuenta. Última vez:${when}.`:"Tu avance se guardará en tu cuenta.";
}
/* Guarda ahora. Si ya hay un guardado en curso, espera que termine y guarda de nuevo (así no se pierde lo último). */
function syncNow(first){
  if(!session||!accountsOn()||!avOn()) return Promise.resolve(false);
  if(syncP) return syncP.then(()=>syncNow(first));
  clearTimeout(syncTimer); syncTimer=null;
  syncP=doSync(first).finally(()=>{syncP=null});
  return syncP;
}
/* Lee la copia de la cuenta, mezcla y, si hay algo nuevo, la vuelve a guardar. Reintenta si otro dispositivo guardó al mismo tiempo. */
async function doSync(first){
  setSyncState("sync");
  for(let intento=0;intento<3;intento++){
    const r=await rpc("leer_avance",{p_token:session.token});
    if(!r.ok){if(r.error==="sesion") setSession(null); setSyncState("error",r.error); return false}
    const ver=Number.isInteger(r.version)&&r.version>=0?r.version:0;
    const M=mergeAvance(r.datos,collectLocal());
    if(applyAvance(M)) refreshAfterSync(first);
    if(JSON.stringify(M)!==JSON.stringify(mergeAvance(r.datos,EMPTY_AV))){
      const w=await rpc("guardar_avance",{p_token:session.token,p_datos:M,p_version:ver});
      if(!w.ok){if(w.error==="conflicto") continue; if(w.error==="sesion") setSession(null); setSyncState("error",w.error); return false}
    }
    store.set(SYNC_KEY,{t:Date.now()}); setSyncState("ok"); return true;
  }
  setSyncState("error","servidor"); return false;
}
function refreshAfterSync(first){
  if(ensView&&!ensView.rev){updateScore();return}
  repSembrar();   // errores que llegaron de otro dispositivo entran a tu repaso
  if(first&&sheet.hidden&&drawer.hidden){const y=window.scrollY;route();window.scrollTo(0,y);return}
  updateScore(); renderSide(curTemaId||"inicio");
}
/* Borra de este dispositivo solo el avance de estudio (no la sesión ni la pizarra). */
function wipeStudyLocal(){localKeys().filter(k=>k==="m1v2:answers"||k.startsWith("m1v2:ens:")||k===HIST_KEY||k===TOMB_KEY||k===SYNC_KEY||k===RT_KEY||k===REP_K||k===SEM_K||k==="paes:aqui"||k==="paes:tramo"||k==="paes:causa").forEach(k=>{try{localStorage.removeItem(k)}catch(e){}}); _rep=null}
function downloadMyData(){
  const data={sitio:SITE.name,descargado:new Date().toISOString().slice(0,10),
    cuenta:session?{correo:session.correo,nombre:session.nombre,usuario:session.usuario}:null,avance:collectLocal(),
    repaso:store.get(REP_K,null),mini_ensayo_semanal:store.get(SEM_K,null),
    nota:"Esto es todo lo que el sitio guarda de ti. Los dibujos de la pizarra quedan solo en tu dispositivo."};
  const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));
  const a=document.createElement("a"); a.href=url; a.download="mis-datos-cuaderno-paes.json"; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),5000);
}
document.addEventListener("visibilitychange",()=>{
  if(document.visibilityState==="hidden"){if(syncTimer) syncNow(); return}
  /* al volver a la pestaña (o abrir la app en el celular) se trae lo que hiciste en el otro dispositivo */
  const t=(store.get(SYNC_KEY,{})||{}).t; if(!Number.isFinite(t)||Date.now()-t>30000) syncNow(true)});
window.addEventListener("pageshow",e=>{if(e.persisted) syncNow(true)});
window.addEventListener("online",()=>syncSoon(1500));

/* ======================= ultra intensivo: ensayos completos ======================= */
const ENS=window.ENSAYOS||{};
const GRUPOS_M1=[{id:"N",name:"Números"},{id:"A",name:"Álgebra y funciones"},{id:"G",name:"Geometría"},{id:"D",name:"Probabilidad y estadística"}];
if(ENS.m1){ENS.m1.groups=GRUPOS_M1;ENS.m1.desc="m1";ENS.m1.ensayos.forEach(e=>e.qs.forEach(q=>{q.g=q.eje}))}
/* Ensayos armados con el banco de preguntas de cada prueba: se reparten sin repetir mientras alcance el banco. */
/* mix: baraja también las preguntas extra (ensayos nuevos). Sin mix el orden es el antiguo, para no cambiar ensayos ya publicados. */
function bankPool(pid,g,mix){const P=PBY[pid];if(!P) return [];const out=[];
  P.temas.forEach(t=>{if((pid==="fis"||pid==="qui")&&t.id==="habilidades") return; t.qs.forEach((q,i)=>{const o=q.o.slice();let c=q.keep?q.a:0;
    out.push({t:t.id,tp:pid,g,p:(t.textos&&q.tx&&t.textos[q.tx]?`<details class="texto" open><summary>Texto de lectura</summary><div class="tx">${t.textos[q.tx]}</div></details>`:"")+q.p,p0:q.p0,o,c,fixed:!!q.keep,ex:q.ex,key:pid+"."+t.id+"-"+i,tx:q.tx?t.id+q.tx:null,lvl:q.lvl||2})})});
  const r=rng(hash("pool"+pid)); for(let j=out.length-1;j>0;j--){const k=Math.floor(r()*(j+1));[out[j],out[k]]=[out[k],out[j]]}
  const X=(window.ENS_EXTRA||{})[pid];
  if(Array.isArray(X)) X.forEach((q,i)=>out.push({t:q.t,tp:pid,g,p:q.p,p0:q.p0,o:q.o,c:q.c||0,fixed:!!q.fixed,ex:q.ex,key:pid+".x"+i,tx:null,st:q.st||""}));
  if(mix){const r2=rng(hash("mix"+pid)); for(let j=out.length-1;j>0;j--){const k=Math.floor(r2()*(j+1));[out[j],out[k]]=[out[k],out[j]]}}
  if(pid==="cl"){const byTx={};out.forEach(q=>{(byTx[q.tx||q.key]=byTx[q.tx||q.key]||[]).push(q)});return Object.values(byTx).flat()}
  return out}
function mkEns(id,k,qs){const pil=[];const r=rng(hash("pil"+id+k));while(pil.length<5){const v=1+Math.floor(r()*qs.length);if(!pil.includes(v)) pil.push(v)}
  return {id:`${id}-${k+1}`,n:k+1,qs,piloto:pil.sort((a,b)=>a-b)}}
/* "Molde" de una pregunta: dos preguntas del mismo molde son la misma pregunta con otros números o nombres
   (por ejemplo, dos de "¿cuántos moles hay en…?"). En un ensayo va como máximo una de cada molde. */
const moldeOf=q=>(q.tp||"")+"|"+textoViejo(q).replace(/<[^>]+>/g," ").replace(/[0-9₀-₉.,$%−-]+/g,"#").replace(/\s+/g," ").trim().toLowerCase();
/* Reparte la lista entre los ensayos sin repetir molde dentro de un mismo ensayo (si alcanza el banco). */
function dealUnique(pool,nEns,n){
  /* 1) agrupa por molde; 2) reparte cada grupo entre ensayos distintos (el que tenga más espacio libre);
     3) lo que no cabe sin repetir se usa solo si falta, y en el ensayo con menos copias de ese molde */
  const idx=new Map(pool.map((q,i)=>[q,i])), groups=new Map();
  pool.forEach(q=>{const m=moldeOf(q);(groups.get(m)||groups.set(m,[]).get(m)).push(q)});
  const bins=[...Array(nEns)].map(()=>({qs:[],m:new Map()})), over=[];
  [...groups.values()].sort((a,b)=>b.length-a.length).forEach(g=>g.forEach(q=>{const m=moldeOf(q);
    const free=bins.filter(b=>b.qs.length<n&&!b.m.has(m)).sort((a,b)=>a.qs.length-b.qs.length)[0];
    if(free){free.qs.push(q);free.m.set(m,1)} else over.push(q)}));
  over.forEach(q=>{const m=moldeOf(q);const b=bins.filter(b=>b.qs.length<n).sort((a,b)=>(a.m.get(m)||0)-(b.m.get(m)||0)||a.qs.length-b.qs.length)[0];
    if(b){b.qs.push(q);b.m.set(m,(b.m.get(m)||0)+1)}});
  return bins.map((b,k)=>{const qs=b.qs.sort((x,y)=>idx.get(x)-idx.get(y));for(let x=0;qs.length<n;x++) qs.push(pool[(k*n+x)%pool.length]);return qs});
}
/* Erratas: si solo se corrige la redacción de una pregunta publicada, la huella sigue usando el texto anterior
   para no borrar el avance guardado (bio:mitosis:1 está en los ensayos bio-2, fis-1 y qui-1). */
const textoViejo=q=>String(q.p0||q.p)   /* p0: enunciado publicado antes de una corrección de redacción */
  /* antes los coeficientes de las ecuaciones salían como subíndices ("₂ Na"): la huella sigue usando ese texto */
  .replace(/(Según la ecuación balanceada )([^,]+)/,(m,a,eq)=>a+eq.replace(/(^| )(\d+)(?= )/g,(n,sp,d)=>sp+[...d].map(x=>"₀₁₂₃₄₅₆₇₈₉"[x]).join("")));
const qsHash=qs=>{let h=2166136261;qs.forEach(q=>{const s=textoViejo(q).replace("sin poder separar sus cromosomas?","sin poder alinear sus cromosomas?");for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}});return (h>>>0).toString(36)};
/* M1 también lleva huella: los ensayos se remodelaron al estilo PAES y el avance de la versión anterior no se mezcla */
if(ENS.m1) ENS.m1.ensayos.forEach(e=>{e.h=qsHash(e.qs);e.legacyChanged=true});
function bankEnsayos(id,spec,nEns,minutos,groups,unique){
  const pools=spec.map(s=>bankPool(s.pid,s.g,s.mix));
  const dealt=unique?pools.map((pool,j)=>dealUnique(pool,nEns,spec[j].n)):null;
  const ensayos=[...Array(nEns).keys()].map(k=>{const qs=[], old=[];spec.forEach((s,j)=>{const pool=pools[j];
      for(let x=0;x<s.n;x++) old.push(pool[(k*s.n+x)%pool.length]);
      qs.push(...(dealt?dealt[j][k]:old.slice(-s.n)))});
    const e=mkEns(id,k,qs);
    /* huella del contenido: si el ensayo cambió, el avance guardado de la versión anterior no se mezcla */
    e.h=qsHash(qs); e.legacyChanged=true;   /* el avance guardado antes de este cambio (sin huella) no se mezcla con preguntas distintas */
    return e});
  return {conv:null,minutos,groups,ensayos,desc:id};
}
if(PBY.cl){ENS.cl=bankEnsayos("cl",[{pid:"cl",g:"CL",n:65}],1,150,[{id:"CL",name:"Competencia Lectora"}]);
  const XC=(window.ENS_EXTRA||{}).cl;
  if(XC) XC.ens.forEach((arr,j)=>ENS.cl.ensayos.push(mkEns("cl",j+1,arr.map((q,i)=>({t:q.t,tp:"cl",g:"CL",p:`<details class="texto" open><summary>Texto de lectura</summary><div class="tx">${XC.tx[q.tx]}</div></details>`+q.p,o:q.o,c:0,ex:q.ex,key:"cl.x"+j+"-"+i,tx:q.tx})))))}
if(PBY.m2) ENS.m2=bankEnsayos("m2",[{pid:"m2",g:"M2",n:55}],8,140,[{id:"M2",name:"Matemática 2"}],true);
if(PBY.bio&&PBY.fis&&PBY.qui) ENS.bio=bankEnsayos("bio",[{pid:"bio",g:"BIO",n:44},{pid:"fis",g:"FIS",n:18},{pid:"qui",g:"QUI",n:18}],5,160,
  [{id:"BIO",name:"Biología (común + electivo)"},{id:"FIS",name:"Física (módulo común)"},{id:"QUI",name:"Química (módulo común)"}],true);
/* Ciencias mención Física y mención Química: 80 preguntas (44 de la mención + 18 y 18 del módulo común de las otras dos), 2 h 40 min. */
if(PBY.bio&&PBY.fis&&PBY.qui){
  ENS.fis=bankEnsayos("fis",[{pid:"fis",g:"FIS",n:44,mix:true},{pid:"bio",g:"BIO",n:18,mix:true},{pid:"qui",g:"QUI",n:18,mix:true}],5,160,
    [{id:"FIS",name:"Física (común + electivo)"},{id:"BIO",name:"Biología (módulo común)"},{id:"QUI",name:"Química (módulo común)"}],true);
  ENS.qui=bankEnsayos("qui",[{pid:"qui",g:"QUI",n:44,mix:true},{pid:"bio",g:"BIO",n:18,mix:true},{pid:"fis",g:"FIS",n:18,mix:true}],5,160,
    [{id:"QUI",name:"Química (común + electivo)"},{id:"BIO",name:"Biología (módulo común)"},{id:"FIS",name:"Física (módulo común)"}],true);
}
/* Historia y Ciencias Sociales: 65 preguntas, 2 h. El resultado se agrupa por los ejes de la prueba. */
if(PBY.his){
  ENS.his=bankEnsayos("his",[{pid:"his",g:"HIS",n:65,mix:true}],5,120,PBY.his.ejes.map(e=>({id:e.id,name:e.name})),true);
  const ejeDe={}; PBY.his.temas.forEach(t=>ejeDe[t.id]=t.eje);
  /* redacción: "antes de el golpe" y "Constitución de 1833 (1833)"; p0 guarda el texto anterior para las huellas */
  const erratas=x=>String(x||"").replace(/(<\/b>) de el (?=[a-zñ])/g,"$1 del ").replace(/ de (\d{4}) \(\1\)/g," de $1");
  ENS.his.ensayos.forEach(e=>{e.qs=e.qs.map(q=>Object.assign({},q,{p:erratas(q.p),p0:q.p0||q.p,ex:erratas(q.ex),g:ejeDe[q.t]||"K"}));
    const ord=PBY.his.ejes.map(x=>x.id); e.qs.sort((a,b)=>ord.indexOf(a.g)-ord.indexOf(b.g))});
}
const corIdx=q=>q.c||0;
const GCOL=["var(--eN)","var(--eA)","var(--eG)","var(--eD)","var(--eE)"];
const gColor=(E,g)=>GCOL[Math.max(0,E.groups.findIndex(x=>x.id===g))%GCOL.length];
const ensOf=p=>ENS[p.id]&&Array.isArray(ENS[p.id].ensayos)?ENS[p.id]:null;
const ensHomeHref=p=>L(`${p.id}-ensayos`);
const ensHref=(e,rev)=>L(`ens-${e.id}${rev?"-rev":""}`);
const ensKey=e=>"m1v2:ens:"+e.id;
function ensFind(eid){for(const pid of Object.keys(ENS)){const e=(ENS[pid].ensayos||[]).find(x=>x.id===eid);if(e) return {p:PBY[pid],E:ENS[pid],e}}return customFind(eid)}
function ensClean(e,s){
  if(!s||typeof s!=="object"||Array.isArray(s)) return null;
  if(e.h){ if(typeof s.h==="string"){ if(s.h!==e.h) return null } else if(e.legacyChanged) return null }
  const n=e.qs.length, a=Object.create(null);
  if(s.a&&typeof s.a==="object") Object.keys(s.a).forEach(k=>{const i=Number(k),v=s.a[k];if(Number.isInteger(i)&&i>=0&&i<n&&Number.isInteger(v)&&v>=0&&v<5) a[i]=v});
  return {a, mk:Array.isArray(s.mk)?[...new Set(s.mk.filter(i=>Number.isInteger(i)&&i>=0&&i<n))].slice(0,n):[],
    el:Number.isFinite(s.el)&&s.el>=0?Math.min(Math.round(s.el),86400):0, done:s.done===true,
    cur:Number.isInteger(s.cur)&&s.cur>=0&&s.cur<n?s.cur:0, u:Number.isFinite(s.u)&&s.u>0?Math.round(s.u):0, ...(e.h?{h:e.h}:{})};
}
function ensState(e){
  const s=ensClean(e,store.get(ensKey(e),null));
  return s?Object.assign(s,{started:true}):{a:Object.create(null),mk:[],el:0,done:false,cur:0,u:0,started:false};
}
const ensSave=(e,st)=>{store.set(ensKey(e),{a:st.a,mk:st.mk,el:Math.round(st.el),done:st.done,cur:st.cur,u:Date.now(),...(e.h?{h:e.h}:{})});syncSoon()};
function ensOrder(e,i){const n=e.qs[i].o.length,o=[...Array(n).keys()];if(e.qs[i].fixed) return o;const r=rng(hash(e.id+"#"+i));for(let j=n-1;j>0;j--){const k=Math.floor(r()*(j+1));[o[j],o[k]]=[o[k],o[j]]}return o}
function ensScore(E,e,st){
  let ok=0,okP=0,blank=0; const byEje={},byTema={};
  e.qs.forEach((q,i)=>{const good=st.a[i]===corIdx(q), pil=e.piloto.includes(i+1);
    if(st.a[i]===undefined) blank++; if(good){ok++;if(!pil) okP++}
    (byEje[q.g]=byEje[q.g]||{ok:0,n:0}).n++; if(good) byEje[q.g].ok++;
    const tk=(q.tp||"")+"|"+q.t;(byTema[tk]=byTema[tk]||{ok:0,n:0,bl:0}).n++; if(good) byTema[tk].ok++; else if(st.a[i]===undefined) byTema[tk].bl++});   // bl: en blanco
  const cuentan=e.qs.length-e.piloto.length;
  return {ok,okP,blank,cuentan,pct:Math.round(okP/cuentan*100),puntaje:E.conv?E.conv[Math.min(okP,E.conv.length-1)]:null,byEje,byTema};
}
const fmtT=s=>{s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return (h?h+":":"")+String(m).padStart(h?2:1,"0")+":"+String(x).padStart(2,"0")};
let ensTimer=null;
function ensStop(){if(ensTimer){clearInterval(ensTimer);ensTimer=null}}

/* ---------- página del apartado ---------- */
function renderIntensivo(p){
  const E=ensOf(p); curTemaId=null; renderSide("ensayos");
  document.getElementById("crumb").textContent="Ensayos"; document.title=`Ensayos · ${p.short}`;
  const dist={}; E.ensayos[0].qs.forEach(q=>dist[q.g]=(dist[q.g]||0)+1);
  const temas={}; E.ensayos[0].qs.forEach(q=>{const k=(q.tp||"")+"|"+q.t;temas[k]=(temas[k]||0)+1});
  const tname=id=>temaName(p,id);
  const N0=E.ensayos[0].qs.length;
  const DESC={m1:"Cada ensayo reparte las preguntas por eje y tema igual que las PAES oficiales más recientes (la de junio 2026 trajo cerca de N 18 · A 20 · G 11 · D 16), e incluye lo nuevo del temario 2027: semejanza, escalas y cilindros. Los formatos son los que más se repiten: análisis de error, \"¿cuál es verdadera?\", traducir enunciados y leer tablas y gráficos.",
    cl:"Igual que la prueba real: 65 preguntas agrupadas por texto, para localizar, interpretar y evaluar, con los textos completos.",
    m2:"55 preguntas como la PAES real, con todo el temario 2027 de M2, incluidas suficiencia de datos, rectas en el plano y esfera.",
    bio:"Como la PAES de Ciencias mención Biología: 80 preguntas, 44 de Biología (módulo común + electivo) y 18 de Física y 18 de Química del módulo común.",
    fis:"Como la PAES de Ciencias mención Física: 80 preguntas, 44 de Física (módulo común + electivo) y 18 de Biología y 18 de Química del módulo común. Incluye problemas con cálculo de ondas, movimiento, fuerzas y electricidad.",
    qui:"Como la PAES de Ciencias mención Química: 80 preguntas, 44 de Química (módulo común + electivo) y 18 de Biología y 18 de Física del módulo común. Incluye estequiometría, concentraciones y química orgánica.",
    his:"65 preguntas como la PAES de Historia y Ciencias Sociales: historia de Chile y del mundo de los siglos XIX y XX, formación ciudadana, economía y habilidades de pensamiento histórico (fuentes, tiempo y multicausalidad)."};
  document.getElementById("view").innerHTML=`
  <section class="hero intens-hero">
    <p class="hero-kicker">Ensayos de ${p.short}</p>
    <h1>Ensayos <em>PAES</em></h1>
    <p class="hero-lead">${E.ensayos.length} ensayo${E.ensayos.length>1?"s":""} completo${E.ensayos.length>1?"s":""}, armado${E.ensayos.length>1?"s":""} como la prueba real: ${N0} preguntas, ${Math.floor(E.minutos/60)} h ${E.minutos%60} min, sin ver la respuesta hasta que termines. Al final te doy ${E.conv?"tu <b>puntaje estimado</b> con la tabla oficial del DEMRE":"tu <b>porcentaje de logro</b>"} y qué temas repasar.</p>
    <div class="facts">
      <div class="fact"><b>${E.ensayos[0].qs.length}</b>preguntas por ensayo</div>
      <div class="fact"><b>${Math.floor(E.minutos/60)} h ${E.minutos%60} min</b>con cronómetro</div>
      <div class="fact"><b>5 piloto</b>no cuentan, como en la PAES</div>
      <div class="fact"><b>${E.conv?"Puntaje":"% de logro"}</b>${E.conv?"con la tabla oficial":"y temas a repasar"}</div>
    </div>
  </section>
  <a class="crear-cta" href="${L(p.id+"-crear")}"><span class="cc-i">${ICON.plus}</span><span><small>Pase Pro gratis si te registras antes del 31 de enero</small><b>Crea tu propio ensayo</b><em>Elige temas, dificultad y cantidad de preguntas.</em></span><span class="cc-go">→</span></a>
  ${customListHTML(p)}
  <section class="block">
    <p class="eyebrow">Tus ensayos</p>
    <h2>Elige un ensayo</h2>
    <div class="ens-list">${E.ensayos.map(e=>ensCardHTML(E,e)).join("")}</div>
    ${histHTML(E)}
  </section>
  <section class="block">
    <p class="eyebrow">Cómo están hechos</p>
    <h2>Lo más probable en la prueba</h2>
    <p class="sub">${DESC[E.desc]||""}</p>
    <div class="panel"><div class="stack"><div class="stack-row"><div class="stack-label">Cada ensayo<small>${E.ensayos[0].qs.length} preguntas</small></div>
      <div class="bar">${E.groups.map(G=>`<span style="width:${(dist[G.id]/N0*100).toFixed(2)}%;background:${gColor(E,G.id)}">${dist[G.id]}</span>`).join("")}</div></div></div>
      <div class="legend">${E.groups.map(G=>`<span><i style="background:${gColor(E,G.id)}"></i>${G.name}</span>`).join("")}</div></div>
    <details class="panel ens-temas"><summary>Ver preguntas por tema</summary><table class="qtable"><tr><th>Tema</th><th>Preguntas</th></tr>${Object.keys(temas).map(id=>`<tr><td style="text-align:left">${tname(id)}</td><td>${temas[id]}</td></tr>`).join("")}</table></details>
    <section class="closing">
      <h3>Cómo sacarles el jugo</h3>
      <ul><li><b>Hazlo como el día de la prueba:</b> sin calculadora, en un lugar tranquilo y de una sola vez.</li><li><b>No dejes ninguna en blanco:</b> en la PAES no se descuenta por error.</li><li><b>Después, repasa solo lo que fallaste</b> con el botón "Repasar tema" del resultado.</li><li><b>Uno cada 1 o 2 semanas</b> al comienzo y, cuando falte poco, uno cada 2 o 3 días: así llegas con ${E.ensayos.length} ensayos hechos.</li></ul>
    </section>
    <p class="sources" style="margin-top:14px">Las preguntas son originales, de estilo PAES, y no son preguntas oficiales: nadie conoce las de la prueba real. ${E.conv?`El puntaje se estima con la ${esc(E.convFuente)}; el real depende de la tabla de cada año.`:"Para esta prueba no doy puntaje: muestro tu porcentaje de logro, porque no tengo la tabla oficial de conversión."}</p>
  </section>`;
  appbar([
    {icon:"swap",label:"Prueba",id:"abPrueba",onclick:()=>openSheet("pruebas")},
    {icon:"home",label:"Inicio",href:homeHref(p)},
    {icon:"play",label:"Ensayo",href:ensHref(E.ensayos.find(e=>!ensState(e).done)||E.ensayos[0]),primary:true}
  ]);
  updateScore();
}

/* Historial: cada ensayo terminado queda registrado, aunque después lo repitas. */
function histHTML(E){
  const ids=new Set(E.ensayos.map(e=>e.id)), h=getHist().filter(x=>ids.has(x.e)); if(!h.length) return "";
  const pts=!!E.conv, val=x=>pts&&x.pts!==null?x.pts:x.pct, max=pts?1000:100, nOf=id=>(E.ensayos.find(e=>e.id===id)||{}).n;
  const fecha=f=>new Date(f).toLocaleDateString("es-CL",{day:"numeric",month:"short"});
  let chart="";
  if(h.length>=2){
    const W=320,H=130,L=34,R=10,T=12,B=22, xs=i=>L+(W-L-R)*i/(h.length-1), ys=v=>T+(H-T-B)*(1-v/max);
    const grid=[0,.5,1].map(f=>`<line x1="${L}" x2="${W-R}" y1="${ys(max*f)}" y2="${ys(max*f)}" stroke="var(--rule)" stroke-width="1"/><text x="${L-6}" y="${ys(max*f)+4}" text-anchor="end" font-size="10" fill="currentColor">${Math.round(max*f)}</text>`).join("");
    const pl=h.map((x,i)=>`${xs(i).toFixed(1)},${ys(val(x)).toFixed(1)}`).join(" ");
    chart=`<figure class="hist-chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Tus ${pts?"puntajes":"porcentajes de logro"}, del primer al último ensayo: ${h.map(val).join(", ")}">${grid}<polyline points="${pl}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round"/>${h.map((x,i)=>`<circle cx="${xs(i).toFixed(1)}" cy="${ys(val(x)).toFixed(1)}" r="4" fill="var(--accent)"/>`).join("")}</svg></figure>`;
  }
  const first=val(h[0]), last=val(h[h.length-1]), diff=last-first;
  return `<div class="panel hist">
    <h3>Tu historial</h3>
    <p class="note">${h.length} ensayo${h.length>1?"s":""} terminado${h.length>1?"s":""}.${h.length>1?` Desde el primero ${diff>0?`subiste <b>${diff} ${pts?"puntos":"puntos de logro"}</b>. ¡Sigue así!`:diff<0?`bajaste ${-diff} ${pts?"puntos":"puntos de logro"}: repasa los temas flojos del último resultado.`:"te mantienes igual."}`:""}</p>
    ${chart}
    <table class="qtable hist-t"><tr><th>Fecha</th><th>Ensayo</th><th>Correctas</th><th>${pts?"Puntaje":"Logro"}</th><th>Tiempo</th></tr>
    ${h.slice().reverse().slice(0,20).map(x=>`<tr><td>${fecha(x.f)}</td><td>${nOf(x.e)||"—"}</td><td>${x.ok}/${x.n}</td><td><b>${pts&&x.pts!==null?x.pts:x.pct+"%"}</b></td><td>${fmtT(x.el)}</td></tr>`).join("")}</table>
  </div>`;
}
/* Tarjeta de un ensayo: número, estado con barra de avance, cronómetro a la derecha y botón. */
function ensCardHTML(E,e,cur){
  const st=ensState(e), n=e.qs.length, nA=Object.keys(st.a).length, total=E.minutos*60, left=total-st.el;
  const sc=st.done?ensScore(E,e,st):null;
  const reloj=st.done?`<span class="ec-clock done"><small>Tiempo usado</small>${fmtT(st.el)}</span>`
    :`<span class="ec-clock${left<0?" over":left<600?" low":""}"><small>${st.started?(left>=0?"Te quedan":"Pasado por"):"Duración"}</small>${ICON.clock} ${left>=0?fmtT(left):fmtT(-left)}</span>`;
  const estado=st.done?`<b class="ec-score">${sc.puntaje?sc.puntaje+" pts":sc.pct+"%"}</b> · ${sc.ok}/${n} correctas`
    :st.started?`En curso · ${nA}/${n} respondidas${st.mk.length?` · ${st.mk.length} ★`:""}`:`${n} preguntas · listo para empezar`;
  return `<div class="ens-card${st.done?" done":st.started?" going":""}${cur?" cur":""}">
    <div class="ens-n">${st.done?"✓":e.n}</div>
    <div class="ens-info"><b>Ensayo ${e.n}${cur?` <em class="ec-here">estás aquí</em>`:""}</b><small>${estado}</small>
      ${st.done?"":`<span class="ec-bar"><i style="width:${(nA/n*100).toFixed(1)}%"></i></span>`}</div>
    ${reloj}
    <div class="ens-act">${cur?`<button class="btn" type="button" data-close>Seguir aquí</button>`:st.done?`<a class="btn" href="${ensHref(e)}">Resultado</a>`:`<a class="btn primary" href="${ensHref(e)}">${st.started?"Continuar":"Empezar"}</a>`}</div>
  </div>`;
}
/* Cambiar de ensayo sin salir del examen: el tiempo y las respuestas quedan guardados. */
function ensSwitch(){
  const v=ensView; if(!v) return; const {p,E,e,st}=v;
  if(!v.rev) ensSave(e,st);
  const body=document.getElementById("sheetBody");
  document.getElementById("sheetTitle").textContent="Cambiar de ensayo";
  const otras=PRUEBAS.filter(x=>x!==p&&ensOf(x)).map(x=>{const E2=ensOf(x),dn=E2.ensayos.filter(z=>ensState(z).done).length;
    return `<a class="ec-other" href="${ensHomeHref(x)}"><b>${x.short}</b><small>${dn}/${E2.ensayos.length} hechos</small></a>`}).join("");
  body.innerHTML=`<p class="sheet-note">Tu avance y tu tiempo quedan guardados: puedes volver a este ensayo cuando quieras. El cronómetro solo corre mientras el ensayo está abierto.</p>
    <div class="ens-list ens-list-sheet">${E.ensayos.map(x=>ensCardHTML(E,x,x===e)).join("")}</div>
    ${otras?`<h4>También puedes usar estos ensayos</h4><div class="ec-others">${otras}</div>`:""}`;
  body.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>closeSheet()));
  body.querySelectorAll("[data-close]").forEach(b=>b.onclick=closeSheet);
  sheet.hidden=false; backdrop.hidden=false; document.body.classList.add("locked"); document.getElementById("sheetClose").focus();
}
/* ---------- examen y revisión ---------- */
let ensView=null;   // {p,E,e,st,rev,filter}
function renderEnsayo(p,E,e,rev){
  ensStop(); curTemaId=null; renderSide("ensayos");
  const st=ensState(e);
  if(rev&&!st.done){navTo(ensHref(e));return}
  if(st.done&&!rev){renderEnsResult(p,E,e,st);return}
  if(!rev&&!st.started&&!e.custom){ensFicha(p,E,e,st);return}   // sin empezar: primero la ficha, el reloj todavía no corre
  ensView={p,E,e,st,rev}; if(rev) st.cur=0; document.body.classList.toggle("exam",!rev);
  document.getElementById("crumb").textContent=`Ensayo ${e.n}${rev?" · revisión":""}`; document.title=`Ensayo ${e.n} · ${p.short}`;
  document.getElementById("view").innerHTML=`<div class="ens-top" id="ensTop"></div><div id="ensQ"></div>`;
  ensShow();
  if(!rev){
    let last=Date.now();
    ensTimer=setInterval(()=>{const now=Date.now();if(document.visibilityState==="visible") st.el+=(now-last)/1000; last=now; ensClock(); if(Math.round(st.el)%5===0) ensSave(e,st)},1000);
  }
}
function ensFicha(p,E,e,st){
  ensView=null; const h=Math.floor(E.minutos/60), m=E.minutos%60;
  document.getElementById("crumb").textContent=`Ensayo ${e.n}`; document.title=`Ensayo ${e.n} · ${p.short}`;
  document.getElementById("view").innerHTML=`<section class="mn-ficha" aria-labelledby="fichaH">
    <span class="mn-ficha-i" aria-hidden="true">${ICON.flag}</span>
    <h1 id="fichaH" tabindex="-1">Ensayo ${e.n} · ${p.short}</h1>
    <p class="mn-dato">${e.qs.length} preguntas · ${[h?`${h} h`:"",m?`${m} min`:""].filter(Boolean).join(" ")}</p>
    <p>El reloj parte cuando toques Partir. Si sales del ensayo, se detiene y tus respuestas quedan guardadas.</p>
    <a class="mn-corto" href="${L("semanal")}">¿Tienes poco rato? Haz el mini-ensayo de 10 preguntas</a>
    <button class="btn primary wide" type="button" id="ensPartir">Partir</button>
    <button class="btn wide" type="button" id="ensLuego">Ahora no</button>
  </section>`;
  document.getElementById("ensPartir").onclick=()=>{ensSave(e,st); renderEnsayo(p,E,e,false); window.scrollTo(0,0)};
  document.getElementById("ensLuego").onclick=()=>nav(`${p.id}-ensayos`,true);
  appbar([{icon:"home",label:"Inicio",href:homeHref(p)}]);
  updateScore();
  document.getElementById("fichaH").focus({preventScroll:true});
}
function ensClock(){
  const v=ensView; if(!v) return; const el=document.getElementById("ensClock"); if(!el) return;
  const left=v.E.minutos*60-v.st.el;
  el.textContent=v.rev?"Revisión":(left>=0?fmtT(left):"+"+fmtT(-left)); if(!v.rev) el.setAttribute("title","Tiempo restante"); el.classList.toggle("over",!v.rev&&left<0); el.classList.toggle("low",!v.rev&&left>=0&&left<600);
}
function ensShow(){
  const v=ensView, {e,st,rev}=v, i=st.cur, q=e.qs[i], order=ensOrder(e,i), chosen=st.a[i], n=e.qs.length;
  const nA=Object.keys(st.a).length, marked=st.mk.includes(i);
  document.getElementById("ensTop").innerHTML=`<div class="ens-bar">
    <span class="ens-pos"><b>${i+1}</b><span>/${n}</span></span>
    <span class="ens-clock" id="ensClock" aria-live="off" title="Tiempo restante"></span>
    <span class="ens-prog" role="progressbar" aria-label="Preguntas respondidas" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${nA}"><i style="width:${(nA/n*100).toFixed(1)}%"></i></span>
    <button class="btn ens-b" type="button" id="ensSwitchBtn" aria-label="Cambiar de ensayo">${ICON.swap}<span>Ensayos</span></button>
    <button class="btn ens-b" type="button" id="ensGridBtn" aria-label="${rev?"Ver las preguntas":"Ver la grilla de preguntas"}">${ICON.list}<span>${rev?"Preguntas":"Grilla"}</span></button>
    ${rev?`<a class="btn ens-b" href="${ensHref(e)}">Resultado</a>`:`<button class="btn primary ens-b" type="button" id="ensEnd">Terminar</button>`}</div>`;
  let fb="";
  if(rev){const ok=chosen===corIdx(q), pos=order.indexOf(corIdx(q));
    fb=`<div class="feedback ${ok?"ok":"no"}" role="status"><span class="verdict">${chosen===undefined?`Sin responder. La respuesta correcta es la ${LETTERS[pos]}.`:ok?"¡Correcta!":`Casi. La respuesta correcta es la ${LETTERS[pos]}.`}</span><span>${q.ex}</span></div>
      <p class="ens-tema">Tema: <a href="${L(p_temaHref(v.p,(q.tp||"")+"|"+q.t))}">${temaName(v.p,(q.tp||"")+"|"+q.t)}</a>${e.piloto.includes(i+1)?" · <i>pregunta piloto (no contó para el puntaje)</i>":""}</p>`}
  document.getElementById("ensQ").innerHTML=`<div class="q ens-q">
    <div class="q-top"><span class="q-num">Pregunta ${i+1}</span>${rev?"":`<button class="mk-btn${marked?" on":""}" type="button" id="ensMark" aria-pressed="${marked}"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v17l-6-4-6 4z"${marked?' fill="currentColor"':""}/></svg>${marked?"Marcada para revisar":"Marcar para revisar"}</button>`}</div>
    <div class="q-prompt">${wrapTables(q.p)}</div>
    <button class="btn board-btn wide" type="button" id="ensBoard" data-board="ens-${e.id}-${i}">${ICON.board} Abrir pizarra<span class="dot"></span></button>
    <div class="opts" role="radiogroup" aria-label="Alternativas">${order.map((oi,pos)=>{
      let c=""; if(rev){c=oi===corIdx(q)?" right":(oi===chosen?" wrong":" dim")} else if(oi===chosen) c=" sel";
      return `<button class="opt${c}" type="button" role="radio" aria-checked="${oi===chosen}" data-oi="${oi}"${rev?" disabled":""}><span class="L">${LETTERS[pos]}</span><span>${q.o[oi]}</span></button>`}).join("")}</div>
    ${fb}
    <div class="q-actions"><button class="btn" type="button" id="ensPrev"${i===0?" disabled":""}>← Anterior</button><button class="btn primary" type="button" id="ensNext">${i===n-1?(rev?"Ver resultado":"Terminar"):"Siguiente →"}</button></div>
  </div>`;
  if(!rev){
    document.querySelectorAll("#ensQ .opt").forEach(b=>b.onclick=()=>{const oi=+b.dataset.oi; if(st.a[i]===oi) delete st.a[i]; else st.a[i]=oi; ensSave(e,st); ensShow()});
    document.getElementById("ensMark").onclick=()=>{const k=st.mk.indexOf(i); if(k>=0) st.mk.splice(k,1); else st.mk.push(i); ensSave(e,st); ensShow()};
    document.getElementById("ensEnd").onclick=ensAskEnd;
  }
  const go=d=>{const j=i+d; if(j<0) return; if(j>=n){if(rev) navTo(ensHref(e)); else ensAskEnd(); return} st.cur=j; if(!rev) ensSave(e,st); ensShow(); window.scrollTo(0,0)};
  document.getElementById("ensPrev").onclick=()=>go(-1);
  document.getElementById("ensNext").onclick=()=>go(1);
  document.getElementById("ensGridBtn").onclick=ensGrid;
  document.getElementById("ensSwitchBtn").onclick=ensSwitch;
  ensClock();
  const openB=()=>openDrawer({title:`Ensayo ${e.n} · pregunta ${i+1}`,key:`ens-${e.id}-${i}`,opener:document.getElementById("ensBoard")});
  document.getElementById("ensBoard").onclick=openB;
  if(!drawer.hidden&&pad.key&&pad.key.startsWith(`ens-${e.id}-`)&&pad.key!==`ens-${e.id}-${i}`){pad.setKey(`ens-${e.id}-${i}`);padSync();drawer.setAttribute("aria-label",`Pizarra: Ensayo ${e.n} · pregunta ${i+1}`)}
  inkDots();
  appbar([
    {icon:"list",label:rev?"Preguntas":"Grilla",id:"abGrid",onclick:ensGrid},
    {icon:"left",label:"Anterior",id:"abPrev",disabled:i===0,onclick:()=>go(-1)},
    {icon:"board",label:"Pizarra",id:"abBoard",chalk:true,onclick:openB},
    {icon:"right",label:i===n-1?(rev?"Resultado":"Terminar"):"Siguiente",id:"abNext",primary:true,onclick:()=>go(1)}
  ]);
}
const splitT=(p,id)=>{const [a,b]=id.includes("|")?id.split("|"):["",id];return [PBY[a]||p,b]};
const temaName=(p,id)=>{const [P,t0]=splitT(p,id);const t=P.temas.find(x=>x.id===t0);return t?`${P!==p?P.short+" · ":""}${t.n}. ${t.name}`:t0};
const p_temaHref=(p,id)=>{const [P,t0]=splitT(p,id);const t=P.temas.find(x=>x.id===t0);return t?temaHref(P,t,"t").slice(1):""};
function ensGrid(){
  const v=ensView; if(!v) return; const {e,st,rev}=v;
  const body=document.getElementById("sheetBody");
  document.getElementById("sheetTitle").textContent=rev?"Revisar preguntas":`Ensayo ${e.n}`;
  const cls=i=>{if(rev) return st.a[i]===undefined?" blank":(st.a[i]===corIdx(e.qs[i])?" ok":" no"); return (st.a[i]!==undefined?" ans":"")+(st.mk.includes(i)?" mk":"")};
  const nA=Object.keys(st.a).length;
  body.innerHTML=`<p class="sheet-note">${rev?"Verde: correcta · Rojo: incorrecta · Gris: sin responder.":`${nA} de ${e.qs.length} respondidas${st.mk.length?` · ${st.mk.length} marcada${st.mk.length>1?"s":""} ★`:""}. Toca un número para ir a esa pregunta.`}</p>
    ${v.E.groups.map(G=>{const ej=G.id;const idx=e.qs.map((q,i)=>q.g===ej?i:-1).filter(i=>i>=0); if(!idx.length) return "";
      return `<h4><i style="background:${gColor(v.E,ej)}"></i>${G.name}</h4><div class="ens-grid">${idx.map(i=>`<button type="button" class="eg${cls(i)}${i===st.cur?" cur":""}" data-i="${i}">${i+1}</button>`).join("")}</div>`}).join("")}
    ${rev?"":`<button class="btn primary wide" type="button" id="gridEnd" style="margin-top:14px">Terminar ensayo</button>`}`;
  body.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{st.cur=+b.dataset.i; if(!rev) ensSave(e,st); closeSheet(); ensShow(); window.scrollTo(0,0)});
  const ge=document.getElementById("gridEnd"); if(ge) ge.onclick=()=>{closeSheet();ensAskEnd()};
  sheet.hidden=false; backdrop.hidden=false; document.body.classList.add("locked"); document.getElementById("sheetClose").focus();
}
/* Lo que fallaste en un ensayo entra a tu repaso (las que dejaste en blanco no) */
function repEnsayo(e,st){
  const l=[]; e.qs.forEach((q,i)=>{if(st.a[i]===undefined||st.a[i]===corIdx(q)) return; const k=repKeyEns(e,i,q); if(k) l.push([k.key,k.h,false])});
  repResultados(l);
}
function ensAskEnd(){
  const v=ensView; if(!v||v.rev) return; const {e,st}=v, blank=e.qs.length-Object.keys(st.a).length;
  const body=document.getElementById("sheetBody");
  document.getElementById("sheetTitle").textContent="¿Terminar el ensayo?";
  body.innerHTML=`<p class="sheet-note">${blank?`Te quedan <b>${blank}</b> pregunta${blank>1?"s":""} sin responder. En la PAES no se descuenta por error: conviene marcar algo en todas.`:"Respondiste todas las preguntas."}${st.mk.length?` Tienes ${st.mk.length} marcada${st.mk.length>1?"s":""} para revisar.`:""}</p>
    <div class="doc-actions"><button class="btn primary" type="button" id="endYes">Terminar y ver mi puntaje</button><button class="btn" type="button" id="endNo">Seguir respondiendo</button></div>`;
  document.getElementById("endNo").onclick=closeSheet;
  document.getElementById("endYes").onclick=()=>{st.done=true; ensSave(e,st); ensStop(); closeSheet(); repEnsayo(e,st);
    {const sc=ensScore(v.E,e,st),h=getHist(); h.push({e:e.id,f:Date.now(),ok:sc.ok,n:e.qs.length,pts:sc.puntaje||null,pct:sc.pct,el:Math.round(st.el)}); store.set(HIST_KEY,cleanHist(h)); syncNow()} renderEnsResult(v.p,v.E,e,st); window.scrollTo(0,0); {const sc2=ensScore(v.E,e,st); celebra(`¡Terminaste el ensayo ${e.n}! ${sc2.puntaje?sc2.puntaje+" puntos estimados":sc2.pct+"% de logro"}. Mira abajo qué estudiar ahora.`,true)}};
  sheet.hidden=false; backdrop.hidden=false; document.body.classList.add("locked"); document.getElementById("endYes").focus();
}

/* ---------- resultado ---------- */
function renderEnsResult(p,E,e,st){
  ensStop(); ensView=null;
  const sc=ensScore(E,e,st), n=e.qs.length;
  document.getElementById("crumb").textContent=`Ensayo ${e.n} · resultado`;
  const temaRows=Object.keys(sc.byTema).map(id=>({id,...sc.byTema[id],pc:sc.byTema[id].ok/sc.byTema[id].n})).sort((a,b)=>a.pc-b.pc||b.n-a.n);
  /* qué estudiar: primero donde respondiste y fallaste; las en blanco no dicen qué sabes, así que van al final */
  const resp=r=>r.n-r.bl, malas=r=>resp(r)-r.ok, pr=r=>r.ok/resp(r);
  const weak=temaRows.filter(r=>malas(r)&&pr(r)<0.6).sort((a,b)=>(resp(b)>1)-(resp(a)>1)||pr(a)-pr(b)||malas(b)-malas(a)).slice(0,4);
  if(weak.length<4) weak.push(...temaRows.filter(r=>r.bl&&r.pc<0.6&&!weak.includes(r)).sort((a,b)=>b.bl-a.bl).slice(0,4-weak.length));
  const lv=sc.puntaje||(sc.pct>=85?800:sc.pct>=65?650:sc.pct>=45?500:0);const nivel=lv>=800?"Excelente: estás en el nivel de las carreras más exigentes.":lv>=650?"Muy bien. Afinando tus temas débiles puedes subir harto.":lv>=500?"Vas bien encaminado. Repasa los temas de abajo y haz otro ensayo en 2 o 3 días.":"Hay que reforzar la base. Repasa los temas de abajo antes del próximo ensayo.";
  const ids=new Set(E.ensayos.map(x=>x.id)), hh=getHist().filter(x=>ids.has(x.e)), val=x=>E.conv&&x.pts!==null?x.pts:x.pct;
  let ix=-1; hh.forEach((x,k)=>{if(x.e===e.id) ix=k}); const prevH=ix>0?hh[ix-1]:null, curH_=ix>=0?hh[ix]:null, delta=prevH&&curH_?val(curH_)-val(prevH):null;
  const frac=sc.puntaje?Math.max(0,Math.min(1,sc.puntaje/1000)):sc.pct/100, R=54, C=2*Math.PI*R;
  const gauge=`<svg class="res-gauge" viewBox="0 0 128 128" aria-hidden="true"><circle class="bg" cx="64" cy="64" r="${R}"/><circle class="fg" cx="64" cy="64" r="${R}" style="stroke-dasharray:${(C*frac).toFixed(1)} ${C.toFixed(1)}"/></svg>`;
  const porPreg=(E.minutos/n).toFixed(1).replace(".",",");
  const consejo=sc.blank?`Dejaste ${sc.blank} en blanco. No descuentan: marca algo en todas. Calcula unos ${porPreg} min por pregunta.`
    :st.el>E.minutos*60?`Te pasaste del tiempo. Calcula unos ${porPreg} min por pregunta y deja las difíciles para el final.`:"";
  /* "Practicar": va a la práctica del tema y rehace lo que tengas malo ahí */
  const practicar=(id,cls)=>{const [P,t0]=splitT(p,id), t=P.temas.find(x=>x.id===t0); return t?`<a class="btn${cls}" href="${temaHref(P,t,"p")}" data-rehacer="${P.id}.${t.id}">Practicar</a>`:""};
  const proximo=weak.length?`<div class="res-next"><h3>Qué estudiar ahora</h3>
      <ul class="res-weak">${weak.map(r=>`<li><span><b>${temaName(p,r.id)}</b><small>${resp(r)?`${r.ok} de ${resp(r)} correctas`:"Sin responder"}${resp(r)&&r.bl?` · ${r.bl} en blanco`:""}</small></span>${practicar(r.id," primary")}</li>`).join("")}</ul>
      </div>`
    :`<div class="res-next"><h3>Sin temas flojos</h3><p class="res-tip">Sigue con tu rutina: un ensayo cada 1 o 2 semanas.</p></div>`;
  document.getElementById("view").innerHTML=`
  <section class="ens-res">
    <div class="res-main"><div class="res-score"><div class="res-g">${gauge}<b>${sc.puntaje||sc.pct+"%"}</b></div><small>${sc.puntaje?"Puntaje estimado de 1.000":"Logro sobre las que cuentan"}</small></div>
      <div class="res-side">
        <p class="res-msg">${nivel}</p>
        ${delta!==null?`<p class="res-delta ${delta>0?"up":delta<0?"down":""}">${delta>0?`▲ Subiste ${delta} ${sc.puntaje?"puntos":"puntos de logro"} desde tu ensayo anterior`:delta<0?`▼ Bajaste ${-delta} ${sc.puntaje?"puntos":"puntos de logro"}: repasa los temas de abajo`:"Te mantienes igual que en tu ensayo anterior"}</p>`:`<p class="res-delta">Tu primer ensayo de ${p.short}: desde aquí vas a ver tu avance</p>`}
        ${consejo?`<p class="pf-consejo">${consejo}</p>`:""}
        <dl class="res-stats"><div><dt>Correctas</dt><dd>${sc.ok}<span>/${n}</span></dd></div><div><dt>Cuentan</dt><dd>${sc.okP}<span>/${sc.cuentan}</span></dd></div><div><dt>Tiempo</dt><dd>${fmtT(st.el)}</dd></div>${sc.blank?`<div><dt>Sin responder</dt><dd>${sc.blank}</dd></div>`:""}</dl>
      </div></div>
    ${proximo}
    <div class="doc-actions"><a class="btn primary" href="${ensHref(e,true)}">Revisar preguntas</a><a class="btn" href="${e.custom?L(`${p.id}-crear`):ensHomeHref(p)}">${e.custom?"Crear otro ensayo":"Volver a los ensayos"}</a><details class="pf-resmas"><summary class="btn">Más</summary><div><button class="btn" type="button" id="ensShareCard">Compartir mi racha</button><button class="btn" type="button" id="ensRetry">Repetir ensayo</button></div></details></div>
    ${desInvita()}
  </section>
  <details class="block res-det">
    <summary>Ver detalle por eje y por tema</summary>
    <p class="eyebrow">Por eje</p>
    <div class="panel res-ejes">${E.groups.filter(G=>sc.byEje[G.id]).map(G=>{const k=G.id,r=sc.byEje[k],pc=r.ok/r.n;
      return `<div class="re-row"><span>${G.name}</span><span class="re-bar"><i style="width:${(pc*100).toFixed(0)}%;background:${gColor(E,k)}"></i></span><b>${r.ok}/${r.n}</b></div>`}).join("")}</div>
    <p class="eyebrow" style="margin-top:20px">Por tema</p>
    <div class="panel pred-wrap" style="display:block"><table class="pred"><thead><tr><th>Tema</th><th>Correctas</th><th></th></tr></thead><tbody>
      ${temaRows.map(r=>`<tr><td>${temaName(p,r.id)}</td><td class="num ${r.pc>=0.8?"good":r.pc<0.5?"bad":""}">${r.ok}/${r.n}</td><td>${practicar(r.id,"")}</td></tr>`).join("")}
    </tbody></table></div>
    <p class="sources">${E.conv?`Puntaje estimado con la ${esc(E.convFuente)}. El puntaje real depende de la tabla de ese año.`:"Logro = correctas sobre las preguntas que cuentan (5 son piloto)."}</p>
  </details>`;
  document.getElementById("ensShareCard").onclick=()=>openTarjeta(tjDatos("barra"));
  document.getElementById("ensRetry").onclick=()=>{const b=document.getElementById("ensRetry");
    if(b.dataset.armed){try{localStorage.removeItem(ensKey(e))}catch(x){} tomb("e",e.id); syncSoon(); localKeys().filter(k=>k.startsWith(`m1v2:board:ens-${e.id}-`)).forEach(k=>{try{localStorage.removeItem(k)}catch(x){}}); navTo(ensHref(e)); route(); return}
    b.dataset.armed="1"; b.textContent="¿Seguro? Se borra este intento (tu historial de puntajes se mantiene)"; b.classList.add("danger")};
  appbar([
    {icon:"home",label:"Ensayos",href:ensHomeHref(p)},
    {icon:"book",label:"Revisar",href:ensHref(e,true),primary:true}
  ]);
  updateScore();
}

/* ======================= navegación ======================= */
/* Selector de prueba: píldora (abre el mapa de temas) y flechas ‹ › en PC. En celular se desliza sobre la píldora. */
function ppSel(p,extra){
  const k=PRUEBAS.indexOf(p), n=PRUEBAS.length, prev=PRUEBAS[(k-1+n)%n], next=PRUEBAS[(k+1)%n];
  return `<div class="pp2${extra?" "+extra:""}" data-pp style="--pc:${P_COL[p.id]||"#3d7bff"}">
    <div class="pp2-main">
      <a class="pp2-arr" href="${homeHref(prev)}" aria-label="Prueba anterior: ${prev.name}" title="${prev.name}">‹</a>
      <button type="button" class="pp2-cur" data-temas="${p.id}" aria-haspopup="dialog" aria-label="${p.name}: ver temas y cambiar de prueba" title="Temas y pruebas"><span class="pp2-ic" aria-hidden="true">${P_IC[p.id]||ICON.book}</span><span class="pp2-txt"><b>${p.short}</b><small>${esc(p.tipo||p.name)}</small></span><svg class="pp2-v" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>
      <a class="pp2-arr" href="${homeHref(next)}" aria-label="Prueba siguiente: ${next.name}" title="${next.name}">›</a>
    </div>
  </div>`;
}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-temas]"); if(b) openSheet("temas",b.dataset.temas)});
/* Deslizar con el dedo: a la izquierda = siguiente prueba, a la derecha = anterior */
document.addEventListener("touchstart",e=>{const pp=e.target.closest&&e.target.closest("[data-pp]"); if(!pp||e.touches.length!==1) return;
  pp._t={x:e.touches[0].clientX,y:e.touches[0].clientY}},{passive:true});
document.addEventListener("touchend",e=>{const pp=e.target.closest&&e.target.closest("[data-pp]"); if(!pp||!pp._t) return;
  const dx=e.changedTouches[0].clientX-pp._t.x, dy=e.changedTouches[0].clientY-pp._t.y; pp._t=null;
  if(Math.abs(dx)<40||Math.abs(dx)<Math.abs(dy)*1.5) return;
  const a=pp.querySelectorAll(".pp2-arr")[dx<0?1:0]; if(a){e.preventDefault(); navTo(a.getAttribute("href"))}});
let sideTab="aprende";
function renderSide(cur,tab){
  if(tab) sideTab=tab; else tab=sideTab;
  const p=CUR, tNow=p.temas.find(t=>t.id===cur);
  let h="", lista="";
  if(!tNow){h=ppSel(p); h+=`<a href="${homeHref(p)}" class="home${cur==="inicio"?" on":""}"><span>Inicio ${p.short}</span></a>`}
  p.ejes.forEach(e=>{const ts=p.temas.filter(t=>t.eje===e.id);if(!ts.length) return;
    const col=ejeColor(p,e.id);
    lista+=`<h4 class="tl-h"><i style="background:${col}"></i>${e.name}</h4>`;
    ts.forEach(t=>{const r=temaProgress(p,t), pc=r.n?Math.round(r.ok/r.n*100):0, done=r.ok===r.n;
      lista+=`<a href="${temaHref(p,t,"t")}" class="tl${cur===t.id?" on":""}${done?" done":""}" style="--c:${col}" aria-label="${t.n}. ${t.name}: ${pc}% logrado">
        <span class="tl-n">${done?"✓":t.n}</span><span class="tl-name">${t.name}<span class="tl-bar"><i style="width:${pc}%"></i></span></span>${done?"":`<small>${pc}%</small>`}</a>`});
  });
  if(tNow){
    const r=temaProgress(p,tNow), pc=r.n?Math.round(r.ok/r.n*100):0, col=ejeColor(p,tNow.eje), k=p.temas.indexOf(tNow), ant=p.temas[k-1], sig=p.temas[k+1];
    h=`<a class="side-back" href="${homeHref(p)}">${ICON.left||"‹"}<span>Volver a ${p.short}</span></a>
    <div class="side-now" style="--c:${col}"><small>Tema ${tNow.n} de ${p.temas.length}</small><b>${tNow.name}</b>
      <span class="tl-bar"><i style="width:${pc}%"></i></span><span class="sn-meta">Llevas ${pc}%</span>
      <nav class="sn-tabs" aria-label="Partes del tema"><a href="${temaHref(p,tNow,"t")}"${tab==="aprende"?' class="on" aria-current="page"':""}>Aprende</a><a href="${temaHref(p,tNow,"p")}"${tab==="practica"?' class="on" aria-current="page"':""}>Practica</a></nav>
      ${tab==="aprende"?`<ol class="sn-parts">${tNow.partes.map((x,i)=>`<li><button type="button" data-goto="parte-${i+1}"><span>${x.extra?"+":i+1}</span>${tituloParte(x)}</button></li>`).join("")}</ol>`:""}
      <div class="sn-step">${ant?`<a href="${temaHref(p,ant,"t")}" title="${ant.name}">‹ Anterior</a>`:"<span></span>"}${sig?`<a href="${temaHref(p,sig,"t")}" title="${sig.name}">Siguiente ›</a>`:""}</div></div>
    <details class="side-all"><summary>Ver todos los temas</summary>${lista}</details>`;
  } else h+=lista;
  document.getElementById("side").innerHTML=h; requestAnimationFrame(()=>window.fitSticky&&fitSticky());
  /* botón ⚡ Ultra intensivo al centro de la barra superior */
  const ti=document.getElementById("tbIntens"), E=ensOf(p);
  if(ti){ti.hidden=true; if(E){ti.href=ensHomeHref(p); ti.classList.toggle("on",cur==="ensayos");
    const dn=E.ensayos.filter(e=>ensState(e).done).length; document.getElementById("tbIntensN").textContent=`${dn}/${E.ensayos.length}`;
    ti.setAttribute("aria-label",`Ultra intensivo de ${p.short}: ${dn} de ${E.ensayos.length} ensayos hechos`)}}
  document.getElementById("pickName").textContent=p.short;
  document.getElementById("brand").href=L("");
}
function updateScore(){
  const r=pruebaProgress(CUR), tbs=document.getElementById("tbStreak");
  if(tbs){const a=actividad().racha; tbs.hidden=false; tbs.className="tb-streak"+(a?"":" off"); tbs.innerHTML=`<i aria-hidden="true">${ICON.flame}</i>${a}`; tbs.setAttribute("aria-label",a?`Racha: ${a} ${a===1?"día":"días"} estudiando. Toca para compartir tu tarjeta`:"Sin racha todavía: responde una pregunta hoy")}
  repBadge();
  document.getElementById("score").innerHTML=`${ring(r.ok,r.n,26)}<span><b>${r.n?Math.round(r.ok/r.n*100):0}%</b><span class="long"> logrado</span></span>`;
  renderRail();
}
function continueTarget(p){return p.priority.find(t=>temaProgress(p,t).done<t.qs.length)||p.priority.find(t=>temaProgress(p,t).ok<t.qs.length)||null}
/* Dónde vas: un solo lugar, guardado solo en este dispositivo ("paes:aqui"). Lo anotan la lección (tab "t") y la práctica (tab "p"). */
function aquiSet({pid,tid,tab,parte,q}){
  const P=typeof pid==="string"&&PBY[pid], t=P&&P.temas.find(x=>x.id===tid); if(!t||(tab!=="t"&&tab!=="p")) return;
  const a=aquiGet(), igual=a&&a.pid===pid&&a.tid===tid;
  store.set("paes:aqui",{v:1,pid,tid,tab,parte:parte==null&&igual?a.parte:parte,q:q==null&&igual?a.q:q,t:Date.now()});
}
function aquiGet(){
  const a=store.get("paes:aqui",null); if(!a||typeof a!=="object"||a.v!==1||typeof a.pid!=="string") return null;
  const P=PBY[a.pid], t=P&&P.temas.find(x=>x.id===a.tid); if(!t||(a.tab!=="t"&&a.tab!=="p")) return null;
  return {pid:a.pid,tid:a.tid,tab:a.tab,parte:Number.isInteger(a.parte)&&a.parte>=1&&a.parte<=30?a.parte:null,
    q:Number.isInteger(a.q)&&a.q>=0&&a.q<t.qs.length?a.q:null,t:Number.isFinite(a.t)&&a.t>0?a.t:0};
}
function appbar(items){
  /* "Más" reemplaza a "Prueba(s)" en todas las pantallas; la práctica y el examen quedan igual */
  items=items.filter(it=>it.id!=="abPrueba").map(it=>it.id==="abTemas"?{...it,icon:"tent"}:it);
  if(!items.some(it=>it.id==="abBoard"||it.id==="abGrid")){const k=items.findIndex(it=>it.primary);
    items.splice(k<0?items.length:k,0,{icon:"list",label:"Más",id:"abMas",onclick:()=>openSheet("mas")})}
  document.getElementById("appbar").innerHTML=items.map(it=>{
    const cls=`ab${it.on?" on":""}${it.primary?" primary":""}${it.chalk?" chalk":""}`;
    return it.href?`<a class="${cls}" href="${it.href}">${ICON[it.icon]}<span>${it.label}</span></a>`
      :`<button class="${cls}" type="button" id="${it.id}"${it.disabled?" disabled":""}>${ICON[it.icon]}<span>${it.label}</span></button>`}).join("");
  items.forEach(it=>{if(it.onclick){const el=document.getElementById(it.id);if(el) el.onclick=it.onclick}});
}
/* Color de la prueba que se estudia (solo visual): lo usan barras, títulos y botones del inicio, la lección y la práctica */
const colorPrueba=p=>document.body.style.setProperty("--pc",(typeof P_COL!=="undefined"&&P_COL[p.id])||"#5ad3c4");
function setPrueba(p){if(CUR!==p||store.get("paes:prueba",null)!==p.id){CUR=p;store.set("paes:prueba",p.id)} document.title=`DalePAES · ${p.short}`; colorPrueba(p)}

let routedPath="";
/* ======================= Mi meta: carrera, puntaje estimado y plan diario =======================
   Datos de carreras: static/carreras.json (DEMRE, Oferta Definitiva Admisión 2027; lo arma datos/carreras_demre.py).
   La meta (carrera, NEM, Ranking, corte, ciencia) se guarda SOLO en este dispositivo ("paes:meta"). */
const META_K="paes:meta";
let CARR=null, carrLoad=null;
function loadCarreras(){
  if(CARR) return Promise.resolve(CARR);
  if(!carrLoad) carrLoad=fetch(PATHS?"/carreras.json":"carreras.json").then(r=>{if(!r.ok) throw 0;return r.json()})
    .then(d=>{if(!d||!Array.isArray(d.u)||!Array.isArray(d.c)||!Array.isArray(d.campos)) throw 0;
      const F=d.campos; CARR={fuente:String(d.fuente||""),cf:d.cortes&&typeof d.cortes==="object"?d.cortes:{},u:d.u.map(String),c:d.c.map(r=>{const o={};F.forEach((k,i)=>o[k]=k==="cod"||k==="nombre"||k==="sede"?String(r[i]):Number(r[i])||0);return o})};return CARR})
    .catch(e=>{carrLoad=null;throw e});
  return carrLoad;
}
const pInt=(v,lo,hi)=>{if(v===""||v===null||v===undefined) return null;const n=Math.round(Number(v));return Number.isFinite(n)&&n>=lo&&n<=hi?n:null};
function metaGet(){const m=store.get(META_K,null);if(!m||typeof m!=="object") return {cien:"bio"};
  return {cod:/^\d{5}$/.test(m.cod)?m.cod:null,nem:pInt(m.nem,100,1000),rk:pInt(m.rk,100,1000),corte:pInt(m.corte,100,1000),
    cien:["bio","fis","qui"].includes(m.cien)?m.cien:"bio"}}
const metaSet=m=>store.set(META_K,m);
/* % de logro -> puntaje PAES aproximado: se usa la tabla oficial de M1 como referencia para todas las pruebas */
function pctPts(pct){const E=PBY.m1&&ensOf(PBY.m1), T=E&&E.conv;pct=Math.max(0,Math.min(1,pct));
  return Math.round(T?T[Math.round(pct*(T.length-1))]:100+900*pct)}
/* Estimación de una prueba: promedio de los últimos 3 ensayos terminados; si no hay, la práctica (desde 15 respuestas) */
function estPrueba(p){
  if(!p) return null;
  const E=ensOf(p), hechos=[];
  if(E) E.ensayos.forEach(e=>{const st=ensState(e);if(st.done){const sc=ensScore(E,e,st);hechos.push({u:st.u,pts:sc.puntaje||pctPts(sc.okP/sc.cuentan)})}});
  if(hechos.length){hechos.sort((a,b)=>b.u-a.u);const ult=hechos.slice(0,3);
    return {pts:Math.round(ult.reduce((a,x)=>a+x.pts,0)/ult.length),src:"ensayo",n:ult.length,ultimo:ult[0].u}}
  const r=pruebaProgress(p);
  if(r.done>=15) return {pts:pctPts(r.ok/r.done*.92),src:"practica",n:r.done,ultimo:0};
  const escrito=alcGet()[ALC_PB[p.id]];   // lo que anotaste en ¿Me alcanza?
  return escrito?{pts:escrito,src:"escrito",n:0,ultimo:0}:null;
}
/* Qué pruebas pide la carrera y cuánto pesa cada una (si acepta Ciencias o Historia, cuenta la mejor) */
function metaPruebas(c,m,estOf=estPrueba){
  const out=[], cienP=PBY[m.cien], cienL="Ciencias ("+(cienP?cienP.short:"")+")";
  const add=(id,w,p,lbl)=>{if(w>0) out.push({id,w,p,lbl,est:estOf(p)})};
  add("cl",c.cl,PBY.cl,"Competencia Lectora"); add("m1",c.m1,PBY.m1,"Matemática 1"); add("m2",c.m2,PBY.m2,"Matemática 2");
  if(c.his&&c.cien){
    const h={id:"his",w:c.his,p:PBY.his,lbl:"Historia",est:estOf(PBY.his)}, s={id:m.cien,w:c.cien,p:cienP,lbl:cienL,est:estOf(cienP)};
    const best=(h.est&&(!s.est||h.est.pts>=s.est.pts))?h:s; best.lbl+=` <small>o ${best===h?"Ciencias":"Historia"} (cuenta la mejor)</small>`; out.push(best)}
  else{add("his",c.his,PBY.his,"Historia"); add(m.cien,c.cien,cienP,cienL)}
  return out;
}
/* Ponderado de una carrera: (NEM·peso + Ranking·peso + suma de peso·puntaje de cada prueba) / (100 − peso de la prueba especial).
   Lo usan Mi meta (puntajes estimados con tus ensayos) y ¿Me alcanza? (puntajes que escribe la persona). */
const pondCalc=(c,nem,rk,ps)=>(c.nem*nem+c.rk*rk+ps.reduce((a,x)=>a+x.w*x.est.pts,0))/(100-c.esp);
function metaCalc(c,m,estOf){
  const ps=metaPruebas(c,m,estOf), falta=ps.filter(x=>!x.est);
  let pond=null;
  if(!falta.length&&m.nem&&m.rk&&c.esp<100) pond=pondCalc(c,m.nem,m.rk,ps);
  const cl=ps.find(x=>x.id==="cl"), m1=ps.find(x=>x.id==="m1");
  const prom=cl&&cl.est&&m1&&m1.est?Math.round((cl.est.pts+m1.est.pts)/2):null;
  return {ps,falta,pond,prom};
}
/* Plan de hoy: primero lo que más suma a tu ponderado (peso x puntos que te faltan); un ensayo si hace rato no mides */
function metaPlan(c,m){
  const d=Math.max(1,daysLeft()), ps=metaPruebas(c,m).filter(x=>x.p);
  ps.forEach(x=>{const s=x.est?x.est.pts:550;x.score=x.w*(1000-s)*(x.est?1:1.4)});
  ps.sort((a,b)=>b.score-a.score);
  const tareas=[];
  ps.slice(0,d<=7?2:3).forEach((x,i)=>tareasDe(x,i===0,tareas));
  return tareas;
}
function tareasDe(x,conEns,tareas){
  const nx=continueTarget(x.p), E=ensOf(x.p);
  const sinEns=!x.est||x.est.src!=="ensayo"||Date.now()-x.est.ultimo>4*86400000;
  const ens=E&&E.ensayos.find(e=>!ensState(e).done);
  if(conEns&&sinEns&&ens) tareas.push({ic:ICON.clock,t:`Haz un ensayo de ${esc(x.p.short)}`,s:x.est&&x.est.src==="ensayo"?"Hace más de 4 días que no mides esta prueba.":"Así sé cuánto llevas de verdad en esta prueba.",href:ensHref(ens)});
  if(nx) tareas.push({ic:P_IC[x.p.id]||ICON.book,t:`Practica ${esc(x.p.short)}: ${esc(nx.name)}`,s:`Pesa ${x.w}% en tu carrera${x.est?` · ${x.est.src==="escrito"?"anotaste":"vas en ~"}${x.est.src==="escrito"?" ":""}${x.est.pts} pts`:""}.`,href:temaHref(x.p,nx,"p")});
  return tareas;
}
const metaCarrera=m=>CARR&&m.cod?CARR.c.find(x=>x.cod===m.cod)||null:null;
const corteDe=(c,m)=>m.corte||(c&&c.corte>=100?c.corte:null);
function corteInfo(c){const f=c&&c.corte>=100&&(c.cs===1?CARR.cf.m:CARR.cf[String(c.u)]);
  return f?{v:c.corte,txt:`Puntaje del ${esc(f.tipo)} en la Admisión ${esc(f.admision)}`,url:/^https:\/\//.test(f.fuente)?f.fuente:""}:null}
const uniCorta=u=>u.replace(/^Pontificia Universidad Católica/,"PUC").replace(/^Universidad /,"U. ");
const fmtCorte=v=>String(Math.round(v*100)/100).replace(".",",");
const faltaTxt=r=>r.falta.length?`Te falta medir: ${r.falta.map(x=>esc(x.p?x.p.short:x.id)).join(", ")}`:"Escribe tu NEM y tu Ranking";
/* Tarjeta para el inicio de cada prueba */
function metaCardHTML(p){
  const m=metaGet(), go=`href="${L("meta")}"`;
  if(!m.cod) return `<a class="meta-card" ${go}><span class="mc-ic">${ICON.goal}</span><span><small>En prueba · Puntaje para tu carrera</small><b>Elige tu carrera y te armo un plan diario</b></span>${ICON.play}</a>`;
  const c=metaCarrera(m);
  if(!c){loadCarreras().then(()=>{const el=document.getElementById("metaCard");if(el&&metaCarrera(metaGet())) el.outerHTML=metaCardHTML(p)}).catch(()=>{});
    return `<a class="meta-card" id="metaCard" ${go}><span class="mc-ic">${ICON.goal}</span><span><small>Tu meta</small><b>Ver mi plan de hoy</b></span>${ICON.play}</a>`}
  const r=metaCalc(c,m), ct=corteDe(c,m), gap=r.pond&&ct?Math.round(r.pond-ct):null;
  const card=`<a class="meta-card" ${go}><span class="mc-ic">${ICON.goal}</span><span><small>Tu meta · ${esc(uniCorta(CARR.u[c.u]))}</small><b>${esc(c.nombre)}</b><em>${r.pond?`Vas en ~${Math.round(r.pond)} pts${gap!==null?` · ${gap>=0?`${gap} sobre el corte`:`te faltan ${-gap}`}`:""}`:faltaTxt(r)} · ver mi plan completo</em></span>${ICON.play}</a>`;
  return `<div id="metaCard">${card}</div>`;
}
let metaFiltro=null;
function renderMeta(){
  document.body.classList.add("landing"); curTemaId=null;
  document.getElementById("crumb").textContent="Mi meta"; document.title=`${SITE.name} · Mi meta`;
  const V=document.getElementById("view");
  V.innerHTML=`<section class="meta-wrap"><p class="meta-load">Cargando carreras…</p></section>`;
  appbar([{icon:"swap",label:"Pruebas",id:"abPrueba",onclick:()=>openSheet("pruebas")},{icon:"play",label:"Estudiar",href:homeHref(CUR),primary:true}]);
  loadCarreras().then(()=>{if(curH()==="meta") drawMeta()}).catch(()=>{if(curH()==="meta") V.innerHTML=`<section class="meta-wrap"><h1>Mi meta</h1><p>No pude cargar la lista de carreras. Revisa tu conexión y vuelve a intentarlo.</p></section>`});
}
function drawMeta(){
  const m=metaGet(), c=metaCarrera(m), ci=corteInfo(c), V=document.getElementById("view");
  const uSel=metaFiltro!==null?metaFiltro:(c?c.u:-1);
  const opsU=CARR.u.map((u,i)=>[u,i]).sort((a,b)=>a[0].localeCompare(b[0],"es")).map(([u,i])=>`<option value="${i}"${i===uSel?" selected":""}>${esc(u)}</option>`).join("");
  const lista=uSel>=0?CARR.c.filter(x=>x.u===uSel).sort((a,b)=>a.nombre.localeCompare(b.nombre,"es")||a.sede.localeCompare(b.sede,"es")):[];
  const opsC=lista.map(x=>`<option value="${x.cod}"${c&&x.cod===c.cod?" selected":""}>${esc(x.nombre)} — ${esc(x.sede)}</option>`).join("");
  let res="";
  if(c){
    const r=metaCalc(c,m), ct=corteDe(c,m), gap=r.pond&&ct?Math.round(r.pond-ct):null, minM=c.minm||458;
    const fila=(lbl,w,v,extra)=>`<tr><td>${lbl}</td><td>${w}%</td><td>${v}</td><td>${extra||""}</td></tr>`;
    const tabla=`<div class="meta-tw"><table class="meta-t"><thead><tr><th>Factor</th><th>Pesa</th><th>Tu puntaje</th><th></th></tr></thead><tbody>
      ${fila("NEM (notas)",c.nem,m.nem||"—",m.nem?"":"<small>escríbelo arriba</small>")}
      ${fila("Ranking",c.rk,m.rk||"—",m.rk?"":"<small>escríbelo arriba</small>")}
      ${r.ps.map(x=>fila(x.lbl,x.w,x.est?`~${x.est.pts}`:"—",x.est?`<small>${x.est.src==="ensayo"?`${x.est.n} ensayo${x.est.n>1?"s":""}`:x.est.src==="escrito"?"según lo que escribiste":"según tu práctica"}</small>`:(x.p?`<a href="${ensOf(x.p)?ensHomeHref(x.p):homeHref(x.p)}">medir</a>`:""))).join("")}
      ${c.esp?fila("Prueba especial",c.esp,"—","<small>la toma la universidad</small>"):""}
    </tbody></table></div>`;
    const plan=metaPlan(c,m), dl=daysLeft();
    res=`<div class="meta-res">
      <div class="meta-big"><small>Tu puntaje ponderado estimado</small><b>${r.pond?Math.round(r.pond):"—"}</b>
        <span>${r.pond?(gap!==null?(gap>=0?`${gap} pts sobre el corte (${fmtCorte(ct)})`:`Te faltan <b>${-gap} pts</b> para el corte (${fmtCorte(ct)})`):"Escribe el corte del año pasado para comparar"):faltaTxt(r)}</span>
        ${r.prom!==null&&r.prom<minM?`<p class="meta-warn">Ojo: el promedio entre Lectora y M1 (~${r.prom}) está bajo el mínimo para postular (${minM}).</p>`:""}
        ${c.minp&&r.pond&&r.pond<c.minp?`<p class="meta-warn">Esta carrera pide un ponderado mínimo de ${c.minp} para postular.</p>`:""}
      </div>
      ${tabla}
      <h2 class="meta-h">Tu plan de hoy ${dl>0?`<small>quedan ${dl} días</small>`:""}</h2>
      ${plan.length?`<div class="meta-plan">${plan.map(t=>`<a href="${t.href}"><span class="mp-ic">${t.ic}</span><span><b>${t.t}</b><small>${t.s}</small></span>${ICON.play}</a>`).join("")}</div>`:`<p class="sub">¡Terminaste todo lo de tus pruebas! Repite ensayos para afirmar el puntaje.</p>`}
      <details class="pf-como"><summary>Cómo se calcula</summary><p class="sub meta-how">El plan cambia solo: se enfoca en las pruebas que más pesan en tu carrera y donde más puntos puedes ganar. Tu puntaje en cada prueba sale de tus últimos 3 ensayos (si aún no tienes, de tu práctica o de lo que anotaste en ¿Me alcanza?) y es <b>aproximado</b>: el real depende de la tabla de ese año.</p></details>
    </div>`;
  }
  V.innerHTML=`<section class="meta-wrap">
    <p class="hero-kicker"><span class="meta-beta">En prueba</span> Pase Pro gratis si te registras antes del 31 de enero</p>
    <h1>¿A qué carrera <em>quieres entrar?</em></h1>
    <p class="sub">Elige tu universidad y carrera. Con las ponderaciones oficiales calculo tu puntaje estimado y te armo un plan para cada día.</p>
    <p class="meta-note">¿Aún no sabes qué carrera? <a href="${L("me-alcanza")}">Mira a cuáles te alcanza con tus puntajes →</a></p>
    <div class="meta-form">
      <label>Universidad<select id="mU"><option value="-1">Elige la universidad</option>${opsU}</select></label>
      <label>Carrera<select id="mC"${uSel<0?" disabled":""}><option value="">${uSel<0?"Primero elige la universidad":"Elige la carrera"}</option>${opsC}</select></label>
      <div class="meta-row">
        <label>Puntaje NEM<input id="mNem" type="number" inputmode="numeric" min="100" max="1000" placeholder="ej. 750" value="${m.nem||""}"></label>
        <label>Puntaje Ranking<input id="mRk" type="number" inputmode="numeric" min="100" max="1000" placeholder="ej. 800" value="${m.rk||""}"></label>
        <label>Corte año pasado <small>${ci?"(ya cargado)":"(opcional)"}</small><input id="mCorte" type="number" inputmode="numeric" min="100" max="1000" placeholder="${ci?fmtCorte(ci.v):"ej. 820"}" value="${m.corte||""}"></label>
      </div>
      <label>Si la carrera pide Ciencias, ¿cuál rindes?<select id="mCien">${["bio","fis","qui"].filter(id=>PBY[id]).map(id=>`<option value="${id}"${m.cien===id?" selected":""}>${esc(PBY[id].name)}</option>`).join("")}</select></label>
      <p class="meta-note">NEM y Ranking salen de tus notas de enseñanza media: los ves en tu certificado del DEMRE o te los da tu colegio. El corte del año pasado ya viene cargado en casi todas las carreras (datos oficiales del Mineduc y de las universidades); si tu carrera es nueva y no lo tiene, búscalo en la página de admisión de la universidad. Tu meta se guarda <b>solo en este dispositivo</b>.</p>
    </div>
    ${c?`<p class="meta-sel"><b>${esc(c.nombre)}</b> · ${esc(CARR.u[c.u])} · ${esc(c.sede)} <small>(código ${esc(c.cod)})</small></p>`:""}
    ${c?(ci?`<p class="meta-corte">${ICON.check} Corte del año pasado: <b>${fmtCorte(ci.v)}</b> <small>${ci.txt}${ci.url?` · <a href="${esc(ci.url)}" target="_blank" rel="noopener">fuente oficial</a>`:""}${m.corte?` · estás usando el que escribiste (${m.corte})`:""}</small></p>`
      :`<p class="meta-corte no">Todavía no tengo el corte oficial de esta carrera: escríbelo arriba si lo sabes.</p>`):""}
    ${res}
    <p class="sources">Mi meta está <b>en prueba</b>: puede tener errores. Ponderaciones: ${esc(CARR.fuente)}. Las de tu año se publican a fines de ese año; mientras tanto, estas sirven de guía. Revisa siempre la información oficial antes de postular.</p>
  </section>`;
  const val=id=>document.getElementById(id).value;
  const save=()=>{const n=metaGet();
    n.nem=pInt(val("mNem"),100,1000); n.rk=pInt(val("mRk"),100,1000); n.corte=pInt(val("mCorte"),100,1000); n.cien=val("mCien");
    const cc=val("mC"); n.cod=/^\d{5}$/.test(cc)?cc:null; metaSet(n)};
  document.getElementById("mU").onchange=e=>{metaFiltro=Number(e.target.value);save();const n=metaGet();n.cod=null;metaSet(n);drawMeta()};
  document.getElementById("mC").onchange=()=>{save();metaFiltro=null;drawMeta()};
  ["mNem","mRk","mCorte","mCien"].forEach(id=>document.getElementById(id).onchange=()=>{save();drawMeta()});
}
/* ======================= Compartir (¿Me alcanza? y Desafío diario) =======================
   Usa el menú de compartir del celular si existe; si no, copia el texto. Solo se comparte el texto que se le pasa
   (nunca puntajes ni datos personales) y no se envía nada a ningún servidor. */
async function compartir(texto,btn){
  const aviso=m=>{if(!btn) return; if(!btn.dataset.t) btn.dataset.t=btn.textContent; btn.textContent=m; clearTimeout(btn._tm); btn._tm=setTimeout(()=>{btn.textContent=btn.dataset.t},2600)};
  try{if(navigator.share){await navigator.share({text:texto}); return}}catch(e){if(e&&e.name==="AbortError") return}
  try{await navigator.clipboard.writeText(texto); aviso("¡Copiado! Pégalo donde quieras"); return}catch(e){}
  try{const ta=document.createElement("textarea"); ta.value=texto; ta.setAttribute("readonly",""); ta.style.cssText="position:fixed;left:-9999px;top:0";
    document.body.appendChild(ta); ta.select(); const ok=document.execCommand("copy"); ta.remove(); if(ok){aviso("¡Copiado! Pégalo donde quieras"); return}}catch(e){}
  aviso("No pude copiar: "+texto);
}
/* ======================= ¿Me alcanza? (ruta /me-alcanza) =======================
   La persona escribe sus puntajes y ve las carreras donde su ponderado estimado supera, o queda cerca, del último corte.
   Usa el mismo cálculo de Mi meta (metaCalc). Los puntajes se guardan SOLO en este dispositivo ("paes:alcanza"). */
const ALC_K="paes:alcanza", ALC_CERCA=25, ALC_PASO=40;
const ALC_F=[["nem","NEM","ej. 750",0],["rk","Ranking","ej. 800",0],["cl","Lectora (CL)","ej. 700",0],["m1","Matemática 1 (M1)","ej. 650",0],
  ["m2","Matemática 2 (M2)","ej. 600","opcional"],["his","Historia","ej. 650","una de las dos"],["cien","Ciencias","ej. 600","una de las dos"]];
const ALC_PB={cl:"cl",m1:"m1",m2:"m2",his:"his",bio:"cien",fis:"cien",qui:"cien"};
const ALC_NOM={cl:"Lectora",m1:"M1",m2:"M2",his:"Historia",cien:"Ciencias"};
const ALC_FILTROS=[["cerca","Alcanzables"],["alcanza","Te alcanza"],["justo","Justo"],["falta","Te falta"],["todas","Todas"]];
const alcGet=()=>{const m=store.get(ALC_K,null),o={};ALC_F.forEach(f=>o[f[0]]=m&&typeof m==="object"?pInt(m[f[0]],100,1000):null);return o};
const alcSet=s=>store.set(ALC_K,s);
const alcListo=s=>!!(s.nem&&s.rk&&s.cl&&s.m1);
/* Los puntajes que escribió la persona hacen de "estimación" de cada prueba para metaCalc */
const alcEstOf=s=>p=>{const v=p&&s[ALC_PB[p.id]];return v?{pts:v}:null};
function alcCalc(c,s){
  const r=metaCalc(c,{nem:s.nem,rk:s.rk,cien:"bio"},alcEstOf(s)), o={c};
  if(r.falta.length){
    o.est="datos"; o.falta=[...new Set(r.falta.map(x=>{const k=ALC_PB[x.id]||x.id; return c.his&&c.cien&&(k==="his"||k==="cien")?"Historia o Ciencias":ALC_NOM[k]||k}))]; return o}
  if(!r.pond){o.est="nocalc"; return o}
  o.pond=r.pond;
  o.bloq=(r.prom!==null&&r.prom<(c.minm||458))||!!(c.minp&&r.pond<c.minp);
  if(!(c.corte>=100)){o.est="nocorte"; return o}
  o.margen=r.pond-c.corte; o.est=o.margen>=10?"alcanza":o.margen>=0?"justo":"falta";
  return o;
}
const alcPasa=(x,f)=>f==="todas"?true:f==="cerca"?x.margen!==undefined&&x.margen>=-ALC_CERCA:f==="falta"?x.est==="falta":x.est===f&&!x.bloq;
const normTxt=s=>String(s).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
let alcUi={u:-1,q:"",orden:"menor",f:"cerca",n:ALC_PASO}, alcRes=null, alcResK="";
function alcResultados(s){
  const k=JSON.stringify(s); if(alcRes&&alcResK===k) return alcRes;
  alcRes=CARR.c.map(c=>alcCalc(c,s)); alcRes.forEach(x=>{x.txt=normTxt(x.c.nombre+" "+x.c.sede+" "+CARR.u[x.c.u])}); alcResK=k; return alcRes;
}
function alcBadge(x){
  if(x.est==="alcanza") return `<span class="alc-badge ok">Te alcanza · +${Math.floor(x.margen)}</span>`;
  if(x.est==="justo") return `<span class="alc-badge justo">Justo · +${Math.floor(x.margen)}</span>`;
  if(x.est==="falta") return `<span class="alc-badge falta">Te falta ${Math.ceil(-x.margen)}</span>`;
  if(x.est==="nocorte") return `<span class="alc-badge nd">Sin corte publicado</span>`;
  if(x.est==="datos") return `<span class="alc-badge nd">Falta tu puntaje de ${esc(x.falta.join(" y "))}</span>`;
  return `<span class="alc-badge nd">Se decide con prueba especial</span>`;
}
function alcFila(x){
  const c=x.c, num=x.pond?`Tu ponderado <b>${Math.round(x.pond)}</b>${c.corte>=100?` · corte <b>${fmtCorte(c.corte)}</b>`:""}`:(c.corte>=100?`Corte <b>${fmtCorte(c.corte)}</b>`:"");
  return `<li class="alc-row ${x.est}"><div class="alc-main"><b>${esc(c.nombre)}</b><small>${esc(uniCorta(CARR.u[c.u]))} · ${esc(c.sede)}</small></div>
    <div class="alc-num">${alcBadge(x)}${x.bloq?`<span class="alc-badge bloq">Bajo el mínimo para postular</span>`:""}<small>${num}</small></div>
    <button class="btn alc-go" type="button" data-llevar="${esc(c.cod)}">${ICON.goal} Llevar a Mi meta</button></li>`;
}
function alcResumen(s){
  const n=ALC_F.filter(f=>s[f[0]]).map(f=>`${f[0]==="rk"?"Ranking":f[0]==="nem"?"NEM":f[0]==="cien"?"Ciencias":f[0]==="his"?"Historia":f[0].toUpperCase()} ${s[f[0]]}`);
  return alcListo(s)?n.join(" · "):"Tus puntajes";
}
function renderAlcanza(){
  document.body.classList.add("landing"); curTemaId=null;
  document.getElementById("crumb").textContent="¿Me alcanza?"; document.title=`${SITE.name} · ¿Me alcanza? Descubre a qué carreras quedas`;
  const s=alcGet(), V=document.getElementById("view");
  V.innerHTML=`<section class="meta-wrap alc-wrap${alcListo(s)?" listo":""}">
    <h1>¿A qué carreras <em>me alcanza?</em></h1>
    <p class="sub">Escribe tus puntajes y mira en qué carreras tu ponderado supera, o queda cerca, del último puntaje de corte. Sin cuenta y sin pagar.</p>
    <details class="alc-det" id="alcDet"${alcListo(s)?"":" open"}><summary><span id="alcRes">${alcResumen(s)}</span><em>Cambiar</em></summary>
    <form class="meta-form alc-form" id="alcForm" autocomplete="off" novalidate>
      <div class="alc-campos">${ALC_F.map(f=>`<label>${f[1]}${f[3]?` <small>(${f[3]})</small>`:""}<input id="a_${f[0]}" data-k="${f[0]}" type="number" inputmode="numeric" min="100" max="1000" placeholder="${f[2]}" value="${s[f[0]]||""}" aria-describedby="e_${f[0]}"><span class="alc-err" id="e_${f[0]}" role="alert"></span></label>`).join("")}</div>
      <p class="meta-note">Las carreras piden además Historia o Ciencias (si aceptan las dos, cuenta la mejor). Con M2 ves más.</p>
      <div class="alc-acts"><button class="btn" type="button" id="alcBorrar">Borrar mis puntajes</button></div>
    </form>
    </details>
    <div class="alc-avisos">
    <p class="alc-priv"><b>${ICON.lock} Tus puntajes se quedan en tu dispositivo.</b> Se guardan solo en este navegador y no se envían a ningún servidor.</p>
    <p class="alc-aviso" role="note"><b>Ojo:</b> es una estimación con las ponderaciones de la Admisión 2027 y los puntajes de corte del año anterior. No es oficial: el puntaje de corte cambia cada año. Revisa siempre la información de cada universidad antes de postular.</p>
    </div>
    <div id="alcOut"><p class="meta-load">Cargando carreras…</p></div>
  </section>`;
  appbar([{icon:"swap",label:"Pruebas",id:"abPrueba",onclick:()=>openSheet("pruebas")},{icon:"play",label:"Estudiar",href:homeHref(CUR),primary:true}]);
  const form=document.getElementById("alcForm"); let tm=0;
  const leer=()=>{const n={};ALC_F.forEach(f=>n[f[0]]=pInt(document.getElementById("a_"+f[0]).value,100,1000));return n};
  const resumir=()=>{document.getElementById("alcRes").textContent=alcResumen(alcGet())};
  const err=(i,msg)=>{i.setAttribute("aria-invalid",msg?"true":"false"); document.getElementById("e_"+i.dataset.k).textContent=msg};
  form.addEventListener("focusout",e=>{const i=e.target; if(!i.dataset||!i.dataset.k) return;
    err(i,i.value!==""&&pInt(i.value,100,1000)===null?"Escribe un número entre 100 y 1.000.":"")});
  form.addEventListener("input",e=>{if(e.target.dataset&&e.target.dataset.k) err(e.target,""); clearTimeout(tm); tm=setTimeout(()=>{alcSet(leer()); resumir(); alcUi.n=ALC_PASO; if(CARR) drawAlcLista()},250)});
  form.addEventListener("change",()=>{clearTimeout(tm); alcSet(leer()); resumir(); alcUi.n=ALC_PASO; if(CARR) drawAlcLista()});
  form.addEventListener("submit",e=>e.preventDefault());
  document.getElementById("alcBorrar").onclick=()=>{try{localStorage.removeItem(ALC_K)}catch(e){} ALC_F.forEach(f=>{const i=document.getElementById("a_"+f[0]);i.value="";err(i,"")}); resumir(); alcUi.n=ALC_PASO; if(CARR) drawAlcLista()};
  loadCarreras().then(()=>{if(curH()==="me-alcanza") drawAlcLista()})
    .catch(()=>{const o=document.getElementById("alcOut"); if(o&&curH()==="me-alcanza") o.innerHTML=`<p>No pude cargar la lista de carreras. Revisa tu conexión y vuelve a intentarlo.</p>`});
}
/* Los controles (buscador, selectores, chips) se arman una sola vez. Al cambiar un puntaje solo se actualizan
   los números y la lista: así el primer toque después de escribir no se pierde. */
let alcPintado="";
function drawAlcLista(){
  const out=document.getElementById("alcOut"); if(!out) return;
  const s=alcGet();
  if(!alcListo(s)){
    if(out.querySelector("#alcIr")) return;
    out.innerHTML=`<div class="alc-vacio"><b>Escribe tus puntajes para ver tus carreras</b><p>Necesito tu NEM, Ranking, Lectora y M1. Después, Historia o Ciencias.</p><button class="btn primary" type="button" id="alcIr">Escribir mis puntajes</button></div>`;
    document.getElementById("alcIr").onclick=()=>{document.getElementById("alcDet").open=true; const i=ALC_F.map(f=>document.getElementById("a_"+f[0])).find(x=>x&&!x.value)||document.getElementById("a_nem"); i.focus()}; return}
  if(!out.querySelector("#alcLista")) alcArmar(out);
  alcPintar(out,s);
}
function alcArmar(out){
  alcPintado="";
  const opsU=CARR.u.map((u,i)=>[u,i]).sort((a,b)=>a[0].localeCompare(b[0],"es")).map(([u,i])=>`<option value="${i}"${i===alcUi.u?" selected":""}>${esc(u)}</option>`).join("");
  out.innerHTML=`<div class="alc-filtros">
      <label>Universidad<select id="alcU"><option value="-1">Todas las universidades</option>${opsU}</select></label>
      <label>Buscar carrera<input id="alcQ" type="search" placeholder="ej. Medicina, Ingeniería…" value="${esc(alcUi.q)}" autocomplete="off"></label>
      <label>Ordenar por<select id="alcO"><option value="margen"${alcUi.orden==="margen"?" selected":""}>Más margen primero</option><option value="menor"${alcUi.orden==="menor"?" selected":""}>Menos margen primero</option><option value="nombre"${alcUi.orden==="nombre"?" selected":""}>Nombre (A a Z)</option></select></label>
    </div>
    <div class="alc-chips" role="group" aria-label="Qué carreras mostrar">${ALC_FILTROS.map(f=>`<button type="button" class="alc-chip" data-f="${f[0]}" aria-pressed="false">${f[1]} <b>0</b></button>`).join("")}</div>
    <div id="alcLista"></div>
    <p class="alc-leyenda">El <b>margen</b> es tu ponderado menos el corte. <b>Te alcanza</b>: 10 puntos o más sobre el corte. <b>Justo</b>: entre 0 y 10 sobre el corte. <b>Te falta</b>: estás bajo el corte (en «Alcanzables» salen las que te faltan hasta ${ALC_CERCA}).</p>
    <div class="alc-share"><button class="btn primary" type="button" id="alcShare">Compartir ¿Me alcanza?</button><small>Se comparte solo un texto con el enlace, sin tus puntajes.</small></div>
    <p class="alc-nota">Mi meta guarda tu carrera y te arma un plan diario; pide una cuenta gratis.</p>`;
  const sel=id=>document.getElementById(id), desdeArriba=()=>{alcUi.n=ALC_PASO;drawAlcLista()};
  sel("alcU").onchange=e=>{alcUi.u=Number(e.target.value);desdeArriba()};
  sel("alcO").onchange=e=>{alcUi.orden=e.target.value;drawAlcLista()};
  let t2=0; sel("alcQ").oninput=e=>{alcUi.q=e.target.value;clearTimeout(t2);t2=setTimeout(desdeArriba,200)};
  out.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{alcUi.f=b.dataset.f;desdeArriba()});
  sel("alcLista").onclick=e=>{
    if(e.target.closest("#alcMas")){alcUi.n+=ALC_PASO;drawAlcLista();const m=sel("alcMas");if(m) m.focus();return}
    if(e.target.closest("#alcPuntaje")){sel("alcDet").open=true;sel("a_cien").focus();return}
    const b=e.target.closest("[data-llevar]"); if(!b) return;
    const s=alcGet(), m=metaGet(); m.cod=b.dataset.llevar; m.nem=s.nem; m.rk=s.rk; m.corte=null; metaSet(m); metaFiltro=null; nav("meta")};
  sel("alcShare").onclick=e=>compartir("🎓 Descubre a qué carreras te alcanza con ¿Me alcanza? de DalePAES (gratis y sin cuenta) · dalepaes.online/me-alcanza",e.currentTarget);
}
function alcPintar(out,s){
  const q=normTxt(alcUi.q).trim(), firma=JSON.stringify([s,alcUi.u,q,alcUi.orden,alcUi.f,alcUi.n]);
  if(firma===alcPintado) return; alcPintado=firma;
  const res=alcResultados(s), base=res.filter(x=>(alcUi.u<0||x.c.u===alcUi.u)&&(!q||x.txt.includes(q)));
  const cuenta={}; ALC_FILTROS.forEach(f=>cuenta[f[0]]=base.filter(x=>alcPasa(x,f[0])).length);
  out.querySelectorAll("[data-f]").forEach(b=>{const on=b.dataset.f===alcUi.f; b.classList.toggle("on",on); b.setAttribute("aria-pressed",on); b.querySelector("b").textContent=cuenta[b.dataset.f]});
  const lista=base.filter(x=>alcPasa(x,alcUi.f));
  const nom=(a,b)=>a.c.nombre.localeCompare(b.c.nombre,"es")||a.c.sede.localeCompare(b.c.sede,"es");
  lista.sort(alcUi.orden==="nombre"?nom:(a,b)=>{
    const x=a.margen,y=b.margen; if(x===undefined||y===undefined) return x===y?nom(a,b):x===undefined?1:-1;
    return (alcUi.orden==="menor"?x-y:y-x)||nom(a,b)});
  const prom=Math.round((s.cl+s.m1)/2), sinElec=!s.his&&!s.cien&&!cuenta.cerca;
  document.getElementById("alcLista").innerHTML=`${prom<458?`<p class="meta-warn">Ojo: el promedio entre Lectora y M1 (${prom}) está bajo 458, el mínimo que piden casi todas las carreras para postular.</p>`:""}
    ${sinElec?`<div class="alc-vacio mn-falta" role="status"><p>Las carreras piden además Historia o Ciencias. Agrega al menos una para ver tus resultados.</p><button class="btn primary" type="button" id="alcPuntaje">Agregar puntaje</button></div>`:""}
    ${lista.length?`<ul class="alc-lista">${lista.slice(0,alcUi.n).map(alcFila).join("")}</ul>
      <p class="alc-pie" role="status">Mostrando ${Math.min(alcUi.n,lista.length)} de ${lista.length}${lista.length>alcUi.n?` <button class="btn" type="button" id="alcMas">Mostrar más</button>`:""}</p>`
      :sinElec?"":`<div class="alc-vacio"><b>No hay carreras con estos filtros</b><p>Prueba con «Todas» o cambia la universidad o la búsqueda.</p></div>`}`;
}
/* ======================= Desafío diario (ruta /desafio) =======================
   1 pregunta al día, la misma para todos: se elige con la fecha de Chile desde el banco de preguntas (sin servidor).
   La racha y el récord se guardan SOLO en este dispositivo ("paes:desafio"). Sin ranking. */
const DES_K="paes:desafio";
function hoyCL(){try{return new Intl.DateTimeFormat("en-CA",{timeZone:"America/Santiago",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date())}catch(e){return dayKey(Date.now())}}
const diaNum=f=>{const [y,m,d]=String(f).split("-").map(Number);return Math.floor(Date.UTC(y,m-1,d)/864e5)};
const fechaLarga=f=>{try{return new Intl.DateTimeFormat("es-CL",{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"}).format(new Date(diaNum(f)*864e5+432e5))}catch(e){return f}};
const _desPool={};
/* Preguntas que sirven para el desafío: de largo razonable y, si llevan texto de lectura, que no sea muy largo */
function desPool(p){
  if(_desPool[p.id]) return _desPool[p.id];
  return _desPool[p.id]=Object.keys(QS).filter(id=>{const x=QS[id];return x.p===p&&(!x.q.tx||(x.t.textos&&x.t.textos[x.q.tx]&&String(x.t.textos[x.q.tx]).length<1800))&&x.q.ex&&x.q.p.length<500&&x.q.o.every(o=>String(o).length<110)}).sort();
}
/* La pregunta de una fecha ("2026-12-11"): la prueba rota día a día y la pregunta sale de un número que depende de la fecha */
function desafioDe(fecha){
  const ps=PRUEBAS.filter(p=>desPool(p).length), p=ps[((diaNum(fecha)%ps.length)+ps.length)%ps.length], pool=desPool(p);
  const id=pool[hash(fecha+"|"+p.id)%pool.length], x=QS[id];
  return {fecha,id,p,t:x.t,q:x.q,correct:x.correct,order:x.order};
}
function desGet(){
  const d=store.get(DES_K,null), o={ult:"",racha:0,rec:0,hoy:null};
  if(!d||typeof d!=="object") return o;
  if(/^\d{4}-\d{2}-\d{2}$/.test(d.ult)) o.ult=d.ult;
  o.racha=pInt(d.racha,0,36500)||0; o.rec=Math.max(o.racha,pInt(d.rec,0,36500)||0);
  if(d.hoy&&typeof d.hoy==="object"&&/^\d{4}-\d{2}-\d{2}$/.test(d.hoy.f)&&Number.isInteger(d.hoy.a)&&d.hoy.a>=0&&d.hoy.a<6) o.hoy={f:d.hoy.f,a:d.hoy.a};
  return o;
}
/* Estado de hoy: la racha sigue "viva" si respondiste ayer; si pasó más de un día, vuelve a 0 */
function desEstado(){
  const f=hoyCL(), d=desGet(), hecho=!!(d.hoy&&d.hoy.f===f&&d.ult===f), ayer=d.ult&&diaNum(f)-diaNum(d.ult)===1;
  return {f,hecho,racha:hecho||ayer?d.racha:0,viva:!hecho&&ayer&&d.racha>0,rec:d.rec,resp:hecho?d.hoy.a:null};
}
function desResponder(oi){
  const f=hoyCL(), d=desGet(); if(d.ult===f&&d.hoy&&d.hoy.f===f) return;
  const prev=d.ult&&diaNum(f)-diaNum(d.ult)===1?d.racha:0;
  d.racha=prev+1; d.rec=Math.max(d.rec,d.racha); d.ult=f; d.hoy={f,a:oi}; store.set(DES_K,d);
}
const desTexto=n=>`🔥 Racha de ${n} día${n===1?"":"s"} en el Desafío diario de DalePAES · dalepaes.online/desafio`;
const desDias=n=>`${n} día${n===1?"":"s"}`;
function renderDesafio(){
  document.body.classList.add("landing"); curTemaId=null;
  document.getElementById("crumb").textContent="Desafío diario"; document.title=`${SITE.name} · Desafío diario: 1 pregunta al día`;
  const D=desafioDe(hoyCL());
  document.getElementById("view").innerHTML=`<section class="meta-wrap des-wrap">
    <h1>Desafío <em>de hoy</em></h1>
    <p class="sub"><b>${esc(fechaLarga(D.fecha))}</b> · Hoy toca <b>${esc(D.p.name)}</b>. Una pregunta al día, la misma para todos: responde, mira la explicación y mantén tu racha.</p>
    <div id="desRacha" class="des-racha"></div>
    <article class="des-card" id="desCard"></article>
    <div id="desDespues"></div>
    <p class="alc-priv"><b>${ICON.lock} Tu racha se queda en tu dispositivo.</b> No hay ranking ni cuentas: se guarda solo en este navegador y no se envía a ningún servidor.</p>
  </section>`;
  appbar([{icon:"swap",label:"Pruebas",id:"abPrueba",onclick:()=>openSheet("pruebas")},{icon:"play",label:"Estudiar",href:homeHref(CUR),primary:true}]);
  desDraw(D);
}
function desDraw(D,recienRespondida){
  const E=desEstado(), {p,t,q,correct,order}=D, a=E.resp, hecho=E.hecho;
  const racha=document.getElementById("desRacha"), card=document.getElementById("desCard"), des=document.getElementById("desDespues");
  if(!card) return;
  racha.innerHTML=`<span class="des-fuego${E.racha?"":" off"}" aria-hidden="true">${ICON.flame}</span><span><b>${E.racha?`${desDias(E.racha)} de racha`:"Empieza tu racha hoy"}</b><small>${hecho?`¡Listo por hoy! Mañana hay otra pregunta.`:E.viva?"Responde hoy para no perderla.":"Responde el desafío de hoy."}${E.rec>1?` · Récord: ${desDias(E.rec)}`:""}</small></span>`;
  card.innerHTML=`<div class="dq">
    <div class="dq-top"><span class="dq-badge">${P_IC[p.id]||""} ${esc(p.short)} · ${esc(t.name)}</span></div>
    ${textoBlock(t,q,true)}<div class="dq-p">${wrapTables(q.p)}</div>
    <div class="dq-opts">${order.map((oi,pos)=>{let c="";if(hecho){c=oi===correct?" right":(oi===a?" wrong":" dim")}
      return `<button class="opt${c}" type="button" data-oi="${oi}"${hecho?" disabled":""}><span class="L">${LETTERS[pos]}</span><span>${q.o[oi]}</span></button>`}).join("")}</div>
    ${hecho?`<div class="feedback ${a===correct?"ok":"no"}" role="status" tabindex="-1"><span class="verdict">${a===correct?"¡Correcta!":`Casi. La respuesta es la ${LETTERS[order.indexOf(correct)]}.`}</span><span>${q.ex}</span></div>`
      :`<p class="dq-hint">Toca una alternativa: te corregimos al tiro y te explicamos por qué.</p>`}
  </div>`;
  card.querySelectorAll("[data-oi]").forEach(b=>b.onclick=()=>{desResponder(+b.dataset.oi);repResQ(D.id,+b.dataset.oi===correct);desDraw(D,true)});
  des.innerHTML=hecho?`<div class="des-fin"><div class="doc-actions"><button class="btn primary" type="button" id="desShare">Compartir mi racha</button><a class="btn" href="${homeHref(p)}">Seguir practicando ${esc(p.short)}</a></div>
    <small>Se arma una imagen en tu dispositivo, sin nombre ni datos personales.</small></div>`:"";
  if(recienRespondida){ if(a===correct) celebra(`¡Correcta! Llevas ${desDias(E.racha)} de racha.`,true); else celebra(`Racha de ${desDias(E.racha)}. Mañana hay otra pregunta.`,false);
    racha.classList.remove("sube"); void racha.offsetWidth; racha.classList.add("sube"); const fb=card.querySelector(".feedback"); if(fb) fb.focus()}
  const sh=document.getElementById("desShare"); if(sh) sh.onclick=()=>openTarjeta(tjDatos("desafio"));
}
/* Invitación corta al Desafío al terminar un ensayo o un tema (sin ventanas que tapen nada) */
function desInvita(){
  const E=desEstado();
  return E.hecho?`<p class="des-invita">${ICON.flame} Ya hiciste el <a href="${L("desafio")}">Desafío de hoy</a>. Racha: ${desDias(E.racha)}.</p>`
    :`<p class="des-invita">${ICON.flame} ¿Ya hiciste el <a href="${L("desafio")}">Desafío de hoy</a>? Una pregunta, un minuto${E.viva?` y no pierdes tu racha de ${desDias(E.racha)}`:""}.</p>`;
}
/* Bloque destacado de la portada (debajo del hero): las dos funciones nuevas */
function promoHTML(){
  const E=desEstado(), D=desafioDe(E.f);
  const dtxt=E.hecho?`Hecho hoy · racha de ${desDias(E.racha)}`:E.viva?`Racha de ${desDias(E.racha)}: no la pierdas`:"Empieza tu racha";
  const SE=semEstado(), stxt=SE.res?`Hecho: ${SE.res.ok}/${SE.res.n} esta semana`:SE.cur?"Sigue donde quedaste":`Semana ${SE.W.n}: pruébalo`;
  const arrow='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  return `<section class="lp-promo" aria-label="Herramientas gratis">
    <a class="lp-pr lp-pr-alc" href="${L("me-alcanza")}"><span class="lp-pr-ic" aria-hidden="true">${ICON.peak}</span><span class="lp-pr-b"><b>¿Me alcanza?</b><span class="lp-pr-t">Mira a qué carreras quedas.</span><em>Probar ${arrow}</em></span></a>
    <a class="lp-pr lp-pr-des" href="${L("desafio")}"><span class="lp-pr-ic" aria-hidden="true">${ICON.flame}</span><span class="lp-pr-b"><b>Desafío de hoy</b><span class="lp-pr-t">${esc(D.p.short)} · una pregunta.</span><em>${dtxt} ${arrow}</em></span></a>
    <a class="lp-pr lp-pr-sem" href="${L("semanal")}"><span class="lp-pr-ic" aria-hidden="true">${ICON.week}</span><span class="lp-pr-b"><b>Mini-ensayo</b><span class="lp-pr-t">Semanal: 10 preguntas iguales para todos.</span><em>${stxt} ${arrow}</em></span></a>
  </section>`;
}
/* ======================= Repaso inteligente (ruta /repaso) =======================
   Cada pregunta que fallas (práctica, ensayos, Crea tu ensayo, Desafío y Mini-ensayo semanal) entra a una cola de repaso con
   intervalos de 1, 3, 7 y 14 días: si la aciertas en el repaso sube de nivel, si fallas vuelve a 1 día y, tras acertar la de 14 días,
   queda "dominada". La cola se guarda SOLO en este dispositivo ("paes:repaso") y no cambia el esquema de la cuenta:
   lo que sí viaja con la cuenta son tus respuestas, y con ellas se vuelven a detectar los errores en otro dispositivo (repSembrar).
   Cada pregunta se identifica con una clave estable: la de práctica ("m2.reales-3"), "<ensayo>#<n>" (ensayos fijos),
   la de preguntas extra ("bio.x4") o "g:<prueba>:<n>" (banco de Crea tu ensayo). Junto a la clave se guarda una huella del
   enunciado: si el banco cambia, la entrada se descarta sola. */
const P_NOM={cl:"Lectora",m1:"Matemática 1",m2:"Matemática 2",bio:"Biología",fis:"Física",qui:"Química",his:"Historia"};
const pl=(n,a,b)=>n===1?a:b;
const isoDia=n=>new Date(n*864e5).toISOString().slice(0,10);
ICON.rep='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 12a8 8 0 0 1-14 5.3L4 15M20 4v5h-5M4 20v-5h5"/></svg>';
const REP_K="paes:repaso", REP_INT=[1,3,7,14], REP_MAX=10, REP_TOPE=4000, REP_KEY=/^[a-z0-9.:#\-_]{1,64}$/;
const repHoy=()=>diaNum(hoyCL());
const repHash=q=>hash(textoViejo(q).replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim()).toString(36).slice(0,8);
let _rep=null;
/* Cola: q[clave]=[nivel 0..3 (4 = dominada), día en que toca (número de día), huella, día del último repaso]; a[día]=respuestas de repaso de ese día */
function repGet(){
  if(_rep) return _rep;
  const r=store.get(REP_K,null), o={q:{},a:{}};
  if(r&&typeof r==="object"&&!Array.isArray(r)){
    if(r.q&&typeof r.q==="object"&&!Array.isArray(r.q)) Object.keys(r.q).slice(0,REP_TOPE).forEach(k=>{const v=r.q[k];
      if(REP_KEY.test(k)&&Array.isArray(v)&&Number.isInteger(v[0])&&v[0]>=0&&v[0]<=4&&Number.isInteger(v[1])&&v[1]>=0&&v[1]<1e6
        &&typeof v[2]==="string"&&/^[a-z0-9]{1,8}$/.test(v[2])&&Number.isInteger(v[3])&&v[3]>=0&&v[3]<1e6) o.q[k]=[v[0],v[1],v[2],v[3]]});
    if(r.a&&typeof r.a==="object"&&!Array.isArray(r.a)) Object.keys(r.a).slice(0,90).forEach(k=>{const v=r.a[k];if(/^\d{4,6}$/.test(k)&&Number.isInteger(v)&&v>0&&v<5000) o.a[k]=v});
  }
  return _rep=o;
}
function repSet(R){const lim=repHoy()-60; Object.keys(R.a).forEach(k=>{if(+k<lim) delete R.a[k]}); _rep=R; store.set(REP_K,{v:1,q:R.q,a:R.a})}
window.addEventListener("storage",e=>{if(e.key===REP_K) _rep=null});
const repFalla=(R,k,h)=>{const hoy=repHoy(); R.q[k]=[0,hoy+REP_INT[0],h,hoy]};
function repAcierta(R,k,h){
  const v=R.q[k]; if(!v||v[0]>=4) return v||null; const hoy=repHoy(), n=v[0];
  R.q[k]=n>=REP_INT.length-1?[4,0,h,hoy]:[n+1,hoy+REP_INT[n+1],h,hoy]; return R.q[k];
}
/* Resultado de una pregunta respondida fuera del repaso: [clave, huella, acertó]. Una falla entra (o vuelve a 1 día);
   un acierto solo cuenta como repaso si esa pregunta ya tocaba. */
function repResultados(lista){
  const R=repGet(), hoy=repHoy(); let ch=false;
  lista.forEach(([k,h,ok])=>{
    if(!REP_KEY.test(k)) return; const v=R.q[k];
    if(!ok){ if(!v&&Object.keys(R.q).length>=REP_TOPE) return; repFalla(R,k,h); ch=true }
    else if(v&&v[0]<4&&v[1]<=hoy){ repAcierta(R,k,h); ch=true }
  });
  if(ch){repSet(R); repBadge()}
}
const repResQ=(id,ok)=>{const x=QS[id]; if(x) repResultados([[id,repHash(x.q),ok]])};
/* Clave estable de una pregunta de ensayo. Las del banco de práctica usan la clave de práctica (así la misma pregunta es una sola). */
function repKeyEns(e,i,q){
  let m=q.key&&String(q.key).match(/^([a-z0-9]+)\.([a-z0-9]+)-(\d+)$/);
  if(m){const P=PBY[m[1]], T=P&&P.temas.find(x=>x.id===m[2]), b=T&&T.qs[+m[3]]; if(b) return {key:qidOf(P,T,+m[3]),h:repHash(b)}}
  if(q.key&&(/^g:[a-z0-9]+:\d+$/.test(q.key)||/^[a-z0-9]+\.x\d+(-\d+)?$/.test(q.key))) return {key:q.key,h:repHash(q)};
  if(!q.key&&!e.custom&&/^[a-z0-9]+-\d{1,2}$/.test(e.id)) return {key:e.id+"#"+i,h:repHash(q)};
  return null;
}
let _repEx=null; const _repGen={};
function repExtras(){
  if(_repEx) return _repEx; _repEx=new Map();
  Object.keys(ENS).forEach(pid=>(ENS[pid].ensayos||[]).forEach(e=>e.qs.forEach(q=>{
    if(q&&q.key&&/^[a-z0-9]+\.x\d+(-\d+)?$/.test(q.key)&&!_repEx.has(q.key)) _repEx.set(q.key,{q,pid:q.tp||pid})})));
  return _repEx;
}
function repDeEns(key,P,q){
  const P2=PBY[q.tp]||P, T=P2.temas.find(x=>x.id===q.t)||P2.temas[0];
  return {key,P:P2,T,q,h:repHash(q),prac:false,html:wrapTables(q.p),o:q.o,c:q.c||0,ex:q.ex||"",fixed:!!q.fixed};
}
/* Busca la pregunta de una clave. Devuelve null si ya no existe, "pend" si falta cargar el banco grande (g:…) */
function repResolve(key){
  let m;
  if(QS[key]){const x=QS[key];
    return {key,P:x.p,T:x.t,q:x.q,h:repHash(x.q),prac:true,html:textoBlock(x.t,x.q,true)+wrapTables(x.q.p),o:x.q.o,c:x.correct,ex:x.q.ex||"",fixed:!!x.q.keep}}
  if((m=key.match(/^([a-z0-9-]+)#(\d+)$/))){const f=ensFind(m[1]), q=f&&f.e&&f.e.qs[+m[2]]; return q?repDeEns(key,f.p,q):null}
  if((m=key.match(/^g:([a-z0-9]+):(\d+)$/))){
    if(!PBY[m[1]]) return null; if(!window.GEN_POOL) return "pend";
    if(!_repGen[m[1]]){_repGen[m[1]]={}; crearPool(m[1]).forEach(q=>{if(q.key) _repGen[m[1]][q.key]=q})}
    const q=_repGen[m[1]][key]; return q?repDeEns(key,PBY[m[1]],q):null;
  }
  const ex=repExtras().get(key); return ex&&PBY[ex.pid]?repDeEns(key,PBY[ex.pid],ex.q):null;
}
/* Preguntas fallas que ya tienes guardadas (práctica y ensayos terminados) y todavía no están en la cola: entran repartidas
   (8 por día, lo más reciente primero) para no juntar de golpe todo el historial. Se corre al abrir el sitio y tras sincronizar. */
function repSembrar(){
  const R=repGet(), hoy=repHoy(), RT=getRT(), nuevos=[], vistos=new Set();
  Object.keys(answers).forEach(id=>{const x=QS[id]; if(x&&answers[id]!==x.correct&&!R.q[id]&&!vistos.has(id)){vistos.add(id); nuevos.push([id,repHash(x.q),RT[id]||0])}});
  allEnsayos().forEach(e=>{const st=ensState(e); if(!st.done) return;
    e.qs.forEach((q,i)=>{if(st.a[i]===undefined||st.a[i]===corIdx(q)) return; const k=repKeyEns(e,i,q);
      if(k&&!R.q[k.key]&&!vistos.has(k.key)){vistos.add(k.key); nuevos.push([k.key,k.h,st.u||0])}})});
  if(!nuevos.length) return false;
  nuevos.sort((a,b)=>b[2]-a[2]);
  nuevos.slice(0,Math.max(0,REP_TOPE-Object.keys(R.q).length)).forEach(([k,h],i)=>{R.q[k]=[0,hoy+Math.floor(i/8),h,hoy]});
  repSet(R); return true;
}
/* Saca de la cola lo que ya no existe o cambió de enunciado */
function repLimpiar(){
  const R=repGet(); let ch=false;
  Object.keys(R.q).forEach(k=>{const it=repResolve(k); if(it==="pend") return; if(!it||it.h!==R.q[k][2]){delete R.q[k]; ch=true}});
  if(ch) repSet(R);
}
const repDue=()=>{const R=repGet(),hoy=repHoy();return Object.keys(R.q).filter(k=>R.q[k][0]<4&&R.q[k][1]<=hoy).sort((a,b)=>R.q[a][1]-R.q[b][1]||R.q[a][0]-R.q[b][0]||(a<b?-1:1))};
const repCuenta=()=>repDue().length;
function repResumen(){
  const R=repGet(), hoy=repHoy(), s={hoy:0,man:0,mas:0,dom:0,total:0};
  Object.values(R.q).forEach(v=>{s.total++; if(v[0]>=4) s.dom++; else if(v[1]<=hoy) s.hoy++; else if(v[1]===hoy+1) s.man++; else s.mas++});
  return s;
}
/* Cuántas hay pendientes: se muestra en la barra de arriba y en el menú */
function repBadge(){
  const n=repCuenta(), b=document.getElementById("tbRep");
  if(b){b.hidden=!n; b.innerHTML=n?`${ICON.rep}<b>${n}</b>`:""; b.setAttribute("aria-label",n?`Repasar: ${n} ${pl(n,"pregunta pendiente","preguntas pendientes")}`:"Repaso inteligente")}
  document.querySelectorAll(".tbn-repaso .tbn-n").forEach(s=>{s.hidden=!n; s.textContent=n?String(n):""});
}
/* Para la pantalla: ¿por qué hoy? */
const repOrden=it=>{const n=it.o.length, ord=[...Array(n).keys()]; if(it.fixed) return ord;
  const r=rng(hash("rep|"+it.key+"|"+repHoy())); for(let j=n-1;j>0;j--){const k=Math.floor(r()*(j+1));[ord[j],ord[k]]=[ord[k],ord[j]]} return ord};
let repSes=null, repExtra=null;   // repExtra: preguntas para repasar ahora, sin tocar la cola (desde el mini-ensayo)
function renderRepaso(){
  const extra=repExtra; repExtra=null;
  document.body.classList.add("landing"); curTemaId=null; repSes=null;
  document.getElementById("crumb").textContent="Repaso inteligente"; document.title=`${SITE.name} · Repaso inteligente`;
  if(!extra) repSembrar();
  document.getElementById("view").innerHTML=`<section class="meta-wrap rp-wrap">
    <h1>Repaso <em>inteligente</em></h1>
    <div id="repBody"></div>
    <p class="alc-priv"><b>${ICON.lock} Tu repaso se queda en tu dispositivo.</b> Se guarda solo en este navegador y no se envía a ningún servidor.</p>
  </section>`;
  appbar([{icon:"swap",label:"Pruebas",id:"abPrueba",onclick:()=>openSheet("pruebas")},{icon:"play",label:"Estudiar",href:homeHref(CUR),primary:true}]);
  if(Object.keys(repGet().q).some(k=>/^g:/.test(k))&&!window.GEN_POOL) loadGen();
  const items=(extra||[]).map(repResolve).filter(x=>x&&x!=="pend");
  if(items.length){repSes={extra:true,items,i:0,res:[],resp:null,ord:items.map(repOrden),nivel:[]}; repSesDraw(true)} else repHome();
  updateScore();
}
function repHome(){
  const el=document.getElementById("repBody"); if(!el) return;
  const S=repResumen(), due=repDue(), n=due.length, lote=Math.min(n,REP_MAX), hoy=repHoy();
  const cargando=due.some(k=>/^g:/.test(k))&&!window.GEN_POOL;
  const stats=`<div class="rp-stats"><div class="rp-stat hoy"><b>${S.hoy}</b><span>Para hoy</span></div><div class="rp-stat"><b>${S.man+S.mas}</b><span>Más adelante</span></div><div class="rp-stat dom"><b>${S.dom}</b><span>Dominadas</span></div></div>`;
  const como=`<details class="rp-como"><summary>¿Cómo funciona?</summary><p>Cuando fallas una pregunta, vuelve a ti mañana. Si la aciertas, vuelve en 3 días, luego en 7 y en 14; después de acertar la de 14 días queda <b>dominada</b>. Si fallas en cualquier repaso, vuelve a empezar desde mañana. Así repasas justo antes de olvidar.</p></details>`;
  if(!S.total){
    el.innerHTML=`<div class="rp-hero"><p class="sub"><b>Todavía no tienes nada para repasar.</b> Cuando falles una pregunta en la práctica, en un ensayo, en el Desafío o en el Mini-ensayo semanal, aparece aquí y vuelve justo cuando se te empieza a olvidar.</p>
      <div class="doc-actions"><a class="btn primary" href="${homeHref(CUR)}">Ir a practicar</a><a class="btn" href="${L("desafio")}">Hacer el Desafío de hoy</a></div></div>${como}`;
    return;
  }
  if(!n){
    const prox=Object.values(repGet().q).filter(v=>v[0]<4).map(v=>v[1]).sort((a,b)=>a-b)[0];
    const falta=prox?prox-hoy:null;
    el.innerHTML=`${stats}<div class="rp-hero ok"><p class="sub"><b>¡Estás al día!</b> ${falta!==null?(falta<=1?`Lo próximo vuelve mañana (${S.man} ${pl(S.man,"pregunta","preguntas")}).`:`Lo próximo vuelve en ${falta} días.`):"Dominaste todo lo que habías fallado. Sigue practicando: lo que falles vuelve aquí."}</p>
      <div class="doc-actions"><a class="btn primary" href="${homeHref(CUR)}">Seguir practicando</a><a class="btn" href="${L("semanal")}">Mini-ensayo semanal</a></div></div>${como}`;
    return;
  }
  el.innerHTML=`${stats}<div class="rp-hero"><p class="sub"><b>${n} ${pl(n,"pregunta toca","preguntas tocan")} hoy.</b> ${n>lote?`Vamos de a ${lote}: las más atrasadas primero. `:""}Responde, lee la explicación y listo.</p>
      <div class="doc-actions"><button class="btn primary rp-go" type="button" id="repGo"${cargando?" disabled":""}>${ICON.rep} ${cargando?"Preparando…":`Empezar repaso (${lote})`}</button></div></div>${como}`;
  const go=document.getElementById("repGo"); if(go) go.onclick=repEmpezar;
}
function repEmpezar(){
  const items=[]; repDue().slice(0,REP_MAX*2).forEach(k=>{if(items.length>=REP_MAX) return; const it=repResolve(k); if(it&&it!=="pend") items.push(it)});
  if(!items.length){repHome();return}
  repSes={items,i:0,res:[],resp:null,ord:items.map(repOrden),nivel:items.map(it=>repGet().q[it.key][0])};
  repSesDraw(true);
}
function repSesDraw(foco){
  const S=repSes, el=document.getElementById("repBody"); if(!S||!el) return;
  if(S.i>=S.items.length){repFin();return}
  const it=S.items[S.i], ord=S.ord[S.i], n=S.items.length, r=S.resp, P=it.P, last=S.i===n-1;
  const nivel=S.nivel[S.i], lvlTxt=S.extra?"Repaso extra":nivel===0?"Primer repaso":`Repaso ${nivel+1} de 4`;
  const msg=r?(S.extra?"Repaso extra: no cambia cuándo vuelve.":r.ok?(r.dom?"¡Dominada! No te la volvemos a mostrar.":`¡Bien! Vuelve en ${r.dias} ${pl(r.dias,"día","días")}.`):"Vuelve mañana para intentarlo de nuevo."):"";
  el.innerHTML=`<article class="rp-card" style="--pc:${P_COL[P.id]||"var(--accent)"}">
    <div class="rp-top"><span class="rp-pos">Pregunta <b>${S.i+1}</b> de ${n}</span><span class="rp-bar" role="progressbar" aria-label="Avance del repaso" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${S.i+(r?1:0)}"><i style="width:${((S.i+(r?1:0))/n*100).toFixed(0)}%"></i></span></div>
    <div class="dq-top"><span class="dq-badge">${P_IC[P.id]||""} ${esc(P.short)} · ${esc(it.T.name)}</span><span class="rp-lvl">${lvlTxt}</span></div>
    <div id="repQ" tabindex="-1"><div class="dq-p">${it.html}</div></div>
    <div class="dq-opts" role="group" aria-label="Alternativas">${ord.map((oi,pos)=>{let c=""; if(r) c=oi===it.c?" right":(oi===r.oi?" wrong":" dim");
      return `<button class="opt${c}" type="button" data-oi="${oi}"${r?" disabled":""}><span class="L">${LETTERS[pos]}</span><span>${it.o[oi]}</span></button>`}).join("")}</div>
    ${r?`<div class="feedback ${r.ok?"ok":"no"}" role="status" tabindex="-1" id="repFb"><span class="verdict">${r.ok?"¡Correcta!":`Casi. La respuesta es la ${LETTERS[ord.indexOf(it.c)]}.`}</span><span>${it.ex}</span><span class="rp-next-info">${msg}</span></div>
      <div class="doc-actions"><button class="btn primary" type="button" id="repNext">${last?"Ver resumen":"Siguiente →"}</button></div>`
      :`<p class="dq-hint">Toca una alternativa (o las teclas A, B, C, D): te corregimos al tiro.</p>`}
  </article>`;
  el.querySelectorAll("[data-oi]").forEach(b=>b.onclick=()=>repResponder(+b.dataset.oi));
  const nx=document.getElementById("repNext"); if(nx) nx.onclick=()=>{S.i++;S.resp=null;repSesDraw(true)};
  if(r){const fb=document.getElementById("repFb"); if(fb) fb.focus()} else if(foco){const q=document.getElementById("repQ"); if(q) q.focus({preventScroll:true})}
  if(foco) window.scrollTo(0,0);
}
function repResponder(oi){
  const S=repSes; if(!S||S.resp) return; const it=S.items[S.i], ok=oi===it.c;
  if(S.extra){S.resp={oi,ok}; S.res.push({ok}); try{navigator.vibrate&&navigator.vibrate(ok?15:[30,40,30])}catch(e){} repSesDraw(false); return}   // no toca la cola, tu práctica ni el día
  const antes=actividad().hoy, hoy=repHoy(), R=repGet();
  let v; if(ok) v=repAcierta(R,it.key,it.h); else {repFalla(R,it.key,it.h); v=R.q[it.key]}
  if(it.prac){answers[it.key]=oi; store.set("m1v2:answers",answers); stampAnswer(it.key); syncSoon()}   // la respuesta cuenta también en tu práctica
  else R.a[hoy]=(R.a[hoy]||0)+1;
  repSet(R);
  const dom=!!v&&v[0]>=4, dias=v&&v[0]<4?v[1]-hoy:0;
  S.resp={oi,ok,dom,dias}; S.res.push({key:it.key,ok,dom,dias,P:it.P});
  try{navigator.vibrate&&navigator.vibrate(ok?15:[30,40,30])}catch(e){}
  updateScore(); checkMetaHoy(antes); repSesDraw(false);
}
function repFin(){
  const S=repSes, el=document.getElementById("repBody"), res=S.res, dom=res.filter(r=>r.dom).length, ok=res.filter(r=>r.ok).length;
  if(S.extra){repSes=null;
    el.innerHTML=`<div class="rp-fin" role="status"><p class="eyebrow">Repaso extra</p><h2>Listo: ${ok} de ${res.length}</h2><div class="doc-actions"><a class="btn primary" href="${L("semanal")}">Volver al mini-ensayo</a></div></div>`;
    const f=el.querySelector(".rp-fin"); f.setAttribute("tabindex","-1"); f.focus({preventScroll:true}); window.scrollTo(0,0); return}
  const por={}; res.filter(r=>!r.dom).forEach(r=>por[r.dias]=(por[r.dias]||0)+1);
  const partes=[]; if(dom) partes.push(`${dom} ${pl(dom,"dominada","dominadas")}`);
  Object.keys(por).map(Number).sort((a,b)=>a-b).forEach(d=>{const c=por[d]; partes.push(`${c} ${pl(c,"vuelve","vuelven")} ${d===1?"mañana":`en ${d} días`}`)});
  const resto=repCuenta(), pc=Math.round(ok/res.length*100);
  el.innerHTML=`<div class="rp-fin" role="status"><p class="eyebrow">Repaso listo</p><h2>${ok} de ${res.length} ${pl(ok,"acertada","acertadas")}</h2>
    <p class="rp-resumen">${partes.length?partes.join(", ")+".":""}</p>
    <p class="sub">${pc>=70?"Muy bien: lo que sigues repasando se te queda.":"Fallar acá es parte del plan: mañana vuelven y las afirmas."}</p>
    <div class="doc-actions">${resto?`<button class="btn primary" type="button" id="repMas">Seguir con ${Math.min(resto,REP_MAX)} más</button>`:`<a class="btn primary" href="${homeHref(CUR)}">Seguir practicando</a>`}<button class="btn" type="button" id="repShare">Compartir mi racha</button></div>
    ${resto?`<small class="rp-note">Aún te quedan ${resto} para hoy.</small>`:`<small class="rp-note">¡Repaso de hoy completo!</small>`}</div>`;
  repSes=null; celebra(`Repaso terminado: ${partes[0]||`${ok} acertadas`}.`,dom>0);
  const mas=document.getElementById("repMas"); if(mas) mas.onclick=repEmpezar;
  document.getElementById("repShare").onclick=()=>openTarjeta(tjDatos("barra"));
  const f=document.querySelector(".rp-fin"); if(f){f.setAttribute("tabindex","-1");f.focus({preventScroll:true})}
  updateScore(); window.scrollTo(0,0);
}
document.addEventListener("keydown",e=>{
  if(curH()!=="repaso"||!repSes||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test((e.target||{}).tagName||"")) return;
  const k=e.key.toLowerCase(), S=repSes;
  if(!S.resp&&/^[a-d1-4]$/.test(k)){const pos="abcd1234".indexOf(k)%4, oi=S.ord[S.i][pos]; if(oi!==undefined){e.preventDefault();repResponder(oi)}}
  else if(S.resp&&e.key==="Enter"&&!(e.target.closest&&e.target.closest("button,a"))){e.preventDefault();const b=document.getElementById("repNext"); if(b) b.click()}
});

/* ======================= Tarjeta compartible (imagen) =======================
   Se dibuja en un <canvas> dentro del navegador (1080×1920 para historias y 1080×1080 cuadrada), con el logo y las tipografías del sitio.
   No lleva nombre ni datos personales y no se sube a ningún servidor: o se comparte con el menú del teléfono, o se descarga. */
function tjRect(x,X,Y,W,H,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+W,Y,X+W,Y+H,r);x.arcTo(X+W,Y+H,X,Y+H,r);x.arcTo(X,Y+H,X,Y,r);x.arcTo(X,Y,X+W,Y,r);x.closePath()}
function tjGlow(x,cx,cy,r,col,a){const g=x.createRadialGradient(cx,cy,0,cx,cy,r); g.addColorStop(0,`rgba(${col},${a})`); g.addColorStop(1,`rgba(${col},0)`); x.fillStyle=g; x.fillRect(cx-r,cy-r,r*2,r*2)}
function tjTxt(x,t,X,Y,font,fill,align,maxW){
  x.font=font; x.textAlign=align||"center"; x.textBaseline="middle"; x.fillStyle=fill;
  if(maxW){const m=/(\d+(?:\.\d+)?)px/.exec(font); let s=m?+m[1]:0; while(s>20&&x.measureText(t).width>maxW){s-=2; x.font=font.replace(/\d+(?:\.\d+)?px/,s+"px")}}
  x.fillText(t,X,Y);
}
/* El logo original de DalePAES (la caja PAES, "dale" manuscrito y el "!"), dibujado con las mismas fuentes; b = tamaño de letra de PAES (en la barra son 19,2 px) */
function tjLogo(x,cx,cy,b){
  const k=b/19.2, fD=`700 ${b*1.55}px Caveat`, fP=`800 ${b}px "Bricolage Grotesque"`, fX=`800 ${b*1.3}px "Bricolage Grotesque"`;
  x.save(); x.textBaseline="middle";
  x.font=fD; const wD=x.measureText("dale").width+3*k;
  x.font=fP; if("letterSpacing" in x) x.letterSpacing=(.02*b)+"px"; const wT=x.measureText("PAES").width; if("letterSpacing" in x) x.letterSpacing="0px";
  const wP=wT+14*k+4*k, hP=1.67*b, wX=(()=>{x.font=fX;return x.measureText("!").width+2*k})(), gap=1*k;
  let X=cx-(wD+wP+wX+gap*2+3*k)/2;
  /* dale */
  x.save(); x.translate(X+wD/2,cy-2*k); x.rotate(-8*Math.PI/180); x.font=fD; x.textAlign="center";
  const gd=x.createLinearGradient(-wD/2,0,wD/2,0); gd.addColorStop(0,"#ef4f6b"); gd.addColorStop(1,"#ff7a2f"); x.fillStyle=gd; x.fillText("dale",-1.5*k,2*k); x.restore();
  X+=wD+gap;
  /* PAES */
  x.save(); x.translate(X+wP/2,cy); x.rotate(3*Math.PI/180);
  x.fillStyle="#fbefe6"; tjRect(x,-wP/2+2*k,-hP/2+2*k,wP,hP,8*k); x.fill();
  const gp=x.createLinearGradient(-wP/2,-hP/2,wP/2,hP/2); gp.addColorStop(0,"#12b5a5"); gp.addColorStop(1,"#1f6fd1");
  x.fillStyle=gp; tjRect(x,-wP/2,-hP/2,wP,hP,8*k); x.fill(); x.lineWidth=2*k; x.strokeStyle="#fbefe6"; tjRect(x,-wP/2+k,-hP/2+k,wP-2*k,hP-2*k,7*k); x.stroke();
  x.font=fP; if("letterSpacing" in x) x.letterSpacing=(.02*b)+"px"; x.textAlign="center"; x.fillStyle="#fff"; x.fillText("PAES",.5*k,1*k); x.restore();
  X+=wP+gap+3*k;
  /* ! */
  x.save(); x.translate(X+wX/2,cy); x.rotate(8*Math.PI/180); x.font=fX; x.textAlign="center"; x.fillStyle="#ff7a2f"; x.fillText("!",0,0); x.restore();
  x.restore();
}
/* Llama dibujada con trazos (no depende de la fuente de emojis del teléfono) */
const TJ_LLAMA=typeof Path2D!=="undefined"?{
  fuera:new Path2D("M52 2C58 24 86 42 86 76C86 100 70 118 50 118C30 118 14 102 14 78C14 60 25 47 34 36C36 49 42 56 48 56C43 38 44 16 52 2Z"),
  dentro:new Path2D("M50 64C54 76 68 84 68 98C68 110 60 116 50 116C40 116 32 110 32 100C32 92 38 86 42 80C44 86 47 88 50 88C48 80 48 72 50 64Z")}:null;
function tjLlama(x,cx,cy,h){
  if(!TJ_LLAMA) return; const s=h/120; x.save(); x.translate(cx-50*s,cy-h/2); x.scale(s,s);
  const g=x.createLinearGradient(0,0,0,120); g.addColorStop(0,"#ffd98a"); g.addColorStop(.45,"#ffb48a"); g.addColorStop(1,"#ff7a8f");
  x.fillStyle=g; x.fill(TJ_LLAMA.fuera); x.fillStyle="#ffe9c4"; x.fill(TJ_LLAMA.dentro); x.restore();
}
function tjFondo(x,W,H){
  const g=x.createLinearGradient(0,0,W*.35,H); g.addColorStop(0,"#1a1626"); g.addColorStop(.55,"#211b31"); g.addColorStop(1,"#2b2340"); x.fillStyle=g; x.fillRect(0,0,W,H);
  tjGlow(x,W*.12,H*.1,W*.8,"255,180,138",.13); tjGlow(x,W*.92,H*.2,W*.75,"185,163,255",.14);
  tjGlow(x,W*.85,H*.86,W*.8,"242,139,155",.11); tjGlow(x,W*.1,H*.92,W*.7,"185,163,255",.1);
}
function tjPie(x,W,Y,sz){
  tjTxt(x,"dalepaes.online",W/2,Y,`800 ${sz}px "Bricolage Grotesque"`,"#fbefe6","center");
  tjTxt(x,"Preu online gratis para la PAES",W/2,Y+sz*.95,`400 ${sz*.5}px "Atkinson Hyperlegible"`,"#cbbfc9","center");
}
async function tjFuentes(){try{await Promise.all(['800 100px "Bricolage Grotesque"','700 100px Caveat','400 40px "Atkinson Hyperlegible"','700 40px "Atkinson Hyperlegible"'].map(f=>document.fonts.load(f,"dale PAES! 0123456789")))}catch(e){}}
/* Dibuja la tarjeta. d = datos (tjDatos / tjDatosSem). fmt = "historia" (1080×1920) o "cuadrada" (1080×1080). */
async function tjCanvas(fmt,d){
  await tjFuentes();
  const W=1080, H=fmt==="historia"?1920:1080, hi=fmt==="historia", c=document.createElement("canvas"); c.width=W; c.height=H;
  const x=c.getContext("2d"); tjFondo(x,W,H);
  tjLogo(x,W/2,hi?330:128,hi?66:50);
  if(d.tipo==="semanal") tjSemanal(x,W,H,hi,d); else tjRacha(x,W,H,hi,d);
  tjPie(x,W,hi?1700:956,hi?60:46);
  return c;
}
function tjRacha(x,W,H,hi,d){
  const n=d.racha, y=hi?{llama:640,fl:290,num:960,numS:370,lab:1160,sub:1235,pill:1330,stats:1500}:{llama:292,fl:150,num:506,numS:260,lab:672,sub:0,pill:752,stats:0};
  tjLlama(x,W/2,y.llama,y.fl);
  const gn=x.createLinearGradient(W/2-250,y.num-y.numS/2,W/2+250,y.num+y.numS/2); gn.addColorStop(0,"#ffd98a"); gn.addColorStop(.5,"#ffb48a"); gn.addColorStop(1,"#ff8f7a");
  tjTxt(x,String(n),W/2,y.num,`800 ${y.numS}px "Bricolage Grotesque"`,gn,"center",W-160);
  tjTxt(x,pl(n,"día de racha","días de racha"),W/2,y.lab,`800 ${hi?84:66}px "Bricolage Grotesque"`,"#fbefe6","center",W-140);
  if(hi&&d.sub) tjTxt(x,d.sub,W/2,y.sub,`400 44px "Atkinson Hyperlegible"`,"#cbbfc9","center",W-160);
  if(d.rec>=1){
    const t=`Récord: ${d.rec} ${pl(d.rec,"día","días")}`, f=`700 ${hi?46:40}px "Atkinson Hyperlegible"`; x.font=f; const w=x.measureText(t).width+(hi?96:80), h=hi?92:80;
    x.fillStyle="rgba(255,180,138,.16)"; tjRect(x,W/2-w/2,y.pill-h/2,w,h,h/2); x.fill(); x.lineWidth=2; x.strokeStyle="rgba(255,180,138,.45)"; x.stroke();
    tjTxt(x,t,W/2,y.pill+2,f,"#ffd0b5","center");
  }
  /* datos de la semana (sin nombre ni datos personales) */
  const items=[]; if(d.sem>0) items.push([String(d.sem),pl(d.sem,"pregunta esta semana","preguntas esta semana")]); if(d.fav) items.push([d.fav,"prueba favorita"]);
  if(hi&&items.length){
    const cw=W-200, ch=170, X=100, Y=y.stats; x.fillStyle="rgba(255,236,220,.06)"; tjRect(x,X,Y-ch/2,cw,ch,32); x.fill(); x.lineWidth=2; x.strokeStyle="rgba(255,236,220,.14)"; x.stroke();
    items.forEach((it,i)=>{const cx=X+cw*(i+.5)/items.length; tjTxt(x,it[0],cx,Y-24,`800 ${items.length===1||it[0].length<6?64:48}px "Bricolage Grotesque"`,"#fbefe6","center",cw/items.length-40); tjTxt(x,it[1],cx,Y+40,`400 32px "Atkinson Hyperlegible"`,"#cbbfc9","center",cw/items.length-30)});
  }else if(!hi&&items.length){
    tjTxt(x,[d.sem>0?`${d.sem} ${pl(d.sem,"pregunta","preguntas")} esta semana`:"",d.fav?`Favorita: ${d.fav}`:""].filter(Boolean).join("  ·  "),W/2,y.pill+92,`400 32px "Atkinson Hyperlegible"`,"#cbbfc9","center",W-140);
  }
}
function tjSemanal(x,W,H,hi,d){
  const y=hi?{tit:560,cx:540,cy:930,r:300,lw:48,num:210,pct:1290,chips:1400,racha:1560}:{tit:262,cx:540,cy:560,r:200,lw:34,num:140,pct:760,chips:850,racha:0};
  tjTxt(x,`Mini-ensayo semanal #${d.num}`,W/2,y.tit,`800 ${hi?66:56}px "Bricolage Grotesque"`,"#fbefe6","center",W-120);
  /* anillo con el puntaje */
  x.lineWidth=y.lw; x.lineCap="round"; x.strokeStyle="rgba(255,236,220,.12)"; x.beginPath(); x.arc(y.cx,y.cy,y.r,0,Math.PI*2); x.stroke();
  const f=Math.max(0,Math.min(1,d.ok/d.n)); if(f>0){const g=x.createLinearGradient(y.cx-y.r,y.cy-y.r,y.cx+y.r,y.cy+y.r); g.addColorStop(0,"#ffd98a"); g.addColorStop(.5,"#ffb48a"); g.addColorStop(1,"#ff8f7a");
    x.strokeStyle=g; x.beginPath(); x.arc(y.cx,y.cy,y.r,-Math.PI/2,-Math.PI/2+Math.PI*2*f); x.stroke()}
  x.lineCap="butt";
  tjTxt(x,`${d.ok}/${d.n}`,y.cx,y.cy+4,`800 ${y.num*1.3}px "Bricolage Grotesque"`,"#fbefe6","center",y.r*1.55);
  tjTxt(x,`${d.pct}% de logro`,W/2,y.pct,`700 ${hi?64:54}px "Bricolage Grotesque"`,"#ffb48a","center");
  /* desglose por prueba */
  const ch=(d.des||[]).map(([pid,ok,n])=>({t:`${(PBY[pid]||{}).short||pid} ${ok}/${n}`,col:P_COL[pid]||"#ffb48a"}));
  const fs=hi?38:34; x.font=`700 ${fs}px "Atkinson Hyperlegible"`;
  const ws=ch.map(c=>x.measureText(c.t).width+fs*1.9), gap=16, rows=[[]]; let acc=0;
  ch.forEach((c,i)=>{if(acc+ws[i]>W-120&&rows[rows.length-1].length){rows.push([]);acc=0} rows[rows.length-1].push(i); acc+=ws[i]+gap});
  rows.forEach((r,ri)=>{const tot=r.reduce((a,i)=>a+ws[i]+gap,-gap); let X=W/2-tot/2, Y=y.chips+ri*(fs*2);
    r.forEach(i=>{const hh=fs*1.7; x.fillStyle=ch[i].col+"2e"; tjRect(x,X,Y-hh/2,ws[i],hh,hh/2); x.fill(); x.lineWidth=2; x.strokeStyle=ch[i].col+"99"; x.stroke();
      x.fillStyle=ch[i].col; x.beginPath(); x.arc(X+fs*.75,Y,fs*.2,0,Math.PI*2); x.fill();
      tjTxt(x,ch[i].t,X+fs*1.15,Y+2,`700 ${fs}px "Atkinson Hyperlegible"`,"#fbefe6","left"); X+=ws[i]+gap})});
  if(hi&&d.racha>=2){tjLlama(x,W/2-190,y.racha,64); tjTxt(x,`${d.racha} días de racha`,W/2+20,y.racha+2,`800 50px "Bricolage Grotesque"`,"#fbefe6","center")}
}
/* Datos de la tarjeta de racha. modo "desafio": la racha del Desafío; si no, los días seguidos estudiando. Nada personal. */
function pruebaFavorita(){
  const c={}; Object.keys(answers).forEach(id=>{const x=QS[id]; if(x) c[x.p.id]=(c[x.p.id]||0)+1});
  const top=Object.keys(c).sort((a,b)=>c[b]-c[a])[0]; return top&&c[top]>=3?P_NOM[top]||PBY[top].short:"";
}
function rtSemana(){const lim=Date.now()-7*864e5, R=repGet(), hoy=repHoy(); return Object.values(getRT()).filter(ms=>ms>=lim).length+Object.keys(R.a).filter(k=>+k>hoy-7).reduce((a,k)=>a+R.a[k],0)}
function tjDatos(modo){
  const a=actividad(), E=desEstado(); let racha=a.racha, rec=Math.max(a.rec,racha), sub="estudiando seguido";
  if(modo==="desafio"){racha=E.racha; rec=Math.max(E.rec,racha); sub="en el Desafío diario"}
  return {tipo:"racha",racha,rec,sub,sem:rtSemana(),fav:pruebaFavorita(),
    texto:modo==="desafio"?desTexto(racha):`🔥 ${racha} ${pl(racha,"día","días")} de racha en DalePAES · dalepaes.online`,archivo:"racha"};
}
function tjDatosSem(W,r){
  const des={}; semIds(W.w,r).forEach((id,i)=>{const x=QS[id]; if(!x) return; const k=x.p.id; des[k]=des[k]||[k,0,0]; des[k][2]++; if(r.a[i]===x.correct) des[k][1]++});
  return {tipo:"semanal",ok:r.ok,n:r.n,num:W.n,pct:Math.round(r.ok/r.n*100),des:Object.values(des),racha:actividad().racha,
    texto:`Saqué ${r.ok}/${r.n} en el Mini-ensayo semanal #${W.n} de DalePAES · dalepaes.online/semanal`,archivo:"mini-ensayo"};
}
const tjBlob=c=>new Promise((res,rej)=>c.toBlob(b=>b?res(b):rej(new Error("png")),"image/png"));
function tjDescargar(blob,nombre){
  const url=URL.createObjectURL(blob), a=document.createElement("a"); a.href=url; a.download=nombre; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),8000);
}
/* Compartir con archivo si el navegador puede; si no, se descarga el PNG */
async function tjCompartir(blob,nombre,texto){
  const file=new File([blob],nombre,{type:"image/png"});
  try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],text:texto,title:"DalePAES"}); return "compartida"}}
  catch(e){if(e&&e.name==="AbortError") return "cancelada"}
  tjDescargar(blob,nombre); return "descargada";
}
let tjEst=null;
async function openTarjeta(d){
  if(d.tipo==="racha"&&d.racha<1){celebra("Aún no tienes racha: responde una pregunta hoy y empieza la tuya.",false); return}
  tjEst={d,fmt:"historia",cache:{}};
  const body=document.getElementById("sheetBody"); document.getElementById("sheet").classList.remove("sheet-acct");
  document.getElementById("sheetTitle").textContent=d.tipo==="semanal"?"Tarjeta de tu resultado":"Tarjeta de tu racha";
  body.innerHTML=`<p class="sheet-note">La imagen se arma en tu dispositivo, no lleva tu nombre ni datos personales y no se sube a ningún servidor.</p>
    <div class="tj-fmt" role="radiogroup" aria-label="Formato de la imagen"><button type="button" role="radio" aria-checked="true" data-f="historia">Historia 9:16</button><button type="button" role="radio" aria-checked="false" data-f="cuadrada">Cuadrada 1:1</button></div>
    <div class="tj-prev" id="tjPrev" aria-busy="true"><span class="tj-cargando">Armando tu tarjeta…</span></div>
    <div class="doc-actions"><button class="btn primary" type="button" id="tjShare">Compartir</button><button class="btn" type="button" id="tjDl">Descargar</button></div>
    <p class="tj-msg" id="tjMsg" role="status" aria-live="polite"></p>`;
  sheet.hidden=false; backdrop.hidden=false; document.body.classList.add("locked"); document.getElementById("sheetClose").focus();
  body.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{tjEst.fmt=b.dataset.f; body.querySelectorAll("[data-f]").forEach(o=>o.setAttribute("aria-checked",String(o===b))); tjPreview()});
  const nombre=()=>`dalepaes-${tjEst.d.archivo}-${tjEst.fmt}.png`, msg=t=>{const m=document.getElementById("tjMsg"); if(m) m.textContent=t};
  document.getElementById("tjDl").onclick=async()=>{try{const b=await tjHacer(); tjDescargar(b,nombre()); msg("Listo: se descargó la imagen.")}catch(e){msg("No pude armar la imagen en este navegador.")}};
  document.getElementById("tjShare").onclick=async()=>{try{const b=await tjHacer(), r=await tjCompartir(b,nombre(),tjEst.d.texto);
    msg(r==="descargada"?"Tu navegador no comparte archivos: descargué la imagen para que la subas.":r==="compartida"?"¡Compartida!":"")}catch(e){msg("No pude armar la imagen en este navegador.")}};
  tjPreview();
}
async function tjHacer(){
  const E=tjEst, k=E.fmt; if(E.cache[k]) return E.cache[k].blob;
  const c=await tjCanvas(k,E.d), blob=await tjBlob(c); E.cache[k]={blob,url:c.toDataURL("image/png")}; return blob;
}
async function tjPreview(){
  const E=tjEst, pv=document.getElementById("tjPrev"); if(!E||!pv) return; const k=E.fmt; pv.setAttribute("aria-busy","true");
  try{await tjHacer(); if(tjEst!==E||E.fmt!==k||!document.getElementById("tjPrev")) return;
    pv.className="tj-prev "+k; pv.innerHTML=`<img src="${E.cache[k].url}" width="1080" height="${k==="historia"?1920:1080}" alt="${E.d.tipo==="semanal"?`Tarjeta: ${E.d.ok} de ${E.d.n} en el Mini-ensayo semanal ${E.d.num}`:`Tarjeta: ${E.d.racha} ${pl(E.d.racha,"día","días")} de racha`}">`; pv.setAttribute("aria-busy","false")}
  catch(e){pv.innerHTML=`<span class="tj-cargando">No pude armar la imagen en este navegador.</span>`}
}

document.addEventListener("keydown",e=>{
  if(curH()!=="semanal"||!semRun||semRun.pausa||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test((e.target||{}).tagName||"")) return;
  const k=e.key.toLowerCase(), r=semRun, x=QS[r.ids[r.i]];
  if(/^[a-d1-4]$/.test(k)){const oi=x.order["abcd1234".indexOf(k)%4]; const b=oi!==undefined&&document.querySelector(`.sm-card .opt[data-oi="${oi}"]`); if(b){e.preventDefault();b.click()}}
  else if(e.key==="ArrowRight"||e.key==="ArrowLeft"){const b=document.getElementById(e.key==="ArrowRight"?"semNext":"semPrev"); if(b&&!b.disabled&&!(e.target.closest&&e.target.closest("button"))){e.preventDefault();b.click()}}
});
/* ======================= Mini-ensayo semanal (ruta /semanal) =======================
   10 preguntas iguales para todos durante la semana (lunes a domingo, hora de Chile), elegidas del banco con el número de semana
   (sin servidor). Reloj suave de 15 minutos (se puede pausar). El resultado de cada semana queda SOLO en este dispositivo ("paes:semanal"). */
const SEM_K="paes:semanal", SEM_MIN=15, SEM_N=10;
/* Semana de lunes a domingo: w = número de día del lunes; n = número de semana (ISO) para mostrar */
function semInfo(fecha){
  const d=diaNum(fecha), lun=d-((d+3)%7), jue=lun+3, y=new Date(jue*864e5).getUTCFullYear(), ene1=Math.floor(Date.UTC(y,0,1)/864e5);
  return {w:lun,n:Math.floor((jue-ene1)/7)+1,dom:lun+6,sig:lun+7};
}
const semActual=()=>semInfo(hoyCL());
const _semPool={};
/* Preguntas con contexto estilo PAES (enunciado con situación) y, en Lectora, con un texto de largo razonable */
function semCand(pid){
  if(_semPool[pid]) return _semPool[pid];
  const ids=Object.keys(QS).filter(id=>QS[id].p.id===pid).sort();
  const buenas=ids.filter(id=>{const x=QS[id], q=x.q, len=String(q.p).replace(/<[^>]+>/g," ").trim().length;
    if(!q.ex||q.o.some(o=>String(o).length>150)) return false;
    if(q.tx) return !!(x.t.textos&&x.t.textos[q.tx]&&String(x.t.textos[q.tx]).length<2200);
    return len>=60&&len<=520});
  return _semPool[pid]=buenas.length>=8?buenas:ids;
}
/* Las 10 preguntas de una semana: 2 Lectora (del mismo texto), 3 M1, 1 M2, 2 de Ciencias (rotan Biología, Física y Química) y 2 de Historia.
   Salen del número de semana, así que son iguales para todos; en la misma semana no se repite un "molde" de pregunta. */
function semSeleccion(w){
  const sem=Math.floor(w/7), cien=["bio","fis","qui"], c1=cien[((sem%3)+3)%3], c2=cien[(((sem+1)%3)+3)%3];
  const plan=[["cl",2],["m1",3],["m2",1],[c1,1],[c2,1],["his",2]], moldes=new Set(), out=[];
  plan.forEach(([pid,k])=>{
    if(!PBY[pid]) return;
    const r=rng(hash("semanal|"+w+"|"+pid)); let ids=semCand(pid).slice();
    for(let j=ids.length-1;j>0;j--){const q=Math.floor(r()*(j+1));[ids[j],ids[q]]=[ids[q],ids[j]]}
    if(pid==="cl"){const por={}; ids.forEach(id=>{const x=QS[id], kx=x.t.id+"|"+x.q.tx; (por[kx]=por[kx]||[]).push(id)});
      const g=Object.values(por).find(a=>a.length>=2); if(g) ids=[...g,...ids.filter(id=>!g.includes(id))]}
    let n=0; ids.forEach(id=>{if(n>=k) return; const m=moldeOf({tp:pid,p:QS[id].q.p}); if(moldes.has(m)) return; moldes.add(m); out.push(id); n++});
  });
  return out;
}
/* ids guardados con el resultado (si el banco cambió a mitad de semana, se revisa lo que realmente respondió) */
const semIds=(w,r)=>r&&Array.isArray(r.q)&&r.q.length===SEM_N&&r.q.every(id=>QS[id])?r.q:semSeleccion(w);
function semGet(){
  const d=store.get(SEM_K,null), o={h:{},cur:null}, okA=a=>Array.isArray(a)&&a.length===SEM_N&&a.every(v=>Number.isInteger(v)&&v>=-1&&v<5);
  if(!d||typeof d!=="object"||Array.isArray(d)) return o;
  const qOk=q=>q===undefined||(Array.isArray(q)&&q.length===SEM_N&&q.every(id=>typeof id==="string"&&/^[a-z0-9.\-]{1,60}$/.test(id)));
  if(d.h&&typeof d.h==="object"&&!Array.isArray(d.h)) Object.keys(d.h).slice(0,200).forEach(k=>{const v=d.h[k];
    if(/^\d{4,6}$/.test(k)&&v&&typeof v==="object"&&Number.isInteger(v.ok)&&v.ok>=0&&v.ok<=SEM_N&&okA(v.a)&&Number.isInteger(v.t)&&v.t>=0&&v.t<=86400&&Number.isInteger(v.f)&&qOk(v.q))
      o.h[k]={ok:v.ok,n:SEM_N,a:v.a.slice(),t:v.t,f:v.f,...(v.q?{q:v.q.slice()}:{})}});
  const c=d.cur; if(c&&typeof c==="object"&&Number.isInteger(c.w)&&okA(c.a)&&Number.isInteger(c.i)&&c.i>=0&&c.i<SEM_N&&Number.isFinite(c.el)&&c.el>=0&&qOk(c.q))
    o.cur={w:c.w,a:c.a.slice(),i:c.i,el:Math.min(86400,Math.round(c.el)),...(c.q?{q:c.q.slice()}:{})};
  return o;
}
const semSet=G=>store.set(SEM_K,{v:1,h:G.h,cur:G.cur});
const semEstado=()=>{const W=semActual(), G=semGet(); return {W,G,res:G.h[W.w]||null,cur:G.cur&&G.cur.w===W.w?G.cur:null}};
let semRun=null, semTimer=null, semCuentaT=null;
function semStop(){if(semTimer){clearInterval(semTimer);semTimer=null} if(semCuentaT){clearInterval(semCuentaT);semCuentaT=null}}
const semFmtT=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
/* Cuánto falta para el próximo lunes (hora de Chile) */
function semFalta(){
  const W=semActual(); let h=0,m=0,s=0;
  try{const p=new Intl.DateTimeFormat("en-GB",{timeZone:"America/Santiago",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}).formatToParts(new Date());
    h=+p.find(x=>x.type==="hour").value%24; m=+p.find(x=>x.type==="minute").value; s=+p.find(x=>x.type==="second").value}catch(e){}
  return Math.max(0,(W.sig-diaNum(hoyCL()))*86400-(h*3600+m*60+s));
}
function semFaltaTxt(){
  const t=semFalta(), d=Math.floor(t/86400), h=Math.floor(t%86400/3600), m=Math.floor(t%3600/60);
  return d?`${d} ${pl(d,"día","días")} y ${h} h`:h?`${h} h y ${m} min`:`${Math.max(1,m)} min`;
}
const semRango=W=>{const f=n=>{try{return new Intl.DateTimeFormat("es-CL",{day:"numeric",month:"long",timeZone:"UTC"}).format(new Date(n*864e5+432e5))}catch(e){return isoDia(n)}}; return `${f(W.w).replace(/ de .*/,"")} al ${f(W.dom)}`};
function semHistHTML(G,W){
  const ks=Object.keys(G.h).map(Number).sort((a,b)=>b-a).slice(0,8); if(!ks.length) return "";
  return `<div class="sm-hist"><h3>Tus semanas</h3><ul>${ks.map(k=>{const r=G.h[k], I=semInfo(isoDia(k));
    return `<li${k===W.w?' class="now"':""}><span>Semana ${I.n}</span><b>${r.ok}/${r.n}</b></li>`}).join("")}</ul></div>`;
}
function renderSemanal(){
  document.body.classList.add("landing"); curTemaId=null; semRun=null;
  document.getElementById("crumb").textContent="Mini-ensayo semanal"; document.title=`${SITE.name} · Mini-ensayo semanal de la PAES`;
  document.getElementById("view").innerHTML=`<section class="meta-wrap sm-wrap">
    <h1>Mini-ensayo <em>semanal</em></h1>
    <div id="semBody"></div>
    <p class="alc-priv"><b>${ICON.lock} Tus resultados se quedan en tu dispositivo.</b> Se guardan solo en este navegador y no se envían a ningún servidor. No hay ranking.</p>
  </section>`;
  appbar([{icon:"swap",label:"Pruebas",id:"abPrueba",onclick:()=>openSheet("pruebas")},{icon:"play",label:"Estudiar",href:homeHref(CUR),primary:true}]);
  semDraw(); updateScore();
}
function semDraw(){
  semStop(); const el=document.getElementById("semBody"); if(!el) return;
  const {W,G,res,cur}=semEstado();
  if(res) return semResultado(el,W,G,res);
  if(semRun&&semRun.w===W.w) return semPregunta(el,W);
  if(cur){semRun={w:W.w,a:cur.a.slice(),i:cur.i,el:cur.el,pausa:false,ids:semIds(W.w,cur),aviso:cur.el>=SEM_MIN*60}; return semPregunta(el,W)}
  /* inicio */
  const ids=semSeleccion(W.w), por={}; ids.forEach(id=>{const k=QS[id].p.id; por[k]=(por[k]||0)+1});
  el.innerHTML=`<div class="sm-intro">
    <p class="sub"><b>Semana ${W.n}</b> · ${esc(semRango(W))}. ${SEM_N} preguntas, las mismas para todos, de varias pruebas. Tienes ${SEM_MIN} minutos de referencia (puedes pausar) y el lunes cambia.</p>
    <div class="sm-mix" aria-label="Qué trae esta semana">${Object.keys(por).map(k=>`<span style="--pc:${P_COL[k]||"var(--accent)"}">${P_IC[k]||""} ${esc(PBY[k].short)} <b>${por[k]}</b></span>`).join("")}</div>
    <div class="doc-actions"><button class="btn primary sm-go" type="button" id="semGo">Empezar el mini-ensayo</button></div>
    ${semHistHTML(G,W)}
  </div>`;
  document.getElementById("semGo").onclick=()=>{semRun={w:W.w,a:Array(SEM_N).fill(-1),i:0,el:0,pausa:false,ids,aviso:false}; semGuardar(); semDraw()};
}
function semGuardar(){const G=semGet(), r=semRun; if(!r) return; G.cur={w:r.w,a:r.a.slice(),i:r.i,el:Math.round(r.el),q:r.ids.slice()}; semSet(G)}
function semPregunta(el,W){
  const r=semRun, id=r.ids[r.i], x=QS[id], ord=x.order, P=x.p, n=SEM_N, sel=r.a[r.i], hechas=r.a.filter(v=>v>=0).length;
  el.innerHTML=`<div class="sm-bar"><span class="ens-pos"><b>${r.i+1}</b><span>/${n}</span></span>
      <span class="ens-clock sm-clock" id="semClock" title="Tiempo de referencia" aria-label="Tiempo de referencia"></span>
      <button class="btn ens-b" type="button" id="semPausa">${r.pausa?"Seguir":"Pausar"}</button>
      <button class="btn primary ens-b" type="button" id="semFin">Terminar</button></div>
    <div class="sm-dots" role="group" aria-label="Preguntas">${r.ids.map((_,j)=>`<button type="button" class="qdot${r.a[j]>=0?" ans":""}${j===r.i?" cur":""}" data-j="${j}" aria-label="Pregunta ${j+1}${r.a[j]>=0?", respondida":""}"${j===r.i?' aria-current="step"':""}>${j+1}</button>`).join("")}</div>
    <p class="sr-only" id="semLive" role="status" aria-live="polite"></p>
    ${r.pausa?`<div class="sm-pausa"><h2>En pausa</h2><p>El reloj está detenido. Cuando quieras, sigues.</p><button class="btn primary" type="button" id="semSeguir">Seguir</button></div>`
    :`<article class="des-card sm-card" tabindex="-1" style="--pc:${P_COL[P.id]||"var(--accent)"}"><div class="dq">
      <div class="dq-top"><span class="dq-badge">${P_IC[P.id]||""} ${esc(P.short)} · ${esc(x.t.name)}</span><span class="dq-n">${hechas} de ${n} respondidas</span></div>
      ${textoBlock(x.t,x.q,true)}<div class="dq-p">${wrapTables(x.q.p)}</div>
      <div class="dq-opts" role="radiogroup" aria-label="Alternativas">${ord.map((oi,pos)=>`<button class="opt${oi===sel?" sel":""}" type="button" role="radio" aria-checked="${oi===sel}" data-oi="${oi}"><span class="L">${LETTERS[pos]}</span><span>${x.q.o[oi]}</span></button>`).join("")}</div>
      <div class="q-actions"><button class="btn" type="button" id="semPrev"${r.i===0?" disabled":""}>← Anterior</button><button class="btn primary" type="button" id="semNext">${r.i===n-1?"Revisar y terminar":"Siguiente →"}</button></div>
    </div></article>`}
    <div id="semConfirma"></div>`;
  semClock();
  const foco=sel=>{const f=document.querySelector(sel); if(f) f.focus({preventScroll:true})};
  const ir=j=>{r.i=j; semGuardar(); semPregunta(el,W); window.scrollTo(0,0); foco(".sm-card")};
  el.querySelectorAll("[data-j]").forEach(b=>b.onclick=()=>ir(+b.dataset.j));
  el.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const oi=+b.dataset.oi; r.a[r.i]=r.a[r.i]===oi?-1:oi; semGuardar(); semPregunta(el,W); foco(`.sm-card .opt[data-oi="${oi}"]`)});
  const pv=document.getElementById("semPrev"); if(pv) pv.onclick=()=>ir(r.i-1);
  const nx=document.getElementById("semNext"); if(nx) nx.onclick=()=>{if(r.i<n-1) ir(r.i+1); else semPedirFin(W)};
  document.getElementById("semFin").onclick=()=>semPedirFin(W);
  const pa=()=>{r.pausa=!r.pausa; semGuardar(); semPregunta(el,W); foco("#semPausa")};
  document.getElementById("semPausa").onclick=pa; const sg=document.getElementById("semSeguir"); if(sg) sg.onclick=pa;
  if(!r.pausa&&!semTimer){let last=Date.now(); semTimer=setInterval(()=>{const now=Date.now(); if(!semRun||semRun.pausa||document.visibilityState!=="visible"){last=now;return}
    semRun.el+=(now-last)/1000; last=now; semClock(); if(Math.round(semRun.el)%5===0) semGuardar()},1000)}
  else if(r.pausa) semStop();
}
function semClock(){
  const r=semRun, c=document.getElementById("semClock"); if(!r||!c) return;
  const left=SEM_MIN*60-r.el; c.textContent=left>=0?semFmtT(left):"+"+semFmtT(-left); c.classList.toggle("over",left<0); c.classList.toggle("low",left>=0&&left<120);
  if(left<0&&!r.aviso){r.aviso=true; const l=document.getElementById("semLive"); if(l) l.textContent=`Pasaron los ${SEM_MIN} minutos de referencia. No pasa nada: termina a tu ritmo.`}
}
function semPedirFin(W){
  const r=semRun, c=document.getElementById("semConfirma"); if(!c) return; const blank=r.a.filter(v=>v<0).length;
  c.innerHTML=`<div class="sm-conf" role="alertdialog" aria-label="¿Terminar?"><p>${blank?`Te quedan <b>${blank}</b> sin responder. Conviene marcar algo en todas: en la PAES no se descuenta por error.`:"Respondiste todas."} ¿Terminamos?</p>
    <div class="doc-actions"><button class="btn primary" type="button" id="semSi">Terminar y ver mi resultado</button><button class="btn" type="button" id="semNo">Seguir respondiendo</button></div></div>`;
  document.getElementById("semSi").onclick=()=>semTerminar(W); document.getElementById("semNo").onclick=()=>{c.innerHTML=""};
  document.getElementById("semSi").focus();
}
function semTerminar(W){
  const r=semRun; if(!r) return; semStop();
  const ok=r.ids.filter((id,i)=>r.a[i]===QS[id].correct).length, G=semGet();
  G.h[W.w]={ok,n:SEM_N,a:r.a.slice(),t:Math.min(86400,Math.round(r.el)),f:diaNum(hoyCL()),q:r.ids.slice()}; G.cur=null;
  const ks=Object.keys(G.h).map(Number).sort((a,b)=>a-b); while(ks.length>60) delete G.h[ks.shift()];
  semSet(G);
  repResultados(r.ids.map((id,i)=>[id,repHash(QS[id].q),r.a[i]===QS[id].correct]).filter((v,i)=>r.a[i]>=0));   // lo que fallaste pasa al repaso
  semRun=null; semDraw(); updateScore(); window.scrollTo(0,0);
  {const t=document.getElementById("smResT"); if(t) t.focus({preventScroll:true})}
  celebra(`¡Listo! ${ok} de ${SEM_N} en el Mini-ensayo semanal.`,ok>=7);
}
function semResultado(el,W,G,res){
  const ids=semIds(W.w,res), pct=Math.round(res.ok/res.n*100), R=54, C=2*Math.PI*R;
  const gauge=`<svg class="res-gauge" viewBox="0 0 128 128" aria-hidden="true"><circle class="bg" cx="64" cy="64" r="${R}"/><circle class="fg" cx="64" cy="64" r="${R}" style="stroke-dasharray:${(C*res.ok/res.n).toFixed(1)} ${C.toFixed(1)}"/></svg>`;
  const des={}; ids.forEach((id,i)=>{const k=QS[id].p.id; des[k]=des[k]||{ok:0,n:0}; des[k].n++; if(res.a[i]===QS[id].correct) des[k].ok++});
  const mal=ids.filter((id,i)=>res.a[i]>=0&&res.a[i]!==QS[id].correct).length;
  const ant=Object.keys(G.h).map(Number).filter(k=>k<W.w).sort((a,b)=>b-a)[0], dif=ant!==undefined?res.ok-G.h[ant].ok:null;
  const msg=pct>=80?"¡Excelente semana!":pct>=60?"Muy bien. Revisa las que fallaste y sube más.":pct>=40?"Vas bien. Las que fallaste vuelven en tu repaso.":"Se parte de algún lado: mira las explicaciones y repásalas.";
  el.innerHTML=`<section class="sm-res" aria-labelledby="smResT">
    <div class="res-main"><div class="res-score"><div class="res-g">${gauge}<b>${res.ok}/${res.n}</b></div><small>Semana ${W.n}</small></div>
      <div class="res-side"><h2 class="res-msg" id="smResT" tabindex="-1">${pct}% de logro. ${msg}</h2>
        ${dif!==null?`<p class="res-delta ${dif>0?"up":dif<0?"down":""}">${dif>0?`▲ ${dif} más que la semana ${semInfo(isoDia(ant)).n}`:dif<0?`▼ ${-dif} menos que la semana ${semInfo(isoDia(ant)).n}`:`Igual que la semana ${semInfo(isoDia(ant)).n}`}</p>`:""}
        <div class="sm-desg">${Object.keys(des).map(k=>`<span style="--pc:${P_COL[k]||"var(--accent)"}"><i></i>${esc(PBY[k].short)} <b>${des[k].ok}/${des[k].n}</b></span>`).join("")}</div>
        <p class="sm-prox">Próximo mini-ensayo en <b id="semFalta">${semFaltaTxt()}</b> (el lunes).</p>
      </div></div>
    <div class="doc-actions"><button class="btn primary" type="button" id="semShare">Compartir mi resultado</button>${mal?`<button class="btn" type="button" id="semExtra">Repasar lo que fallé (${mal})</button>`:""}<a class="btn" href="${homeHref(CUR)}">Seguir practicando</a></div>
    <details class="block res-det sm-rev"><summary>Ver las preguntas y sus explicaciones</summary>
      ${ids.map((id,i)=>{const x=QS[id], a=res.a[i], ok=a===x.correct, ord=x.order, P=x.p;
        return `<details class="sm-q ${a<0?"blank":ok?"ok":"no"}"><summary><span class="sm-n">${i+1}</span><span class="sm-st">${a<0?"Sin responder":ok?"Correcta":"Incorrecta"}</span><span class="sm-t">${P_IC[P.id]||""} ${esc(P.short)} · ${esc(x.t.name)}</span></summary>
          <div class="sm-qb">${textoBlock(x.t,x.q,false)}<div class="dq-p">${wrapTables(x.q.p)}</div>
          <div class="dq-opts">${ord.map((oi,pos)=>{const c=oi===x.correct?" right":(oi===a?" wrong":" dim"); return `<div class="opt${c}"><span class="L">${LETTERS[pos]}</span><span>${x.q.o[oi]}</span></div>`}).join("")}</div>
          <div class="feedback ${ok?"ok":"no"}"><span class="verdict">${a<0?`Sin responder. La respuesta es la ${LETTERS[ord.indexOf(x.correct)]}.`:ok?"¡Correcta!":`Casi. La respuesta es la ${LETTERS[ord.indexOf(x.correct)]}.`}</span><span>${x.q.ex}</span></div></div></details>`}).join("")}
    </details>
    ${semHistHTML(G,W)}
  </section>`;
  document.getElementById("semShare").onclick=()=>openTarjeta(tjDatosSem(W,res));
  const sx=document.getElementById("semExtra"); if(sx) sx.onclick=()=>{repExtra=ids.filter((id,i)=>res.a[i]>=0&&res.a[i]!==QS[id].correct); nav("repaso")};
  semCuentaT=setInterval(()=>{if(semActual().w!==W.w){semDraw();return} const f=document.getElementById("semFalta"); if(f) f.textContent=semFaltaTxt()},30000);
}
/* El banco grande de "Crea tu ensayo" (d-gen.js, varios MB) se descarga solo cuando hace falta:
   al crear un ensayo, al ver la lista de ensayos o al abrir uno creado. Así la portada carga liviana. */
let genEstado=0;
const necesitaGen=h=>/(^|-)crear$|(^|-)ensayos$|^ens-[a-z0-9]+x-\d+/.test(h);
function loadGen(){
  if(window.GEN_POOL||genEstado) return; genEstado=1;
  const me=[...document.scripts].find(x=>/main\.js/.test(x.src)), v=me&&me.src.includes("?")?me.src.slice(me.src.indexOf("?")):"";
  const sc=document.createElement("script"); sc.src=(PATHS?"/":"")+"d-gen.js"+v; sc.async=true;
  sc.onload=()=>{genEstado=2; Object.keys(_pool).forEach(k=>delete _pool[k]); Object.keys(_custom).forEach(k=>delete _custom[k]); Object.keys(_repGen).forEach(k=>delete _repGen[k]);
    if(necesitaGen(curH())&&!document.body.classList.contains("exam")) route(); else if(curH()==="repaso"&&!repSes) repHome()};
  sc.onerror=()=>{genEstado=0};
  document.head.appendChild(sc);
}
function route(){
  let h=curH();
  if(PATHS&&location.hash&&!h){const lh=legacyH(location.hash.slice(1)); if(!document.getElementById(lh)){history.replaceState(null,"",L(lh)); h=lh}}
  else{const lh=legacyH(h); if(lh!==h){if(PATHS) history.replaceState(null,"",L(lh)); h=lh}}
  routedPath=location.pathname;
  if(necesitaGen(h)) loadGen();
  if(!drawer.hidden) closeDrawer();
  if(!sheet.hidden) closeSheet();
  document.body.classList.remove("gated","exam","landing","portada","foco","en-tema","en-inicio"); if(window.tbClose) tbClose();
  if(escParar) escParar();
  /* cielo de cabecera (solo decoración): cada sección con su hora del día; ensayos y crear, con el color de la prueba */
  const cielo={desafio:"amanecer",semanal:"noche",repaso:"alba","me-alcanza":"dia",meta:"tarde"}[h]||(/(^|-)(ensayos|crear)$/.test(h)?"prueba":"");
  if(cielo) document.body.dataset.cielo=cielo; else delete document.body.dataset.cielo;
  if(lecScroll){window.removeEventListener("scroll",lecScroll);lecScroll=null}
  ensStop(); ensView=null; semStop();
  if(DOCS[h]){renderDoc(h);window.scrollTo(0,0);return}
  let em=h.match(/^ens-([a-z0-9]+-\d+)(-rev)?$/);
  if(em){const f=ensFind(em[1]); if(f&&f.p){ if(gated("p")){renderGate();window.scrollTo(0,0);return}
    setPrueba(f.p); renderEnsayo(f.p,f.E,f.e,!!em[2]); window.scrollTo(0,0); initAds(); return}}
  const cm=h==="crear"?CUR:((em=h.match(/^([a-z0-9]+)-crear$/))&&PBY[em[1]]?PBY[em[1]]:null);
  if(cm){ if(gated("p")){renderGate();window.scrollTo(0,0);return} setPrueba(cm); renderCrear(cm); window.scrollTo(0,0); initAds(); return}
  const pe=h==="ensayos"?PBY.m1:((em=h.match(/^([a-z0-9]+)-ensayos$/))&&PBY[em[1]]?PBY[em[1]]:null);
  if(pe&&ensOf(pe)){ if(gated("p")){renderGate();window.scrollTo(0,0);return}
    setPrueba(pe); renderIntensivo(pe); window.scrollTo(0,0); initAds(); return}
  if(h==="me-alcanza"){renderAlcanza();window.scrollTo(0,0);return}
  if(h==="desafio"){renderDesafio();window.scrollTo(0,0);return}
  if(h==="semanal"){renderSemanal();window.scrollTo(0,0);return}
  if(h==="repaso"){renderRepaso();window.scrollTo(0,0);return}
  if(h==="meta"){ if(gated("p")){renderGate();window.scrollTo(0,0);return} renderMeta();window.scrollTo(0,0);return}
  if(h===""||h==="planes"||h==="login"){renderPortada();
    if(h==="planes"){const pl=document.getElementById("planes"); if(pl) requestAnimationFrame(()=>pl.scrollIntoView())} else window.scrollTo(0,0);
    if(h==="login") openSheet("cuenta"); initAds(); return}
  let m, p=null, kind=null, tid=null;
  if(h==="inicio"){p=CUR;kind="home"}
  else if((m=h.match(/^inicio([a-z0-9]+)$/))&&PBY[m[1]]){p=PBY[m[1]];kind="home"}
  else if((m=h.match(/^([tp])-([a-z0-9]+)$/))){p=PBY.m1;kind=m[1];tid=m[2]}
  else if((m=h.match(/^([a-z0-9]+)-([tp])-([a-z0-9]+)$/))&&PBY[m[1]]){p=PBY[m[1]];kind=m[2];tid=m[3]}
  if(!p){p=CUR;kind="home"}
  if(gated(kind)){renderGate();window.scrollTo(0,0);return}
  setPrueba(p);
  const t=tid&&p.temas.find(x=>x.id===tid);
  if(t) renderTema(p,t,kind==="p"?"practica":"aprende"); else renderInicio(p);
  window.scrollTo(0,0);
  initAds();
}
/* ======================= anuncios a los costados (solo pantallas grandes, nunca bloquean) ======================= */
let adsInit=false;
function initAds(){
  if(!ADS_REAL&&CFG.anunciosDemo!==true) return;
  document.body.classList.add("ads");
  if(adsInit) return;
  const mq=window.matchMedia("(min-width:1280px)");
  if(!mq.matches){mq.addEventListener("change",function once(){if(mq.matches){mq.removeEventListener("change",once);initAds()}});return}
  adsInit=true;
  const fill=(id,slot)=>{document.getElementById(id).innerHTML=`<p class="ad-lbl">Publicidad</p>`+(ADS_GAM
    ?`<div id="${id}-slot" class="ad-slot"></div>`
    :ADS_ADSENSE?`<ins class="adsbygoogle" style="display:inline-block;width:160px;height:600px" data-ad-client="${esc(CFG.adsenseCliente)}" data-ad-slot="${esc(slot)}"></ins>`
    :`<div class="ad-demo">Espacio para anuncio<br><small>160 × 600</small></div>`)};
  fill("adL",CFG.adsenseSlotIzq); fill("adR",CFG.adsenseSlotDer);
  if(ADS_GAM){
    const g=window.googletag=window.googletag||{cmd:[]};
    const sc=document.createElement("script"); sc.async=true; sc.crossOrigin="anonymous";
    sc.src="https://securepubads.g.doubleclick.net/tag/js/gpt.js"; document.head.appendChild(sc);
    g.cmd.push(()=>{
      g.defineSlot(CFG.adManagerIzq,[[160,600],[120,600]],"adL-slot").addService(g.pubads());
      g.defineSlot(CFG.adManagerDer,[[160,600],[120,600]],"adR-slot").addService(g.pubads());
      g.pubads().setPrivacySettings({nonPersonalizedAds:true});
      g.pubads().enableSingleRequest(); g.pubads().collapseEmptyDivs();
      g.enableServices(); g.display("adL-slot"); g.display("adR-slot");
    });
    return;
  }
  if(!ADS_ADSENSE) return;
  const q=window.adsbygoogle=window.adsbygoogle||[];
  q.requestNonPersonalizedAds=1;
  const sc=document.createElement("script"); sc.async=true; sc.crossOrigin="anonymous";
  sc.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client="+encodeURIComponent(CFG.adsenseCliente);
  document.head.appendChild(sc);
  q.push({}); q.push({});
}
/* enlaces internos sin recargar la página; en modo archivo (file://) se usa el # como antes */
window.addEventListener("hashchange",()=>{
  const h=location.hash.slice(1); if(h&&document.getElementById(h)) return;   // #pruebas, #demo: saltos dentro de la página
  if(!PATHS){route();return}
  if(!h) return;
  nav(legacyH(h),true);
});
document.getElementById("brand").href=L("");   // el logo lleva a la portada
window.addEventListener("popstate",()=>{
  if(!PATHS) return;
  setTimeout(()=>{if(!conHoja()) history.scrollRestoration="auto"},0);
  if(hojaVolviendo){hojaVolviendo=false; setTimeout(()=>{if(!sheet.hidden) hojaEstado()},0)}   // volvió sola al cerrar la hoja
  else if(!sheet.hidden) closeSheet();   // botón Atrás con una hoja abierta: solo la cierra
  else if(conHoja()) history.replaceState(null,"",location.href);   // "adelante" hacia una hoja ya cerrada
  if(location.pathname===routedPath) return;   // si solo cambió el #, es un salto dentro de la página
  route();
  const y=history.state&&history.state.y; if(y) window.scrollTo(0,y);
});
document.addEventListener("click",e=>{
  if(!PATHS||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
  const a=e.target.closest&&e.target.closest("a[href]"); if(!a||a.target||a.hasAttribute("download")) return;
  const u=new URL(a.href,location.href);
  if(u.origin!==location.origin||/\.[a-z0-9]+$/i.test(u.pathname)||u.pathname.startsWith("/api/")) return;
  if(u.pathname===location.pathname&&u.hash){return}   // ancla dentro de la misma página
  e.preventDefault(); nav(decodeURIComponent(u.pathname.slice(1)).replace(/\/+$/,""));
});
function setTopbarHeight(){document.documentElement.style.setProperty("--tb",document.getElementById("topbar").offsetHeight+"px")}
window.addEventListener("resize",setTopbarHeight);

/* ======================= inicio de cada prueba ======================= */
function meter(p,mid){const on=Math.max(1,Math.round(Math.min(5,mid/p.maxMid*5)));return `<span class="meter" aria-hidden="true">${[0,1,2,3,4].map(i=>`<i class="${i<on?'on':''}"></i>`).join("")}</span>`}
// PAES Regular 2027 (Admisión 2028): fecha aproximada (fines de noviembre); cambiarla cuando el DEMRE publique el calendario.
const PAES_FECHA="2027-11-29T08:00:00-03:00";
function daysLeft(){return Math.ceil((new Date(PAES_FECHA)-new Date())/86400000)}
function ensayosList(p,title){
  if(!p.ensayos||!p.ensayos.length) return "";
  return `<section class="guias"><p class="eyebrow">Repaso total</p><h3>${title}</h3><ul>${p.ensayos.map(([n,u])=>`<li><a href="${u}" target="_blank" rel="noopener noreferrer">${n}<span>PDF ↓</span></a></li>`).join("")}</ul></section>`;
}
/* ======================= TU PLAN DE HOY (inicio de cada prueba) =======================
   Todo sale de lo que ya se guarda en el dispositivo (respuestas, hora de cada respuesta, ensayos y desafío): no se guarda nada nuevo en el servidor.
   La meta diaria (cuántas preguntas por día) es una preferencia del dispositivo: "paes:meta-dia". */
const DAILY_K="paes:meta-dia";
const metaDiaria=()=>{const n=store.get(DAILY_K,5);return Number.isInteger(n)&&n>=1&&n<=50?n:5};
/* Enlaces con data-rehacer="<prueba>.<tema>": la práctica abre rehaciendo a ciegas lo fallado */
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-meta-dia]"); if(!b) return;
  store.set(DAILY_K,+b.dataset.metaDia); if(/^inicio/.test(curH())||curH()===""){pfMas=true; renderInicio(CUR); pfMas=false} celebra(`Listo: tu meta es ${b.dataset.metaDia} preguntas al día.`,false)});
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("[data-rehacer]"); if(!a||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
  const [pid,tid]=a.dataset.rehacer.split("."), P=PBY[pid], T=P&&P.temas.find(x=>x.id===tid); if(T) pfRehacer(P,T)},true);
function ultimoEnsayo(p){
  const E=ensOf(p); if(!E) return null; const ids=new Set(E.ensayos.map(e=>e.id)), h=getHist().filter(x=>ids.has(x.e));
  return h.length?Math.max(...h.map(x=>x.f)):0;
}
/* El último ensayo terminado de la prueba (con su avance), o null */
function ultimoHecho(p){const E=ensOf(p); let r=null;
  if(E) E.ensayos.forEach(e=>{const st=ensState(e); if(st.done&&(!r||st.u>r.st.u)) r={E,e,st}}); return r}
/* El tema que más conviene reforzar: el peor del último ensayo (si no lo has practicado después) o uno con muchas malas */
function temaFlojo(p,ult){
  const peor=(a,b)=>a.pc-b.pc||b.n-a.n;
  if(ult){const rt=getRT(), by=ensScore(ult.E,ult.e,ult.st).byTema, l=[];
    Object.keys(by).forEach(k=>{const [P,tid]=splitT(p,k), t=P===p&&p.temas.find(x=>x.id===tid), x=by[k];
      const n=x.n-x.bl;   // solo lo respondido: las en blanco no dicen qué sabes
      if(t&&n>=2&&x.ok/n<.6&&!t.qs.some((q,i)=>rt[qidOf(p,t,i)]>ult.st.u)) l.push({t,pc:x.ok/n,n,sub:`${x.ok} de ${n} en tu último ensayo`})});
    if(l.length) return l.sort(peor)[0];
  }
  return p.temas.map(t=>{const r=temaProgress(p,t); return {t,pc:r.done?r.ok/r.done:1,n:r.done,sub:"Te quedan malas por rehacer"}}).filter(x=>x.n>=4&&x.pc<.6).sort(peor)[0]||null;
}
/* A dónde lleva "Seguir": la primera regla que se cumpla. Lo usan el plan, la barra, el sendero y la portada. */
function seguirDestino(p){
  const ult=ultimoHecho(p), a=typeof aquiGet==="function"?aquiGet():null, tit=t=>`${t.n}. ${t.name}`;
  if(a&&a.pid===p.id&&Date.now()-a.t<3*864e5&&a.t>(ult?ult.st.u:0)){   /* 1) donde quedaste */
    const t=p.temas.find(x=>x.id===a.tid), r=t&&temaProgress(p,t);
    if(t&&r.done<r.n) return {t,href:temaHref(p,t,a.tab),label:"Seguir donde quedaste",title:tit(t),sub:a.tab==="p"?`Práctica · pregunta ${pfIndice(p,t)+1}`:a.parte?`Lección · tramo ${a.parte}`:"Lección"};
  }
  const nRep=repCuenta();   /* 2) repaso */
  if(nRep) return {rep:true,href:L("repaso"),label:"Antes de que se te olvide",title:"Repaso de hoy",sub:`${Math.min(nRep,REP_MAX)} ${pl(Math.min(nRep,REP_MAX),"pregunta que fallaste","preguntas que fallaste")}`};
  const f=temaFlojo(p,ult);   /* 3) tema flojo */
  if(f) return {t:f.t,href:temaHref(p,f.t,"p"),rehacer:`${p.id}.${f.t.id}`,label:"Vuelve a esto",title:tit(f.t),sub:f.sub};
  const nx=continueTarget(p);   /* 4) lo que sigue */
  if(nx){const r=temaProgress(p,nx); return {t:nx,href:temaHref(p,nx,r.done?"p":"t"),label:r.done?"Seguir":"Tema nuevo",title:tit(nx),sub:""}}
  const t=p.temas[0];   /* 5) todo hecho */
  return {t,href:temaHref(p,t,"t"),label:"Repasar desde el principio",title:tit(t),sub:""};
}
const pfData=s=>s.rehacer?` data-rehacer="${s.rehacer}"`:"";
function metaRing(n,goal,size){
  const r=26,c=2*Math.PI*r,f=Math.min(1,goal?n/goal:0);
  return `<svg class="goal-ring" viewBox="0 0 64 64" style="width:${size}px;height:${size}px" aria-hidden="true"><circle class="bg" cx="32" cy="32" r="${r}"/><circle class="fg" cx="32" cy="32" r="${r}" style="stroke-dasharray:${(c*f).toFixed(1)} ${c.toFixed(1)}"/></svg>`;
}
let pfMas=false;   // "Más para hoy" queda abierto al cambiar la meta diaria
function planHoy(p){
  const act=actividad(), goal=metaDiaria(), hoy=act.hoy, cumplida=hoy>=goal;
  const sd=seguirDestino(p), E=ensOf(p), de=desEstado(), ult=ultimoEnsayo(p);
  const items=[]; const chk='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
  const nRep=repCuenta(), SE=semEstado();
  items.push({ic:"play",t:"Desafío de hoy",s:de.hecho?"Hecho":"1 pregunta",href:L("desafio"),done:de.hecho});
  if(!SE.res) items.push({ic:"list",t:"Mini-ensayo semanal",s:SE.cur?"Sigue donde quedaste":`10 preguntas · ${SEM_MIN} min`,href:L("semanal")});
  if(E){const nE=E.ensayos.find(e=>!ensState(e).done), dias=ult?Math.floor((Date.now()-ult)/864e5):null;
    if(nE&&(ult===0||dias>=7)) items.push({ic:"list",t:ult===0?"Mide tu nivel":`Mide tu nivel (hace ${dias} días)`,s:`Ensayo ${nE.n}`,href:ensHref(nE)}) }
  return `<section class="plan-hoy" aria-labelledby="phH">
    <div class="ph-main">
      <div class="ph-top"><h2 id="phH">Tu plan de hoy</h2><div class="ph-goal${cumplida?" ok":""}" title="Preguntas de hoy">${metaRing(hoy,goal,34)}<p><b>${Math.min(hoy,goal)}<span>/${goal}</span></b><small>hoy</small></p></div></div>
      ${cumplida?`<p class="pf-cumplida">Hoy ya respondiste ${hoy}. Eso cuenta.</p>`:""}
      <a class="btn primary ph-big" href="${sd.href}"${pfData(sd)}><span><small>${sd.label}</small><b>${sd.title}</b>${sd.sub?`<em>${sd.sub}</em>`:""}</span>${ICON.play}</a>
      ${nRep&&!sd.rep?`<a class="btn ph-rep" href="${L("repaso")}">${ICON.rep}<span><b>Repasar (${nRep})</b><small>Lo que fallaste, justo antes de olvidarlo</small></span></a>`:""}
      <details class="pf-mas"${pfMas?" open":""}><summary>Más para hoy</summary>
        <ul class="ph-list">${items.map(it=>`<li><a class="ph-it${it.done?" done":""}" href="${it.href}"><span class="ph-ic" aria-hidden="true">${it.done?chk:ICON[it.ic]}</span><span class="ph-tx"><b>${it.t}</b><small>${it.s}</small></span><span class="ph-go" aria-hidden="true">${ICON.right}</span></a></li>`).join("")}</ul>
        <p class="pf-meta-h">Meta diaria</p>
        <div class="ph-chips" role="radiogroup" aria-label="Preguntas por día">${[5,10,15,20].map(n=>`<button type="button" class="ph-chip" role="radio" aria-checked="${n===goal}" data-meta-dia="${n}">${n} al día</button>`).join("")}</div><small class="ph-note">La meta y la racha se guardan solo en tu dispositivo.</small>
      </details>
    </div>
  </section>`;
}
/* El sendero: un campamento por eje y una estación por tema. Todo queda abierto; solo muestra por dónde vas. */
function senderoHTML(p){
  const nx=seguirDestino(p).t||continueTarget(p), ejes=p.ejes.filter(e=>p.temas.some(t=>t.eje===e.id)); let listos=0;
  const camps=ejes.map((e,i)=>`<section class="camp" style="--c:${ejeColor(p,e.id)};--i:${i}"><h3>${ICON.tent}<span>${e.name}</span></h3><ol>${p.temas.filter(t=>t.eje===e.id).map(t=>{
    const r=temaProgress(p,t), completo=r.done===r.n, dom=r.ok===r.n, sig=nx===t; if(completo) listos++;
    const est=dom?"dom":completo?"hecho":r.done?"curso":"porhacer";
    const txt=dom?"Completo":completo?"Por repasar":r.done?"En curso":sig?"Parte por acá":"Por hacer";
    return `<li class="est ${est}${sig?" sigue":""}"><a href="${temaHref(p,t,r.done?"p":"t")}"${sig?' aria-current="step"':""}><span class="est-m" style="--f:${r.n?Math.round(r.done/r.n*100):0}" aria-hidden="true">${completo?ICON.check:""}</span><span class="est-t">${sig?`<em>Sigue aquí</em>`:""}<b>${t.n}. ${t.name}</b><small>${txt}</small></span></a></li>`}).join("")}</ol></section>`).join("");
  return `<section class="sendero" aria-labelledby="sdH">
    <div class="sd-head"><h2 id="sdH">Tu sendero</h2><p>${listos?`${listos} de ${p.temas.length} temas subidos`:`${p.temas.length} temas, parte por el que quieras`}</p></div>
    <div class="sd-camps" style="--n:${ejes.length}">${camps}</div>
  </section>`;
}
function renderInicio(p){
  curTemaId=null; document.body.classList.add("en-inicio"); renderSide("inicio");
  document.getElementById("crumb").textContent=p.name;
  const d=daysLeft(), sd=seguirDestino(p);
  const legend=p.ejes.map(e=>`<span><i style="background:${ejeColor(p,e.id)}"></i>${e.name}</span>`).join("");
  const avAsk=session&&accountsOn()&&store.get(AV_OK,null)===null;
  document.getElementById("view").innerHTML=`
  ${avAsk?`<div class="av-banner" role="region" aria-label="Novedad"><p><b>Novedad:</b> ahora tu avance (respuestas, ensayos y puntajes) puede guardarse en tu cuenta, para no perderlo si cambias de celular o computador. La pizarra sigue quedando solo en tu dispositivo. Puedes borrarlo cuando quieras en <b>Mi cuenta</b>.</p><div class="doc-actions"><button class="btn primary" type="button" id="avYes">Guardar mi avance en la cuenta</button><button class="btn" type="button" id="avNo">Ahora no</button></div></div>`:""}
  ${ppSel(p,"pp2-m")}
  <section class="hero ini-hero">
    <header class="ini-head">
      <h1>${p.h1}</h1>
    </header>
    ${planHoy(p)}
    ${metaCardHTML(p)}
  </section>
  ${senderoHTML(p)}
  ${intensivaHTML(p,d)}
  ${resumenStrip(p)}

  <details class="block radar-d">
    <summary><span><b>Más datos: qué sale y cuánto</b></span></summary>
    <div class="panel pred-wrap"><table class="pred">
      <thead><tr><th></th><th>Tema</th><th>${p.invCol}</th><th>Estimación</th><th>Prioridad</th><th>Tu avance</th></tr></thead>
      <tbody>${p.priority.map((t,i)=>{const [cls,lbl]=LEVEL[t.level];const r=temaProgress(p,t);return `<tr>
        <td class="rank">${i+1}</td><td><a href="${temaHref(p,t,"t")}">${t.n}. ${t.name}</a></td>
        <td class="num">${t.inv===0?"—":t.inv}</td><td class="num">${meter(p,t.mid)} ${t.range}</td>
        <td><span class="chip ${cls}">${lbl}</span></td>
        <td class="prog${r.ok===r.n?" done":""}">${r.n?Math.round(r.ok/r.n*100):0}%</td></tr>`}).join("")}</tbody>
    </table></div>
    <div class="facts">${p.facts.map(([b,s])=>`<div class="fact"><b>${b}</b>${s}</div>`).join("")}</div>
    <p class="sub">"${p.invCol}" es lo que salió en la PAES de Invierno de esa fecha; la estimación para la próxima PAES es mía, basada en las pruebas oficiales.</p>
    <div class="panel">
      <h3>Preguntas por eje en pruebas reales</h3>
      <p class="note">${p.radar.note}</p>
      <div class="stack">${p.radar.rows.map(row=>{const tot=row.parts.reduce((a,x)=>a+x[1],0);return `<div class="stack-row"><div class="stack-label">${row.label}<small>${row.sub}</small></div>
        <div class="bar" role="img" aria-label="${row.label}: ${row.parts.map(([id,v])=>(p.ejes.find(e=>e.id===id)||{}).name+' '+v).join(', ')}">${row.parts.map(([id,v])=>`<span style="width:${(v/tot*100).toFixed(2)}%;background:${ejeColor(p,id)}">${v}</span>`).join("")}</div></div>`}).join("")}</div>
      <div class="legend">${legend}</div>
    </div>
    <div class="panel callout-new"><h3>Lo nuevo del temario</h3><p>${p.novedades}</p></div>
    <div class="twocol">
      <div class="panel"><h3>Formatos que se repiten</h3><ul class="styles">${p.formatos.map(([a,b])=>`<li><b>${a}</b>${b}</li>`).join("")}</ul></div>
      ${p.extra?`<div class="panel"><h3>${p.extra[0]}</h3><p style="font-size:.95rem">${p.extra[1]}</p></div>`:`<div class="panel"><h3>Cómo usar esta sección</h3><p style="font-size:.95rem">Cada tema tiene dos pestañas: en <b>Aprende</b> lees las partes con sus ejemplos; en <b>Practica</b> respondes de a una pregunta, de básicas a nivel PAES, con la pizarra al lado.</p></div>`}
    </div>
    <section class="closing">
      <h3>Plan para las últimas semanas</h3>
      <ul>${p.plan.map(([a,b])=>`<li><b>${a}:</b> ${b}</li>`).join("")}</ul>
    </section>
    ${ensayosList(p,"Ensayos oficiales DEMRE para descargar")}
    <p class="sources" style="margin-top:14px;max-width:820px">Fuentes: temarios oficiales y pruebas publicadas por el DEMRE. Las preguntas y textos de este cuaderno son originales, al estilo PAES.</p>
  </details>`;
  if(avAsk){document.getElementById("avYes").onclick=()=>{store.set(AV_OK,true);document.querySelector(".av-banner").remove();syncNow(true)};
    document.getElementById("avNo").onclick=()=>{store.set(AV_OK,"no");document.querySelector(".av-banner").remove()}}
  appbar([
    {icon:"swap",label:"Prueba",id:"abPrueba",onclick:()=>openSheet("pruebas")},
    {icon:"list",label:"Temas",id:"abTemas",onclick:()=>openSheet("temas")},
    {icon:"play",label:"Seguir",href:sd.href,primary:true}
  ]);
  if(sd.rehacer){const a=document.querySelector("#appbar a.primary"); if(a) a.dataset.rehacer=sd.rehacer}
  updateScore();
}



/* ======================= CREA TU ENSAYO (Pase Pro) ======================= */
/* Arma un ensayo nuevo con el banco de preguntas de la prueba: temas, dificultad y cantidad a elección.
   Los ensayos creados se guardan en este dispositivo ("paes:mis-ensayos"): solo la lista de preguntas. */
const MINE_KEY="paes:mis-ensayos", LVLN={0:"Todas",1:"Básico",2:"Intermedio",3:"Nivel PAES"};
const _pool={};
/* banco de práctica + preguntas de los ensayos completos de esa prueba (sin repetir) */
function crearPool(pid){
  if(_pool[pid]) return _pool[pid];
  const out=bankPool(pid,"X",false), seen=new Set(out.map(q=>q.p)), P=PBY[pid], temas=new Set(P.temas.map(t=>t.id));
  ((ENS[pid]||{}).ensayos||[]).forEach(e=>e.qs.forEach((q,i)=>{if((q.tp||pid)!==pid||!temas.has(q.t)||seen.has(q.p)) return; seen.add(q.p);
    out.push(Object.assign({},q,{tp:pid,key:e.id+"#"+i,lvl:q.lvl||3}))}));
  ((window.GEN_POOL||{})[pid]||[]).forEach((q,i)=>{if(!temas.has(q.t)||seen.has(q.p)) return; seen.add(q.p);
    out.push(Object.assign({},q,{tp:pid,c:0,key:"g:"+pid+":"+i,lvl:q.lvl||2}))});
  return _pool[pid]=out;
}
/* Revisa una pregunta que llegó de la IA: solo se aceptan las etiquetas de formato que arma nuestro servidor. */
const IA_TAG=/^<\/?(b|i|sup|sub|br|summary)>$|^<details class="texto" open>$|^<\/details>$|^<div class="tx">$|^<\/div>$/;
const iaSegura=s=>typeof s==="string"&&s.length<=4000&&(s.match(/<[^>]*>/g)||[]).every(t=>IA_TAG.test(t));
function iaQOk(q){return q&&typeof q==="object"&&typeof q.t==="string"&&iaSegura(q.p)&&Array.isArray(q.o)&&q.o.length===4&&q.o.every(iaSegura)&&iaSegura(q.ex||"")}
function getMine(){const a=store.get(MINE_KEY,[]);return Array.isArray(a)?a.filter(x=>x&&PBY[x.pid]&&Number.isInteger(x.k)&&x.k>0&&x.k<100&&Number.isFinite(x.min)&&x.min>0&&x.min<=300
  &&((Array.isArray(x.keys)&&x.keys.length&&x.keys.length<=80&&x.keys.every(k=>typeof k==="string"))||(Array.isArray(x.qs)&&x.qs.length&&x.qs.length<=40&&x.qs.every(iaQOk)))):[]}
const _custom={};
function customFind(eid){
  const m=eid.match(/^([a-z0-9]+)x-(\d{1,2})$/); if(!m||!PBY[m[1]]) return null;
  const pid=m[1], k=+m[2], d=getMine().find(x=>x.pid===pid&&x.k===k); if(!d) return null;
  const sig=pid+"|"+k+"|"+d.c; if(_custom[eid]&&_custom[eid].sig===sig) return _custom[eid].f;
  const P=PBY[pid], byKey={}; crearPool(pid).forEach(q=>byKey[q.key]=q);
  const ejeDe={}; P.temas.forEach(t=>ejeDe[t.id]=t.eje);
  const base=d.qs?d.qs.map((q,i)=>({t:P.temas.some(x=>x.id===q.t)?q.t:P.temas[0].id,tp:pid,p:q.p,o:q.o,c:0,ex:q.ex||"",key:`ia${k}-${i}`,lvl:q.lvl||2,ia:true})):d.keys.map(x=>byKey[x]).filter(Boolean);
  const qs=base.map(q=>Object.assign({},q,{g:ejeDe[q.t]||P.ejes[0].id})); if(!qs.length) return null;
  const e={id:eid,n:k,qs,piloto:[],custom:true,titulo:d.titulo};
  const E={conv:null,minutos:d.min,groups:P.ejes.map(x=>({id:x.id,name:x.name})),ensayos:[e],desc:"",custom:true};
  const f={p:P,E,e}; _custom[eid]={sig,f}; return f;
}
function customListHTML(p){
  const mine=getMine().filter(x=>x.pid===p.id).sort((a,b)=>b.c-a.c); if(!mine.length) return "";
  return `<section class="block"><p class="eyebrow">Creados por ti</p><h2>Tus ensayos a medida</h2>
    <div class="ens-list">${mine.map(d=>{const f=customFind(`${p.id}x-${d.k}`);return f?ensCardHTML(f.E,f.e).replace(`<b>Ensayo ${d.k}`,`<b>${esc(d.titulo)}`):""}).join("")}</div></section>`;
}
const IA_ON=(window.PAES_CONFIG||{}).ensayosIA==="si";   /* encender también IA_ACTIVA="si" en Cloudflare */
let crearSel=null;
function renderCrear(p){
  curTemaId=null; renderSide("ensayos");
  document.getElementById("crumb").textContent="Crea tu ensayo"; document.title=`Crea tu ensayo · ${p.short}`;
  const pool=crearPool(p.id), E=ensOf(p), segQ=E?Math.round(E.minutos*60/E.ensayos[0].qs.length):120;
  if(!crearSel||crearSel.pid!==p.id) crearSel={pid:p.id,temas:new Set(p.temas.filter(t=>pool.some(q=>q.t===t.id)).map(t=>t.id)),lvl:IA_ON?3:0,n:20,src:(crearSel&&crearSel.src)||"banco"};
  const S=crearSel;
  const avail=()=>pool.filter(q=>S.temas.has(q.t)&&(!S.lvl||(q.lvl||3)===S.lvl)).length;
  const draw=()=>{
    const ia=IA_ON; if(ia&&![5,10,20,30,45,65].includes(S.n)) S.n=10;
    const a=ia?99:avail(), n=ia?S.n:Math.min(S.n,a), min=Math.max(5,Math.round(n*segQ/60/5)*5);
    document.getElementById("view").innerHTML=`
    <section class="hero crear-hero"><p class="hero-kicker">Pase Pro gratis si te registras antes del 31 de enero</p><h1>Crea tu <em>ensayo</em></h1>
      <p class="hero-lead">Elige la prueba, los temas, la dificultad y cuántas preguntas quieres. Se arma al tiro, con cronómetro y corrección al final. Sin límites: crea todos los que quieras.</p></section>
    <div class="crear">
      <div class="cr-step"><h3><span>1</span> Prueba</h3><div class="cr-pills">${PRUEBAS.filter(x=>crearPool(x.id).length).map(x=>`<a class="cr-pill${x===p?" on":""}" href="${L(x.id+"-crear")}">${P_IC[x.id]||""} ${x.short}</a>`).join("")}</div></div>
      <div class="cr-step"><h3><span>2</span> Temas <button class="btn cr-mini" type="button" id="crAll">Todos</button><button class="btn cr-mini" type="button" id="crNone">Ninguno</button></h3>
        ${p.ejes.map(e=>{const ts=p.temas.filter(t=>t.eje===e.id&&pool.some(q=>q.t===t.id)); if(!ts.length) return "";
          return `<p class="cr-eje"><i style="background:${ejeColor(p,e.id)}"></i>${e.name}</p><div class="cr-temas">${ts.map(t=>{const c=pool.filter(q=>q.t===t.id).length;
            return `<label class="cr-tema${S.temas.has(t.id)?" on":""}"><input type="checkbox" data-t="${t.id}"${S.temas.has(t.id)?" checked":""}><span>${t.n}. ${esc(t.name)}</span></label>`}).join("")}</div>`}).join("")}</div>
      <div class="cr-step"><h3><span>3</span> Cantidad de preguntas</h3><div class="cr-pills">${[5,10,20,30,45,65].map(x=>`<button class="cr-pill${S.n===x?" on":""}" type="button" data-n="${x}"${!ia&&x>a&&x>10?" disabled":""}>${x}</button>`).join("")}</div>
        <p class="cr-note">${ia?"La IA escribe preguntas nuevas de los temas que elegiste y otra IA las revisa antes de dártelas. Tarda unos 20 segundos (hasta 1 minuto con 45 o 65 preguntas). Máximo 10 ensayos con IA al día.":a?(a>=S.n?"Cada ensayo sale distinto: se arma al azar con los temas que marcaste y primero usa las preguntas que aún no has visto.":"Con lo que elegiste alcanzan pocas preguntas: marca más temas u otra dificultad para ensayos más largos."):"No hay preguntas con esa combinación: elige más temas u otra dificultad."}</p></div>
      <div class="cr-go"><div><b>${n} preguntas</b><span>${ICON.clock} ${min} min · como en la PAES, ~${String(Math.round(segQ/6)/10).replace(".",",")} min por pregunta</span></div>
        <button class="btn primary lp-big" type="button" id="crGo"${n&&S.temas.size&&!(ia&&accountsOn()&&!session)?"":" disabled"}>Generar ensayo</button></div>
    </div>
    ${customListHTML(p)}`;
    document.querySelectorAll("[data-t]").forEach(c=>c.onchange=()=>{c.checked?S.temas.add(c.dataset.t):S.temas.delete(c.dataset.t);draw()});
    document.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>{S.n=+b.dataset.n;draw()});
    document.getElementById("crAll").onclick=()=>{p.temas.forEach(t=>{if(pool.some(q=>q.t===t.id)) S.temas.add(t.id)});draw()};
    document.getElementById("crNone").onclick=()=>{S.temas.clear();draw()};
    document.getElementById("crGo").onclick=()=>{
      if(ia){generarIA(p,S,n,min);return}
      /* prefiere preguntas que no has visto en tus otros ensayos creados */
      const seen=new Set(); getMine().filter(x=>x.pid===p.id).forEach(x=>x.keys.forEach(k=>seen.add(k)));
      const cand=pool.filter(q=>S.temas.has(q.t)&&(!S.lvl||(q.lvl||3)===S.lvl));
      const mix=arr=>{for(let j=arr.length-1;j>0;j--){const r=Math.floor(Math.random()*(j+1));[arr[j],arr[r]]=[arr[r],arr[j]]}return arr};
      const order=[...mix(cand.filter(q=>!seen.has(q.key))),...mix(cand.filter(q=>seen.has(q.key)))];
      const pick=[], usedM=new Set();
      order.forEach(q=>{if(pick.length<n&&!usedM.has(moldeOf(q))){usedM.add(moldeOf(q));pick.push(q)}});
      order.forEach(q=>{if(pick.length<n&&!pick.includes(q)) pick.push(q)});
      const ord=p.ejes.map(x=>x.id), ejeDe={}; p.temas.forEach(t=>ejeDe[t.id]=t.eje);
      pick.sort((x,y)=>ord.indexOf(ejeDe[x.t])-ord.indexOf(ejeDe[y.t]));
      const mine=getMine(), used=new Set(mine.filter(x=>x.pid===p.id).map(x=>x.k));
      let k=1; while(used.has(k)&&k<99) k++;
      if(used.has(k)){const old=mine.filter(x=>x.pid===p.id).sort((a,b)=>a.c-b.c)[0]; k=old.k; mine.splice(mine.indexOf(old),1); try{localStorage.removeItem(ensKey({id:`${p.id}x-${k}`}))}catch(e){}}
      const temasTxt=S.temas.size===p.temas.length?"todos los temas":`${S.temas.size} tema${S.temas.size>1?"s":""}`;
      mine.push({pid:p.id,k,keys:pick.map(q=>q.key),min,c:Date.now(),titulo:`Mi ensayo ${k} · ${n} preguntas, ${temasTxt}${S.lvl?", "+LVLN[S.lvl].toLowerCase():""}`});
      store.set(MINE_KEY,mine);
      /* pantalla de carga corta (logo + "Generando ensayo…") antes de abrirlo */
      const ld=iaLoading(true,n), tm=setTimeout(()=>{iaLoading(false);navTo(`#ens-${p.id}x-${k}`)},1300);
      ld.querySelector("#iaCancel").onclick=()=>{clearTimeout(tm);iaLoading(false);draw()};
    };
  };
  draw();
  appbar([{icon:"home",label:"Ensayos",href:ensHomeHref(p)},{icon:"play",label:"Crear",id:"abCrear",primary:true,onclick:()=>document.getElementById("crGo").click()}]);
  updateScore();
}

/* ---------- Ensayo nuevo con IA: lo pide al servidor del sitio y muestra una pantalla de carga ---------- */
const IA_ERR={ia_cupo:"La IA está muy pedida en este momento. Inténtalo en un rato; mientras, puedes armar un ensayo con el banco del sitio.",sesion:"Tu sesión venció. Vuelve a iniciar sesión para generar con IA.",limite_dia:"Hoy se alcanzó el máximo de ensayos con IA del sitio. Prueba mañana; mientras, el banco del sitio no tiene límites.",
  no_configurado:"La generación con IA todavía no está activada en el sitio. Mientras, usa el banco del sitio.",ia_fallo:"La IA no logró armar preguntas que pasaran la revisión. Inténtalo de nuevo.",
  red:"No hay conexión. Revisa tu internet e inténtalo de nuevo.",datos:"No se pudo generar con esa combinación. Prueba con otros temas.",servidor:"No se pudo generar el ensayo. Inténtalo de nuevo en un rato."};
function iaLoading(on,n){
  let el=document.getElementById("iaLoad");
  if(!on){if(el){clearInterval(el._t);el.remove()} document.body.classList.remove("locked");return}
  el=document.createElement("div"); el.id="iaLoad"; el.className="ia-load"; el.setAttribute("role","alertdialog"); el.setAttribute("aria-live","polite");
  el.innerHTML=`<div class="ia-box"><div class="ia-logo brand" aria-hidden="true"><span class="b-dale">dale</span><span class="b-paes">PAES</span><span class="b-x">!</span></div>
    <h3 class="ia-gen">Generando ensayo<span class="ia-dots"><i>.</i><i>.</i><i>.</i></span></h3>
    <div class="ia-bar"><i></i></div><button class="btn" type="button" id="iaCancel">Cancelar</button></div>`;
  document.body.appendChild(el); document.body.classList.add("locked");
  return el;
}
async function generarIA(p,S,n,min){
  if(!session){openSheet("cuenta");return}
  const ctl=new AbortController(), el=iaLoading(true,n); let cancel=false;
  el.querySelector("#iaCancel").onclick=()=>{cancel=true;ctl.abort()};
  const timer=setTimeout(()=>ctl.abort(),150000);
  let r;
  try{
    const res=await fetch("/api/ia/ensayo",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",cache:"no-store",signal:ctl.signal,
      body:JSON.stringify({token:session.token,pid:p.id,temas:[...S.temas],lvl:S.lvl,n})});
    r=await res.json().catch(()=>({ok:false,error:"servidor"}));
  }catch(e){r={ok:false,error:cancel?"cancelado":"red"}}
  finally{clearTimeout(timer); iaLoading(false)}
  if(cancel) return;
  if(!r||r.ok!==true){
    if(r&&r.error==="sesion") setSession(null);
    const msg=r&&r.error==="limite_cuenta"?`Hoy ya generaste ${r.limite||10} ensayos con IA, el máximo diario. Mañana puedes generar más; mientras, el banco del sitio no tiene límites.`:(IA_ERR[r&&r.error]||IA_ERR.servidor);
    const note=document.querySelector(".cr-note"); if(note){note.innerHTML=`<b class="cr-err">${esc(msg)}</b>`; note.scrollIntoView({block:"center",behavior:"smooth"})} return;
  }
  const qs=(Array.isArray(r.qs)?r.qs:[]).filter(iaQOk).slice(0,40);
  if(!qs.length){const note=document.querySelector(".cr-note"); if(note) note.innerHTML=`<b class="cr-err">${IA_ERR.ia_fallo}</b>`; return}
  const mine=getMine(), used=new Set(mine.filter(x=>x.pid===p.id).map(x=>x.k)); let k=1; while(used.has(k)&&k<99) k++;
  if(used.has(k)){const old=mine.filter(x=>x.pid===p.id).sort((a,b)=>a.c-b.c)[0]; k=old.k; mine.splice(mine.indexOf(old),1); try{localStorage.removeItem(ensKey({id:`${p.id}x-${k}`}))}catch(e){}}
  const temasTxt=S.temas.size===p.temas.length?"todos los temas":`${S.temas.size} tema${S.temas.size>1?"s":""}`;
  mine.push({pid:p.id,k,qs,min:Math.max(5,Math.round(qs.length*min/n/5)*5),c:Date.now(),titulo:`Ensayo ${k} · ${qs.length} preguntas, ${temasTxt}`});
  store.set(MINE_KEY,mine);
      /* pantalla de carga corta (logo + "Generando ensayo…") antes de abrirlo */
      const ld=iaLoading(true,n), tm=setTimeout(()=>{iaLoading(false);navTo(`#ens-${p.id}x-${k}`)},1300);
      ld.querySelector("#iaCancel").onclick=()=>{clearTimeout(tm);iaLoading(false);draw()};
}
/* ======================= PORTADA (página principal del sitio) ======================= */
/* Se muestra a quien entra por primera vez (sin prueba elegida) y en #portada.
   Todo lo que dice es real: las cifras se calculan con el contenido del sitio. */
const P_COL={cl:"#ff8fa3",m1:"#8fb4ff",m2:"#b9a3ff",bio:"#7fe3a8",fis:"#ffb07a",qui:"#7fdbe8",his:"#ff9ccf"};
const P_IC={
  cl:sv('<path d="M12 7C10 5.300 7 4.800 4 5.500v12.800c3-.500 6 0 8 1.700 2-1.700 5-2.200 8-1.700V5.500c-3-.700-6-.200-8 1.500zM12 7v13"/>'),
  m1:sv('<path d="M4 4v16h16M7 16c3 0 3.500-9 6.500-9s2.500 6 6 6"/>'),
  m2:sv('<path d="M4 4v16h16zM8 16h4.500L8 11.500z"/>'),
  bio:sv('<path d="M5 19C5 10 10.500 5 20 5c0 9.500-5 14-13 14zM5 19c2.500-4.500 5.500-7 9.500-9"/>'),
  fis:sv('<circle cx="12" cy="12" r="1.800"/><ellipse cx="12" cy="12" rx="9.500" ry="3.800" transform="rotate(35 12 12)"/><ellipse cx="12" cy="12" rx="9.500" ry="3.800" transform="rotate(-35 12 12)"/>'),
  qui:sv('<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.800 3h10.400a2 2 0 0 0 1.800-3l-5-9V3M7.500 15h9"/>'),
  his:sv('<path d="M3 9l9-5 9 5zM6 9v9M10 9v9M14 9v9M18 9v9M3 20h18"/>')};
let _stats=null;
function siteStats(){
  if(_stats) return _stats;
  const set=new Set(); let practica=0;
  PRUEBAS.forEach(p=>p.temas.forEach(t=>t.qs.forEach(q=>{practica++;set.add(q.p)})));
  let ensayos=0; Object.keys(ENS).forEach(k=>(ENS[k].ensayos||[]).forEach(e=>{ensayos++;e.qs.forEach(q=>set.add(q.p))}));
  return _stats={practica,ensayos,total:set.size,pruebas:PRUEBAS.length,temas:PRUEBAS.reduce((a,p)=>a+p.temas.length,0)};
}
const fmtMil=n=>n>=1000?(Math.floor(n/100)*100).toLocaleString("es-CL"):String(n);
/* Pregunta de prueba: elige preguntas básicas al azar de cualquier prueba (no se guardan) */
let demo={ids:[],k:0,ans:null};
function demoPick(){
  const pool=Object.keys(QS).filter(id=>{const x=QS[id];return x.q.lvl===1&&!x.t.textos&&x.q.p.length<260&&x.q.o.every(o=>String(o).length<70)});
  for(let j=pool.length-1;j>0;j--){const r=Math.floor(Math.random()*(j+1));[pool[j],pool[r]]=[pool[r],pool[j]]}
  demo={ids:pool.slice(0,5),k:0,ans:null};
}
function demoHTML(){
  if(!demo.ids.length) demoPick();
  const id=demo.ids[demo.k], {p,t,q,correct,order}=QS[id], a=demo.ans;
  return `<div class="dq-top"><span class="dq-badge">${P_IC[p.id]||""} ${p.short} · ${esc(t.name)}</span><span class="dq-n">${demo.k+1} de ${demo.ids.length}</span></div>
    <div class="dq-p">${wrapTables(q.p)}</div>
    <div class="dq-opts">${order.map((oi,pos)=>{let c="";if(a!==null){c=oi===correct?" right":(oi===a?" wrong":" dim")}
      return `<button class="opt${c}" type="button" data-doi="${oi}"${a!==null?" disabled":""}><span class="L">${LETTERS[pos]}</span><span>${q.o[oi]}</span></button>`}).join("")}</div>
    ${a!==null?`<div class="feedback ${a===correct?"ok":"no"}"><span class="verdict">${a===correct?"¡Correcta!":`Casi. La respuesta es la ${LETTERS[order.indexOf(correct)]}.`}</span><span>${q.ex}</span></div>
      <div class="dq-act">${demo.k<demo.ids.length-1?`<button class="btn primary" type="button" id="dqNext">Otra pregunta</button>`:`<a class="btn primary" href="${homeHref(p)}">Seguir practicando ${p.short}</a>`}<a class="btn" href="${temaHref(p,t,"t")}">Ver la lección</a></div>`
    :`<p class="dq-hint">Toca una alternativa: te corregimos al tiro y te explicamos por qué.</p>`}`;
}
function demoBind(){
  const box=document.getElementById("demoQ"); if(!box) return;
  box.innerHTML=demoHTML();
  box.querySelectorAll("[data-doi]").forEach(b=>b.onclick=()=>{demo.ans=+b.dataset.doi;demoBind()});
  const nx=document.getElementById("dqNext"); if(nx) nx.onclick=()=>{demo.k++;demo.ans=null;demoBind()};
}
/* ======================= PORTADA: la cordillera al atardecer =======================
   El paisaje es SVG propio (sin imágenes que descargar). Capas con parallax muy leve y nubes lentas: solo se anima transform y opacity,
   se pausa fuera de pantalla o con la pestaña oculta, y queda quieto con "reducir movimiento". */
function escenaHTML(d){
  const est=[[90,40,1.4],[180,110,1],[255,30,1.1],[340,86,1.5],[430,24,1],[505,134,1],[585,58,1.3],[665,16,1],[742,96,1.1],[828,44,1.5],[905,128,1],[975,22,1.1],[1060,80,1.3],[1135,38,1],[1215,116,1.4],[1290,54,1],[1375,100,1.2],[388,160,.9],[790,162,.9],[1170,176,.9]];
  return `<div class="esc">
    <svg aria-hidden="true" class="esc-estrellas" viewBox="0 0 1440 220" preserveAspectRatio="xMidYMin slice">${est.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</svg>
    <i class="esc-nube n1" aria-hidden="true"></i><i class="esc-nube n2" aria-hidden="true"></i>
    <div class="sol-capa" data-par="0.22"><p class="sol">${d>0?`<b>${d}</b><span>días para la PAES</span>`:`<span>PAES a fines de noviembre</span>`}</p></div>
    <div class="esc-capa" aria-hidden="true" data-par="0.13"><svg viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice">
      <path fill="#7b5282" d="M0 196L90 118 150 158 230 78 296 152C326 186 360 194 400 194S470 188 505 150L560 92 640 140 700 112 760 170C790 198 826 204 866 204S942 192 975 152L1040 72 1120 138 1200 100 1300 170 1440 118V320H0z"/>
      <path fill="#f6dcd8" opacity=".78" d="M205 104L230 78 257 106 245 100 233 112 221 101zM536 118L560 92 589 118 575 113 563 124 550 114zM1019 98L1040 72 1069 100 1055 95 1043 107 1031 96zM68 137L90 118 112 135 100 132 90 143 80 134zM1180 116L1200 100 1224 118 1212 114 1201 124 1192 114z"/></svg></div>
    <div class="esc-capa" aria-hidden="true" data-par="0.08"><svg viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice">
      <path fill="#553b70" d="M0 244C80 206 140 196 220 226S340 262 420 244C520 206 600 186 690 222S830 250 900 238C1000 196 1080 184 1160 216S1340 214 1440 198V320H0z"/></svg></div>
    <div class="esc-capa" aria-hidden="true" data-par="0.03"><svg viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice">
      <path fill="#33264f" d="M0 290C140 262 240 258 340 280S470 290 530 272C570 258 600 232 640 232S760 296 880 292 1080 268 1200 290 1380 270 1440 262V320H0z"/>
      <path class="esc-huella" d="M452 322C530 308 488 290 556 281S566 262 608 252 628 238 640 233"/>
      <path class="esc-mastil" d="M640 232V199"/><path class="esc-bandera" d="M641 200L666 207 641 215z"/>
      <g class="esc-araucaria"><path d="M316 283L317 243H319L320 283zM294 254Q306 237 318 238Q330 237 342 254Q330 246 318 248Q306 246 294 254zM303 240Q310 227 318 228Q326 227 333 240Q325 234 318 236Q311 234 303 240zM354.6 289.4L355.3 262.2H356.7L357.4 289.4zM339.7 269.6Q347.8 258.1 356 258.8Q364.2 258.1 372.3 269.6Q364.2 264.2 356 265.6Q347.8 264.2 339.7 269.6zM345.8 260.1Q350.6 251.3 356 252Q361.4 251.3 366.2 260.1Q360.8 256 356 257.4Q351.2 256 345.8 260.1zM1238.3 293.7L1239.1 259.3H1240.9L1241.7 293.7zM1219.4 268.8Q1229.7 254.2 1240 255Q1250.3 254.2 1260.6 268.8Q1250.3 261.9 1240 263.6Q1229.7 261.9 1219.4 268.8zM1227.1 256.7Q1233.1 245.6 1240 246.4Q1246.9 245.6 1252.9 256.7Q1246 251.6 1240 253.3Q1234 251.6 1227.1 256.7z"/></g></svg></div>
    <div class="esc-suelo"></div>
  </div>`;
}
let escParar=null;
function escenaIniciar(){
  if(escParar) escParar();
  const hero=document.querySelector(".lp-hero"); if(!hero) return;
  const capas=[...hero.querySelectorAll("[data-par]")];
  let visto=true, raf=0;
  const pintar=()=>{raf=0; const y=Math.min(window.scrollY,500); capas.forEach(c=>c.style.transform=y?`translate3d(0,${(y*c.dataset.par).toFixed(1)}px,0)`:"")};
  const bajar=()=>{if(visto&&!raf) raf=requestAnimationFrame(pintar)};
  const pausa=()=>hero.classList.toggle("quieta",!visto||document.hidden);
  const io="IntersectionObserver" in window?new IntersectionObserver(es=>{visto=es[0].isIntersecting;pausa()}):null; if(io) io.observe(hero);
  document.addEventListener("visibilitychange",pausa);
  if(!matchMedia("(prefers-reduced-motion:reduce)").matches) window.addEventListener("scroll",bajar,{passive:true});
  escParar=()=>{if(io) io.disconnect(); document.removeEventListener("visibilitychange",pausa); window.removeEventListener("scroll",bajar); escParar=null};
}
/* Siete cerros: cada prueba tiene su silueta y su color. El sendero marcado muestra el avance real de la persona. */
const CERROS={
  cl:["M0 96V74C22 64 42 70 60 48S84 24 94 24s24 24 40 36 20 6 26 8V96z",[[18,87],[46,80],[36,70],[64,56],[60,45],[82,34],[94,24]]],
  m1:["M0 96V80L34 56 46 64 86 18 106 46 120 38 160 76V96z",[[28,87],[60,76],[52,64],[76,50],[70,40],[86,18]]],
  m2:["M0 96V76L40 36 62 56 102 14 160 82V96z",[[30,87],[66,74],[58,62],[86,48],[82,36],[102,14]]],
  bio:["M0 96V84C32 82 46 34 82 32S128 76 160 82V96z",[[26,87],[62,80],[46,70],[76,56],[64,44],[82,32]]],
  fis:["M0 96V84C32 78 54 54 68 26L76 31 84 23 92 31 98 27C110 54 130 78 160 84V96z",[[28,87],[64,78],[52,68],[76,54],[70,42],[84,23]]],
  qui:["M0 96V78L30 70 54 34H88L100 46 114 40 142 74 160 78V96z",[[30,87],[58,78],[44,66],[68,54],[60,44],[74,34]]],
  his:["M0 96V68L24 54 40 62 60 44 76 52 112 16 134 42 148 38 160 46V96z",[[36,87],[76,74],[66,62],[96,48],[90,36],[112,16]]]
};
function cerroSVG(id,f){
  const [d,t]=CERROS[id]||CERROS.m1, seg=[]; let tot=0;
  for(let i=1;i<t.length;i++){const l=Math.hypot(t[i][0]-t[i-1][0],t[i][1]-t[i-1][1]); seg.push(l); tot+=l}
  let resto=tot*Math.max(0,Math.min(1,f)), hecho=[t[0]], pos=t[0];
  for(let i=0;i<seg.length&&resto>0;i++){const k=Math.min(1,resto/seg[i]); pos=[t[i][0]+(t[i+1][0]-t[i][0])*k,t[i][1]+(t[i+1][1]-t[i][1])*k]; hecho.push(pos); resto-=seg[i]}
  const pts=a=>a.map(x=>x.map(n=>n.toFixed(1)).join(",")).join(" "), c=t[t.length-1];
  return `<svg viewBox="0 0 160 96" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path class="co-cerro" d="${d}"/><polyline class="co-ruta" points="${pts(t)}"/>
    ${f>0?`<polyline class="co-hecho" points="${pts(hecho)}"/>`:""}<path class="co-mastil" d="M${c[0]} ${c[1]}v-13"/><path class="co-bandera${f>=1?" si":""}" d="M${c[0]} ${c[1]-13}l11 3.500-11 3.500z"/><circle class="co-yo" cx="${pos[0].toFixed(1)}" cy="${pos[1].toFixed(1)}" r="4.500"/></svg>`;
}
function renderPortada(){
  document.body.classList.add("landing","portada"); curTemaId=null;
  document.getElementById("crumb").textContent="Inicio"; document.title=`${SITE.name} · Preu online gratis para la PAES`;
  const d=daysLeft();
  const SN={cl:"Lectora",m1:"Matemática 1",m2:"Matemática 2",bio:"Biología",fis:"Física",qui:"Química",his:"Historia"};
  const cerros=PRUEBAS.map(p=>{const r=pruebaProgress(p),f=r.n?r.done/r.n:0,pct=r.done?Math.max(1,Math.round(f*100)):0;
    return `<a class="cerro" style="--pc:${P_COL[p.id]||"var(--accent)"}" href="${homeHref(p)}" title="${esc(p.name)}"><span class="cerro-t"><span class="cerro-ic">${P_IC[p.id]||ICON.book}</span><span><b>${esc(p.short)}</b><small>${esc(SN[p.id]||p.name)}</small></span></span>${cerroSVG(p.id,f)}<span class="cerro-p">${pct?`Llevas ${pct}%`:"Por subir"}</span></a>`}).join("");
  const aq=typeof aquiGet==="function"?aquiGet():null, sd=pruebaProgress(CUR).done>0||(aq&&aq.pid===CUR.id)?seguirDestino(CUR):null;
  const cta=sd?`<a class="btn primary lp-big" href="${sd.href}"${pfData(sd)}>Seguir: ${sd.title}</a>`:`<a class="btn primary lp-big" href="#pruebas">Elegir mi prueba</a>`;
  document.getElementById("view").innerHTML=`
  <section class="lp-hero">
    ${escenaHTML(d)}
    <div class="lp-copy">
      <h1>Un tramo cada día hasta la PAES</h1>
      <p class="lp-lead">Lecciones, práctica y ensayos con reloj para la PAES 2027. Gratis.</p>
      <div class="lp-cta">${cta}<a class="lp-link" href="#demo">Probar una pregunta</a></div>
    </div>
    <div class="lp-cielo" aria-hidden="true"></div>
    <div class="lp-demo" id="demo"><h2 class="lp-demo-t">Prueba una ahora, sin registrarte</h2><div id="demoQ" class="dq"></div></div>
  </section>
  <div class="lp-wrap">
  ${promoHTML()}
  <section class="lp-block" id="pruebas">
    <h2>Elige tu prueba</h2>
    <p class="lp-sub">Cada prueba es un cerro. El sendero marca cuánto llevas subido.</p>
    <div class="cerros">${cerros}<div class="lp-mas"><a href="${L(CUR.id+"-crear")}">${ICON.plus}<span>Crea tu ensayo</span></a><a href="${L("meta")}">${ICON.goal}<span>Mi meta</span></a></div></div>
  </section>
  <section class="lp-block" id="como">
    <h2>Cómo se sube</h2>
    <ol class="lp-flow"><li><b>Lee una lección corta</b><span>Con ejemplos, de lo básico a nivel PAES.</span></li><li><b>Practica y corrige al tiro</b><span>Cada respuesta viene explicada.</span></li><li><b>Mide tu avance con ensayos</b><span>Con reloj, como el día de la prueba.</span></li></ol>
  </section>
  <div class="lp-dos">${planesHTML()}
  <section class="lp-block" id="dudas">
    <h2>Dudas</h2>
    <div class="lp-faq">
      <details><summary>¿De verdad es gratis?</summary><p>Sí. Lecciones, preguntas y ensayos, sin límites. El Pase Pro costará $5.990 (pago único), pero si creas tu cuenta antes del 31 de enero lo tienes gratis.</p></details>
      <details><summary>¿Necesito una cuenta?</summary><p>${mustAccount()?"Sí, gratis: solo nombre, correo y contraseña. Así sigues tu avance en el celular y el computador.":"No. Tu avance queda en tu dispositivo. Con una cuenta gratis lo sigues en el celular y el computador."}</p></details>
      <details><summary>¿Son preguntas oficiales?</summary><p>No: son originales, al estilo PAES. Las pruebas oficiales están en el sitio del DEMRE.</p></details>
      <details><summary>Falta mucho, ¿me sirve empezar ya?</summary><p>Sí. Parte por los temas que más salen, haz un ensayo cada 1 o 2 semanas y, cerca de la prueba, uno cada 2 o 3 días.</p></details>
      <details id="nosotros"><summary>¿Quiénes somos?</summary><p>${esc(SITE.name)} es un proyecto independiente y gratuito, hecho en Chile. Pedimos solo nombre, correo y contraseña, no guardamos tu IP y no hay anuncios sobre el contenido. <a href="${L("privacidad")}">Ver la política</a>.${validContact()?` ¿Ideas o errores? ${contactHTML()}.`:""}</p></details>
    </div>
  </section></div>
  </div>`;
  demoBind(); escenaIniciar();
  appbar([
    {icon:"swap",label:"Pruebas",id:"abPrueba",onclick:()=>openSheet("pruebas")},
    {icon:"play",label:"Empezar",href:homeHref(CUR),primary:true}
  ]);
  updateScore();
}
/* Planes: Gratis = lo que el sitio ya tiene. Pro: $5.990 pago único, gratis para quien se registre antes del 31 de enero de 2027. */
function planesHTML(){
  const S=siteStats();
  const gratis=[`Lecciones de las ${S.pruebas} pruebas`,"Preguntas explicadas paso a paso",`${S.ensayos} ensayos con reloj`];
  const pro=[`<a href="${L(CUR.id+"-crear")}">Ensayos a tu medida</a>`,`<a href="${L("meta")}">Puntaje para tu carrera</a>`,`<a href="${L("meta")}">Plan diario según tu carrera</a>`];
  return `<section class="lp-block" id="planes">
    <h2>Planes</h2>
    <div class="lp-plans">
      <div class="plan"><p class="plan-k">Gratis</p><p class="plan-price"><b>$0</b><span>para siempre</span></p>
        <ul>${gratis.map(x=>`<li>${x}</li>`).join("")}</ul>
        <a class="btn wide" href="#pruebas">Abrir mi cuaderno</a></div>
      <div class="plan pro"><p class="plan-k">Pase Pro <span class="pro-tag">Gratis hasta el 31 ene</span></p><p class="plan-price"><b><s>$5.990</s> $0</b><span>pago único</span></p>
        <ul>${pro.map(x=>`<li>${x}</li>`).join("")}</ul>
        <a class="btn primary wide" href="${L(CUR.id+"-crear")}">Crea tu ensayo</a></div>
    </div>
  </section>`;
}
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("[data-lpstart]")) openSheet("pruebas")});
/* Menú de arriba: "Más" (escritorio) y hamburguesa (pantallas medianas y páginas de estudio) */
(function(){
  const nav=()=>document.getElementById("tbNav"), mb=()=>document.getElementById("tbMenu"), mo=()=>document.getElementById("tbMore");
  const closeAll=()=>{const n=nav(); if(n) n.classList.remove("open","more"); const b=mb(); if(b) b.setAttribute("aria-expanded","false"); const m=mo(); if(m) m.setAttribute("aria-expanded","false")};
  window.tbClose=closeAll;
  document.addEventListener("click",e=>{
    const t=e.target; if(!t.closest) return;
    if(t.closest("#tbMenu")){const n=nav(), on=!n.classList.contains("open"); closeAll(); if(on){n.classList.add("open"); mb().setAttribute("aria-expanded","true")} return}
    if(t.closest("#tbMore")){const n=nav(), on=!n.classList.contains("more"); closeAll(); if(on){n.classList.add("more"); mo().setAttribute("aria-expanded","true")} return}
    if(t.closest("#tbNav a")||!t.closest("#tbNav")) closeAll();
  });
  document.addEventListener("keydown",e=>{if(e.key==="Escape"){const n=nav(); if(n&&(n.classList.contains("open")||n.classList.contains("more"))){closeAll(); const b=mb(); if(b&&b.offsetParent) b.focus()}}});
})();
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("#tbNav a[data-sec]");
  if(!a||document.body.classList.contains("landing")) return;
  e.preventDefault(); const id=a.dataset.sec;
  if(id==="pruebas"){openSheet("pruebas");return}
  if(id==="planes"){nav("planes");return}
  nav(""); let k=0; const go=()=>{const el=document.getElementById(id); if(el) el.scrollIntoView({behavior:"smooth"}); else if(k++<20) setTimeout(go,60)}; setTimeout(go,60)});
/* ======================= TU RESUMEN (columna derecha en PC, tarjetas en celular) ======================= */
const dayKey=ms=>{const d=new Date(ms);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
/* Actividad por día, calculada con lo que ya se guarda (hora de cada respuesta y ensayos terminados). No se guarda nada nuevo. */
function actividad(){
  const days={}; Object.values(getRT()).forEach(ms=>{const k=dayKey(ms);days[k]=(days[k]||0)+1});
  getHist().forEach(x=>{const k=dayKey(x.f);days[k]=(days[k]||0)+5});
  Object.keys(repGet().a).forEach(k=>{const i=isoDia(+k);days[i]=(days[i]||0)+repGet().a[k]});   // repaso de preguntas de ensayos
  Object.values(semGet().h).forEach(r=>{const i=isoDia(r.f);days[i]=(days[i]||0)+5});             // mini-ensayo semanal
  const d=new Date(); if(!days[dayKey(d)]) d.setDate(d.getDate()-1);
  let racha=0; while(days[dayKey(d)]){racha++;d.setDate(d.getDate()-1)}
  let rec=0, run=0, prev=-9; Object.keys(days).sort().forEach(k=>{const n=diaNum(k); run=n===prev+1?run+1:1; prev=n; if(run>rec) rec=run});
  const semana=[...Array(7)].map((_,i)=>{const x=new Date();x.setDate(x.getDate()-(6-i));return {l:"DLMMJVS"[x.getDay()],n:days[dayKey(x)]||0,hoy:i===6}});
  return {racha,rec:Math.max(rec,racha),semana,hoy:semana[6].n};
}
function rsAvance(p,full){
  const r=pruebaProgress(p), pct=r.n?Math.round(r.ok/r.n*100):0;
  const ejes=full?p.ejes.map(e=>{let ok=0,n=0;p.temas.filter(t=>t.eje===e.id).forEach(t=>{const x=temaProgress(p,t);ok+=x.ok;n+=x.n});return {e,ok,n}}).filter(x=>x.n):[];
  return `<div class="rs-card"><h4>Tu avance en ${p.short}</h4>
    <div class="rs-big">${ring(r.ok,r.n,52)}<p><b>${pct}%</b><small>logrado<br>${r.done} respondidas</small></p></div>
    ${ejes.length?`<div class="rs-ejes">${ejes.map(x=>`<div class="rs-eje"><span>${x.e.name}</span><i><b style="width:${(x.ok/x.n*100).toFixed(0)}%;background:${ejeColor(p,x.e.id)}"></b></i><em>${Math.round(x.ok/x.n*100)}%</em></div>`).join("")}</div>`:""}
  </div>`;
}
function rsRitmo(){
  const a=actividad(), mx=Math.max(1,...a.semana.map(x=>x.n));
  return `<div class="rs-card"><h4>Tu ritmo</h4>
    <p class="rs-num"><b>${a.racha}</b> ${a.racha===1?"día seguido":"días seguidos"} estudiando</p>
    <div class="rs-week" role="img" aria-label="Actividad de los últimos 7 días: ${a.semana.map(x=>x.n).join(", ")}">${a.semana.map(x=>`<span class="${x.hoy?"hoy":""}"><i style="height:${Math.max(x.n?12:3,Math.round(x.n/mx*100))}%"></i><small>${x.l}</small></span>`).join("")}</div>
    <small class="rs-note">${a.hoy?`Hoy llevas ${a.hoy} ${a.hoy===1?"respuesta":"respuestas"}. ¡Bien!`:"Hoy aún no practicas: una pregunta basta para seguir la racha."}</small>
  </div>`;
}
function rsEnsayos(p){
  const E=ensOf(p); if(!E) return "";
  const done=E.ensayos.filter(e=>ensState(e).done).length, nx=E.ensayos.find(e=>!ensState(e).done);
  const ids=new Set(E.ensayos.map(e=>e.id)), h=getHist().filter(x=>ids.has(x.e)), val=x=>E.conv&&x.pts!==null?x.pts:x.pct, max=E.conv?1000:100;
  let spark="";
  if(h.length>=2){const W=200,H=40,xs=i=>4+(W-8)*i/(h.length-1),ys=v=>H-4-(H-8)*v/max;
    spark=`<svg class="rs-spark" viewBox="0 0 ${W} ${H}" aria-hidden="true"><polyline points="${h.map((x,i)=>xs(i).toFixed(1)+","+ys(val(x)).toFixed(1)).join(" ")}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round"/></svg>`}
  const last=h.length?h[h.length-1]:null;
  return `<div class="rs-card"><h4>Ensayos de ${p.short}</h4>
    <p class="rs-num"><b>${done}</b> de ${E.ensayos.length} hechos</p>
    ${last?`<small class="rs-note">Último: <b>${E.conv&&last.pts!==null?last.pts+" puntos":last.pct+"% de logro"}</b></small>`:""}${spark}
    <a class="btn primary wide" href="${nx?ensHref(nx):ensHomeHref(p)}">${nx?(ensState(nx).started?`Continuar ensayo ${nx.n}`:`Hacer ensayo ${nx.n}`):"Ver resultados"}</a>
  </div>`;
}
function rsErrores(p){
  const malas=p.temas.map(t=>({t,n:t.qs.filter((q,i)=>{const id=qidOf(p,t,i);return answers[id]!==undefined&&!isRight(id)}).length})).filter(x=>x.n).sort((a,b)=>b.n-a.n);
  if(!malas.length) return "";
  return `<div class="rs-card"><h4>Para corregir</h4><ul class="rs-list">${malas.slice(0,3).map(x=>`<li><a href="${temaHref(p,x.t,"p")}">${x.t.n}. ${x.t.name}</a><em>${x.n}</em></li>`).join("")}</ul></div>`;
}
function renderRail(){
  const el=document.getElementById("rail"); if(!el||!CUR) return;
  el.innerHTML=`${rsAvance(CUR,true)}${rsRitmo()}${rsEnsayos(CUR)}${rsErrores(CUR)}`; requestAnimationFrame(()=>window.fitSticky&&fitSticky());
}
function resumenStrip(p){return `<section class="rs-strip" aria-label="Tu resumen">${rsAvance(p,false)}${rsRitmo()}${rsEnsayos(p)}</section>`}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-acct]"); if(b) openSheet("cuenta")});
/* ======================= PRÁCTICA INTENSIVA (al medio del inicio) ======================= */
function intensivaHTML(p,d){
  const E=ensOf(p);
  let ensCard="";
  if(E){const n=E.ensayos.length, done=E.ensayos.filter(e=>ensState(e).done).length, nx=E.ensayos.find(e=>!ensState(e).done);
    ensCard=`<a class="int-card big" href="${nx?ensHref(nx):ensHomeHref(p)}"><small>Ensayos completos de ${p.short} · con reloj</small>
      <b>${nx?(ensState(nx).started?`Continúa el ensayo ${nx.n}`:`Haz el ensayo ${nx.n}`):"¡Hiciste los "+n+"! Revisa tus resultados"}</b>
      <span class="int-dots" aria-hidden="true">${E.ensayos.map(e=>`<i class="${ensState(e).done?"on":""}"></i>`).join("")}</span><em>${done} de ${n} hechos</em></a>`}
  /* errores: preguntas de práctica que respondiste mal, por tema */
  const malas=p.temas.map(t=>({t,n:t.qs.filter((q,i)=>{const id=qidOf(p,t,i);return answers[id]!==undefined&&!isRight(id)}).length})).filter(x=>x.n).sort((a,b)=>b.n-a.n);
  const totMal=malas.reduce((a,x)=>a+x.n,0);
  const errCard=totMal?`<a class="int-card" href="${temaHref(p,malas[0].t,"p")}"><small>Repasa tus errores</small><b>${totMal} pregunta${totMal>1?"s":""} por corregir</b><em>Parte por ${malas[0].t.n}. ${malas[0].t.name} (${malas[0].n})</em></a>`
    :`<a class="int-card" href="${temaHref(p,p.priority[0],"p")}"><small>Práctica rápida</small><b>Sin errores pendientes</b><em>Practica ${p.priority[0].n}. ${p.priority[0].name}, el tema que más sale</em></a>`;
  let plan="";
  if(d>0){const pend=E?E.ensayos.filter(e=>!ensState(e).done).length:0, cada=pend?Math.max(1,Math.floor((d-1)/pend)):0;
    plan=`<div class="int-card plan"><small>Tu plan de ${d} día${d>1?"s":""}</small><b>${pend?(cada>14?"1 ensayo cada 2 semanas":`1 ensayo cada ${cada===1?"día":cada+" días"}`):"Repaso de errores"}</b>
      <em>${pend?`Te quedan ${pend} ensayo${pend>1?"s":""}. Los días sin ensayo, corrige errores 30 minutos.`:"Rehaz los temas flojos de tus ensayos y descansa la víspera."}</em></div>`}
  const otras=PRUEBAS.filter(x=>x!==p&&ensOf(x)).map(x=>{const E2=ensOf(x),dn=E2.ensayos.filter(e=>ensState(e).done).length;return `<a href="${ensHomeHref(x)}">${x.short} <small>${dn}/${E2.ensayos.length}</small></a>`}).join("");
  return `<section class="intensiva" aria-labelledby="intH">
    <h2 id="intH">La cumbre: los ensayos</h2>
    <div class="int-grid">${ensCard}</div>
    ${otras?`<nav class="int-otras" aria-label="Ensayos de otras pruebas"><span>Ensayos de otras pruebas:</span>${otras}</nav>`:""}
  </section>`;
}
/* ======================= tema ======================= */
/* Modo concentración: oculta menú, panel derecho y adornos para leer o practicar sin distracciones. Preferencia solo de este dispositivo ("paes:foco"). */
const FOCO_K="paes:foco";
/* Menú de la izquierda dentro de un tema: ir a una parte de la lección */
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".sn-parts [data-goto]"); if(!b) return;
  const el=document.getElementById(b.dataset.goto); if(el&&lt){lt.tocado=1; ltAbrir(el)}});
let lecScroll=null;
function focoOn(){return store.get(FOCO_K,false)===true}
function focoApply(){
  const on=focoOn(); document.body.classList.toggle("foco",on);
  document.querySelectorAll("[data-foco]").forEach(b=>{b.setAttribute("aria-pressed",on);const l=b.querySelector(".fc-l");if(l) l.textContent=on?"Salir de concentración":"Modo concentración"});
  const f=document.getElementById("focoFab"); if(f) f.hidden=!on;
  requestAnimationFrame(()=>window.fitSticky&&fitSticky());
}
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("[data-foco]")){store.set(FOCO_K,!focoOn());focoApply()}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&document.body.classList.contains("foco")&&drawer.hidden&&sheet.hidden&&!document.querySelector(".welcome")){store.set(FOCO_K,false);focoApply()}});
const FOCO_BTN=`<button class="btn foco-btn" type="button" data-foco aria-pressed="false" title="Oculta el menú y el panel para concentrarte (Esc para salir)"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4"/></svg><span class="fc-l">Modo concentración</span></button>`;
function renderTema(p,t,tab){
  loadMateria(p);
  curTemaId=t.id; document.body.classList.add("en-tema"); renderSide(t.id,tab);
  document.getElementById("crumb").textContent=`${t.n}. ${t.name}`;
  const [cls,lbl]=LEVEL[t.level];
  const eje=p.ejes.find(e=>e.id===t.eje)||{name:""};
  const idx=p.temas.indexOf(t), prev=p.temas[idx-1], next=p.temas[idx+1];
  const freq=t.freq||(t.inv===0&&t.level==="nuevo"?"Contenido nuevo":`${t.range} preguntas esperadas`);
  document.getElementById("view").innerHTML=`
  <header class="tema-head th-${tab}" style="--band:${ejeColor(p,t.eje)}">
    <div class="th-top"><p class="eje">${ICON.tent}<span>${eje.name}, tema ${t.n} de ${p.temas.length}</span></p>${FOCO_BTN}</div>
    <h2>${t.name}</h2>
    <div class="chips"><span class="chip ${cls}">${lbl}</span><span class="chip aveces">${freq}</span>${t.book?`<span class="chip libro">${t.book}</span>`:""}</div>
    <p class="tema-intro">${t.intro}</p>
  </header>
  <div class="tabs" role="tablist">
    <a class="tab${tab==="aprende"?" on":""}" role="tab" aria-selected="${tab==="aprende"}" href="${temaHref(p,t,"t")}">Aprende<small>${t.partes.filter(x=>!x.extra).length} tramos</small></a>
    <a class="tab${tab==="practica"?" on":""}" role="tab" aria-selected="${tab==="practica"}" href="${temaHref(p,t,"p")}">Practica</a>
  </div>
  <div id="tabBody"></div>
  <nav class="temanav" aria-label="Cambiar de tema">
    ${prev?`<a class="btn" href="${temaHref(p,prev,"t")}">← ${prev.n}. ${prev.name}</a>`:`<a class="btn" href="${homeHref(p)}">← Inicio ${p.short}</a>`}
    ${next?`<a class="btn" href="${temaHref(p,next,"t")}">${next.n}. ${next.name} →</a>`:`<a class="btn" href="${homeHref(p)}">Volver al inicio →</a>`}
  </nav>`;
  if(!document.getElementById("focoFab")){const fb=document.createElement("button");fb.id="focoFab";fb.type="button";fb.className="foco-fab";fb.hidden=true;fb.setAttribute("data-foco","");fb.setAttribute("aria-pressed","true");fb.innerHTML='<span class="fc-l">Salir de concentración</span>';document.body.appendChild(fb)}
  if(tab==="aprende") renderAprende(p,t); else renderPractica(p,t);
  focoApply();
  updateScore();
}

/* ---- La lección por tramos ----
   Un tramo = una parte del tema, y solo uno queda abierto. Lo que agrega la materia completa va en "Profundizar".
   En qué tramo vas se guarda solo en el dispositivo ("paes:tramo"). */
const TRAMO_K="paes:tramo";
function tramoLeer(){
  const m=store.get(TRAMO_K,null), o={};
  if(m&&typeof m==="object"&&!Array.isArray(m)) Object.keys(m).slice(-120).forEach(k=>{const v=m[k]; if(/^[a-z0-9.\-]{1,60}$/.test(k)&&Number.isInteger(v)&&v>=1&&v<=20) o[k]=v});
  return o;
}
function tramoGuardar(k,n){const m=tramoLeer(); delete m[k]; m[k]=n; const ks=Object.keys(m); ks.slice(0,Math.max(0,ks.length-120)).forEach(x=>delete m[x]); store.set(TRAMO_K,m)}
let lt=null;   // la lección que está en pantalla
function ltFila(id,marca,titulo,html,cls){
  return `<section class="parte${cls?" "+cls:""}" id="${id}">
    <h3 class="lt-h"><button type="button" class="lt-row" aria-expanded="false" aria-controls="${id}-c"><span class="lt-n"${marca==="+"?' aria-hidden="true"':""}>${marca}</span><span class="lt-t">${titulo}</span><span class="lt-chev" aria-hidden="true"></span></button></h3>
    <div class="lt-c" id="${id}-c" hidden>${html}</div>
  </section>`;
}
function ltTrampa(er){
  return `<div class="lt-trampa"><p class="lt-tr-h">Encuentra la trampa</p><p class="lt-tr-q">Esto está mal. ¿Cómo sería lo correcto?</p>
    <div class="lt-bad">${wrapTables(er.bad)}</div>
    <button type="button" class="btn lt-destapar">Destapar</button>
    <div class="lt-good" tabindex="-1" hidden><div><b>Lo correcto:</b> ${wrapTables(er.good)}</div><div class="lt-why">${wrapTables(er.why)}</div></div></div>`;
}
/* las partes que llegan con la materia completa se nombran igual en la lección y en el menú del costado */
function tituloParte(x){return x.t.replace(/^Materia completa:\s*(.)/,(m,c)=>c.toUpperCase())}
function ltParte(p,t,x,i,N,trampas){
  const ejs=x.ej&&x.ej.length?`<div class="ejs"><p class="ejs-title">Ejemplos · intenta antes de ver los pasos</p>
    ${x.ej.map((e,j)=>`<div class="ej lt-ej"><p class="ej-top"><span>ejemplo ${i+1}.${j+1}</span></p><div class="enun">${wrapTables(e.e)}</div><ol class="steps">${e.s.map(s=>`<li>${wrapTables(s)}</li>`).join("")}</ol><p class="res">Resultado: <b>${wrapTables(e.r)}</b></p></div>`).join("")}
  </div>`:"";
  const sigue=x.extra?"":i<N-1?`<button type="button" class="btn primary lt-next" data-next="${i+2}">Siguiente tramo</button>`:`<a class="btn primary lt-next" href="${temaHref(p,t,"p")}">Practicar este tema</a>`;
  return ltFila(`parte-${i+1}`,x.extra?"+":i+1,tituloParte(x),`<div class="parte-body">${wrapTables(x.body)}</div>${ejs}${(trampas||[]).map(ltTrampa).join("")}
    <div class="parte-foot"><button class="btn board-btn" type="button" data-board="${parteKey(p,t,i)}" data-title="${p.short} · ${esc(x.t)}">${ICON.board} Pizarra de esta parte<span class="dot"></span></button>${sigue}</div>`,x.extra?"lt-extra":"");
}
const ltExtras=(p,t,N)=>t.partes.map((x,i)=>x.extra?ltParte(p,t,x,i,N):"").join("");
/* Paso a paso: los pasos y la respuesta parten ocultos y salen de a uno (en las guías con "Ver solución" no se toca nada) */
function ltPreparar(raiz){
  raiz.querySelectorAll(".parte-body .key").forEach(k=>{if(/^\s*Ojo/i.test(k.textContent)) k.classList.add("ojo")});
  raiz.querySelectorAll(".parte-body .ex, .lt-ej").forEach(caja=>{
    const ol=caja.querySelector(".steps"); if(!ol||!ol.children.length||caja.querySelector(".lt-pbar")||caja.classList.contains("lt-listo")||caja.closest("details")) return;
    const fin=[]; for(let n=ol.nextElementSibling;n;n=n.nextElementSibling) fin.push(n);
    ol.hidden=true; [...ol.children].forEach(li=>{li.hidden=true;li.classList.add("lt-paso")}); fin.forEach(x=>{x.hidden=true;x.classList.add("lt-fin")});
    caja.insertAdjacentHTML("beforeend",`<div class="lt-pbar"><button type="button" class="btn lt-pb">Primer paso</button><button type="button" class="lt-link lt-ver">Ver todo</button></div>`);
  });
}
function ltPaso(caja,todo){
  const ol=caja.querySelector(".steps"), bar=caja.querySelector(".lt-pbar"), pasos=[...ol.querySelectorAll(".lt-paso[hidden]")], fin=[...caja.querySelectorAll(".lt-fin")];
  const ver=x=>{x.hidden=false;x.classList.add("lt-in")};
  let listo=todo;
  if(todo){ver(ol); pasos.forEach(ver)}
  else if(pasos.length){ver(ol); ver(pasos.shift()); bar.querySelector(".lt-pb").textContent=pasos.length?"Siguiente paso":"Ver respuesta"; listo=!pasos.length&&!fin.length}
  else listo=true;
  if(listo){fin.forEach(ver); bar.remove(); caja.classList.add("lt-listo"); const u=fin[fin.length-1]||ol; u.tabIndex=-1; u.focus({preventScroll:true}); u.scrollIntoView({block:"nearest",behavior:ltMov()})}
  else bar.scrollIntoView({block:"nearest",behavior:ltMov()});
}
const ltMov=()=>window.matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth";
function ltVer(sec,abre){sec.querySelector(".lt-c").hidden=!abre; sec.querySelector(".lt-row").setAttribute("aria-expanded",abre)}
/* Franja: "Tramo 2 de 4" y un segmento por tramo (llenos los anteriores y el actual) */
function ltFranja(n){
  const N=lt.N, base=n>=1&&n<=N; if(base) lt.cur=n;
  document.getElementById("lecCount").textContent=lt.todo?`${N} tramos seguidos`:base?`Tramo ${n} de ${N}`:"Profundizar";
  const lleno=lt.todo?0:lt.cur||N, bar=document.getElementById("lecProg");
  [...bar.children].forEach((s,i)=>s.classList.toggle("on",i<lleno));
  bar.setAttribute("aria-valuenow",lt.cur||N); bar.setAttribute("aria-valuetext",`Tramo ${lt.cur||N} de ${N}`);
}
function ltMarcaLado(id){document.querySelectorAll(".sn-parts [data-goto]").forEach(c=>c.classList.toggle("on",c.dataset.goto===id))}
/* Abre una fila (y cierra las demás) dejando su título arriba, bajo la franja */
function ltAbrir(sec,o){
  o=o||{};
  const row=sec.querySelector(".lt-row"), y0=row.getBoundingClientRect().top;
  if(lt.todo) ltVer(sec,true); else lt.body.querySelectorAll(".parte").forEach(s=>ltVer(s,s===sec));
  const m=sec.id.match(/^parte-(\d+)$/), n=m?+m[1]:0;
  ltFranja(n); ltMarcaLado(sec.id);
  if(!o.alEntrar){
    window.scrollBy(0,row.getBoundingClientRect().top-y0);   // lo que se cerró arriba no mueve la fila que se tocó
    const alto=document.getElementById("topbar").offsetHeight+document.getElementById("lecNav").offsetHeight;
    window.scrollTo({top:sec.getBoundingClientRect().top+window.scrollY-alto-8,behavior:ltMov()});
    if(!o.sinFoco) row.focus({preventScroll:true});
  }
  if(n&&!o.sinGuardar){tramoGuardar(ckey(lt.p,lt.t),n); if(typeof aquiSet==="function") aquiSet({pid:lt.p.id,tid:lt.t.id,tab:"t",parte:n})}
}
/* "Ver todo seguido" (no se guarda) y vuelta a tramos en el que se estaba leyendo */
function ltTodo(btn){
  const filas=[...lt.body.querySelectorAll(".parte")], base=filas.slice(0,lt.N);
  if(!lt.todo){
    const ref=(base.find(s=>!s.querySelector(".lt-c").hidden)||base[0]).querySelector(".lt-row"), y0=ref.getBoundingClientRect().top;
    lt.todo=true; base.forEach(s=>ltVer(s,true)); ltFranja(0); window.scrollBy(0,ref.getBoundingClientRect().top-y0);
  }else{
    const linea=document.getElementById("lecNav").getBoundingClientRect().bottom+40;
    const s=base.filter(s=>s.getBoundingClientRect().top<=linea).pop()||base[0];
    lt.todo=false; ltAbrir(s);
  }
  lt.body.classList.toggle("lt-all",lt.todo); btn.textContent=lt.todo?"Ver por tramos":"Ver todo seguido"; btn.setAttribute("aria-pressed",lt.todo);
}
function ltAviso(){
  const el=document.getElementById("ltEstado"), e=matEstado[lt.p.id];
  el.innerHTML=e===1?'<p class="lt-estado">Cargando más material…</p>':e===-1?'<p class="lt-estado">No pudimos cargar el resto de la materia.</p><button type="button" class="btn lt-retry">Reintentar</button>':"";
}
/* Llegó (o falló) la materia con la lección en pantalla: se suma sin volver a dibujar, así no salta nada ni se cierra lo abierto */
function ltMateria(p){
  if(!lt||lt.p!==p||!lt.body.isConnected) return;
  /* lo primero que se ve queda en su lugar aunque entre texto arriba (a mano: Safari no lo hace solo) */
  const linea=document.getElementById("lecNav").getBoundingClientRect().bottom, raiz=document.documentElement;
  const ref=[...document.querySelectorAll("#tabBody :is(.lt-row,.parte-body>*,.lt-ej,.lt-trampa,.parte-foot,.lt-sub,.cta),#view .temanav")].find(x=>{const r=x.getBoundingClientRect(); return r.height&&r.bottom>linea});
  const antes=ref?ref.getBoundingClientRect().top:0; raiz.style.overflowAnchor="none";
  ltSumar(p);
  if(ref) window.scrollBy(0,ref.getBoundingClientRect().top-antes);
  requestAnimationFrame(()=>raiz.style.overflowAnchor="");
  const s=lt.pendiente&&matEstado[p.id]===2&&document.getElementById("parte-"+lt.pendiente);   // ibas en una parte que recién llegó: se abre solo si no has tocado nada
  if(s&&!lt.tocado&&window.scrollY<80&&sheet.hidden&&drawer.hidden) ltAbrir(s,{sinFoco:true});
}
function ltSumar(p){
  ltAviso();
  if(matEstado[p.id]!==2||!lt.falta) return; lt.falta=false;
  const t=lt.t, add=((window.MATERIA||{})[p.id+":"+t.id]||{}).add||[];
  add.forEach((h,i)=>{const caja=h&&lt.body.querySelector(`#parte-${i+1} .parte-body`); if(caja) caja.insertAdjacentHTML("beforeend",wrapTables(h))});
  document.getElementById("ltMas").innerHTML=ltExtras(p,t,lt.N);
  ltPreparar(lt.body); inkDots(); renderSide(t.id,"aprende");
  const abierta=[...lt.body.querySelectorAll(".parte")].find(s=>!s.querySelector(".lt-c").hidden); if(abierta) ltMarcaLado(abierta.id);
}

function renderAprende(p,t){
  const body=document.getElementById("tabBody");
  const guias=t.guias||[], N=t.partes.filter(x=>!x.extra).length;
  const trampas={}; (t.errores||[]).slice(0,2).forEach((er,k)=>{const n=k?N:Math.ceil(N/2); (trampas[n]=trampas[n]||[]).push(er)});
  body.innerHTML=`
  <div class="lec-nav" id="lecNav">
    <div class="lt-top"><p class="lt-count" id="lecCount" aria-live="polite"></p><button type="button" class="lt-link lt-todo" aria-pressed="false">Ver todo seguido</button></div>
    <div class="lt-segs" id="lecProg" role="progressbar" aria-label="Avance de la lección" aria-valuemin="1" aria-valuemax="${N}">${"<i></i>".repeat(N)}</div>
  </div>
  <div class="lt-list">${t.partes.slice(0,N).map((x,i)=>ltParte(p,t,x,i,N,trampas[i+1])).join("")}</div>
  <p class="lt-nota">Recordamos en este dispositivo en qué tramo vas.</p>
  <h3 class="lt-sub">Profundizar <small>(opcional)</small></h3>
  <div class="lt-list">
    <div class="lt-list" id="ltMas">${ltExtras(p,t,N)}</div>
    <div id="ltEstado" aria-live="polite" tabindex="-1"></div>
    ${ltFila("lt-res","+","Resumen del tema",`<div class="resumen">
      <div class="formulas"><h4>${p.id==="cl"||p.id==="his"?"Claves":"Fórmulas y claves"}</h4><ul>${t.formulas.map(([f,s])=>`<li>${wrapTables(f)}${s?`<small>${wrapTables(s)}</small>`:""}</li>`).join("")}</ul></div>
      <div class="truco"><span class="lbl">Truco PAES</span><p>${t.truco}</p></div>
    </div>`)}
    ${guias.length?ltFila("lt-gui","+","Guías para descargar",`<div class="guias"><ul>${guias.map(([n,u])=>`<li><a href="${u}" target="_blank" rel="noopener noreferrer">${n}<span>PDF ↓</span></a></li>`).join("")}</ul></div>`,"lt-guias"):""}
  </div>
  ${ensayosList(p,guias.length?"Ensayos oficiales para repasar todo":"Repasa con ensayos oficiales DEMRE")}
  <div class="cta"><a class="btn primary wide" href="${temaHref(p,t,"p")}">Practicar este tema →</a></div>`;
  lt={p,t,N,body,todo:false,cur:0,tocado:0,falta:matEstado[p.id]!==2,pendiente:0};
  ltPreparar(body); ltAviso();
  body.onclick=e=>{
    const q=s=>e.target.closest(s); let b;
    if(!lt||lt.body!==body) return;
    lt.tocado=1;
    if((b=q(".lt-row"))){const s=b.closest(".parte"); if(!s.querySelector(".lt-c").hidden&&!(lt.todo&&/^parte-/.test(s.id)&&!s.classList.contains("lt-extra"))) ltVer(s,false); else ltAbrir(s)}
    else if((b=q("[data-next]"))) ltAbrir(document.getElementById("parte-"+b.dataset.next));
    else if((b=q(".lt-todo"))) ltTodo(b);
    else if((b=q("[data-board]"))) openDrawer({title:b.dataset.title,key:b.dataset.board,opener:b});
    else if((b=q(".lt-destapar"))){const c=b.parentElement, g=c.querySelector(".lt-good"); c.classList.add("lt-vista"); g.hidden=false; g.classList.add("lt-in"); b.remove(); g.focus({preventScroll:true}); g.scrollIntoView({block:"nearest",behavior:ltMov()})}
    else if((b=q(".lt-pb, .lt-ver"))) ltPaso(b.closest(".lt-ej, .ex"),b.classList.contains("lt-ver"));
    else if(q(".lt-retry")){loadMateria(p); ltAviso(); document.getElementById("ltEstado").focus({preventScroll:true})}
  };
  /* se abre el tramo guardado; si es de "Profundizar" y aún no carga, el 1 (sin pisar lo guardado) */
  const guardado=tramoLeer()[ckey(p,t)]||1, existe=guardado<=t.partes.length;
  if(!existe&&guardado>N&&lt.falta) lt.pendiente=guardado;
  const ej=ltIrEjemplo&&(body.querySelector(`#parte-${existe?guardado:1} .lt-ej`)||body.querySelector(".lt-ej, .parte-body .ex")); ltIrEjemplo=false;
  if(ej){lt.pendiente=0; lt.tocado=1; ltAbrir(ej.closest(".parte"),{alEntrar:true});
    setTimeout(()=>{if(!ej.isConnected) return; const alto=document.getElementById("topbar").offsetHeight+document.getElementById("lecNav").offsetHeight;
      window.scrollTo({top:ej.getBoundingClientRect().top+window.scrollY-alto-12}); const b=ej.querySelector(".lt-pb"); if(b) b.focus({preventScroll:true})},0)}
  else ltAbrir(document.getElementById("parte-"+(existe?guardado:1)),{alEntrar:true,sinGuardar:!!lt.pendiente});
  inkDots();
  appbar([
    {icon:"list",label:"Temas",id:"abTemas",onclick:()=>openSheet("temas")},
    {icon:"home",label:p.short,href:homeHref(p)},
    {icon:"pencil",label:"Practicar",href:temaHref(p,t,"p"),primary:true}
  ]);
}

/* ===== Celebración pequeña (aviso + confeti de CSS). Con "reducir movimiento" solo sale el aviso. ===== */
let toastT=0;
function celebra(msg,confeti){
  let t=document.getElementById("toast");
  if(!t){t=document.createElement("div");t.id="toast";t.className="toast";t.setAttribute("role","status");t.setAttribute("aria-live","polite");document.body.appendChild(t);t.addEventListener("click",()=>{t.classList.remove("on")})}
  t.innerHTML=`<span class="toast-ic${confeti?" cima":""}" aria-hidden="true">${confeti?ICON.flag:ICON.check}</span><span>${msg}</span>`; t.classList.remove("on"); void t.offsetWidth; t.classList.add("on");
  clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove("on"),4200);
  if(confeti&&!matchMedia("(prefers-reduced-motion:reduce)").matches){   /* pocos banderines, una sola vez */
    const c=document.createElement("div"); c.className="confetti"; c.setAttribute("aria-hidden","true");
    const col=["#ffb48a","#ffd98a","#7fe3c4","#ff8fa3","#b9a3ff"];
    c.innerHTML=Array.from({length:14},(_,i)=>`<i style="--x:${(8+Math.random()*84).toFixed(1)}%;--dx:${(Math.random()*90-45).toFixed(0)}px;--r:${(Math.random()*260-130).toFixed(0)}deg;--d:${(1.3+Math.random()*.8).toFixed(2)}s;--w:${(Math.random()*.3).toFixed(2)}s;background:${col[i%col.length]}"></i>`).join("");
    document.body.appendChild(c); setTimeout(()=>c.remove(),2600);
  }
}
/* ¿Esta respuesta hizo cumplir la meta de hoy? (cuenta lo que ya se guarda: la hora de cada respuesta) */
function checkMetaHoy(antes){
  const g=metaDiaria(), d=actividad().hoy; if(antes<g&&d>=g) celebra(`¡Meta de hoy cumplida! ${g} preguntas respondidas. Así se arma la racha.`,true);
}
function firstPending(p,t){for(let i=0;i<t.qs.length;i++){if(answers[qidOf(p,t,i)]===undefined) return i}return 0}
const ckey=(p,t)=>p.id+"."+t.id;

/* ---------- practicar: rehacer a ciegas, qué pasó al fallar y volver donde quedaste ---------- */
let rehacer=null;            // {key:"pid.tid",ids:Set,ord:{id:orden}}: solo en memoria, las respuestas guardadas no se tocan
const pfMal=Object.create(null);   // malas seguidas por tema
let ltIrEjemplo=false;             // "Ver ejemplo": la lección se abre en su primer ejemplo
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("[data-ejemplo]"); if(a&&!e.button&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey) ltIrEjemplo=true},true);
let pfAviso=null, pfNueva=null;    // pregunta con el aviso de "tres seguidas" y la recién respondida (para animar)
const CAUSA_K="paes:causa", PF_CAUSAS=["No lo sabía","Calculé mal","Leí mal","Me apuré"];
const pfConfusion=p=>["cl","his","bio"].includes(p.id);   // acá no se calcula: "me confundí"
const pfSuave=()=>matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth";
/* Causa marcada por pregunta (solo en este dispositivo); lo que no calza se descarta y se guardan las últimas 500 */
function causaGet(){const r=store.get(CAUSA_K,null), o={};
  if(r&&typeof r==="object"&&!Array.isArray(r)) Object.keys(r).slice(-500).forEach(k=>{const v=r[k]; if(/^[a-z0-9.\-]{1,60}$/.test(k)&&Number.isInteger(v)&&v>=1&&v<=4) o[k]=v});
  return o}
function causaSet(id,v){const o=causaGet(); if(!v&&!o[id]) return; delete o[id]; if(v) o[id]=v;
  const k=Object.keys(o); while(k.length>500) delete o[k.shift()]; store.set(CAUSA_K,o)}
/* Lectora: el texto se abre la primera vez que sale; en las preguntas que siguen del mismo texto queda plegado, a un toque */
let pfTexto=null;            // {k:"pid.tid|texto",i:pregunta,abierto}
function pfTextoAbierto(p,t,i){
  const k=ckey(p,t)+"|"+t.qs[i].tx;
  if(!pfTexto||pfTexto.k!==k) pfTexto={k,i,abierto:true}; else if(pfTexto.i!==i) pfTexto={k,i,abierto:false};
  return pfTexto.abierto;
}
document.addEventListener("toggle",e=>{const d=e.target; if(pfTexto&&d.isConnected&&d.matches&&d.matches("#qbox .texto")) pfTexto.abierto=d.open},true);
const pfRojo=(p,t)=>rehacer&&rehacer.key===ckey(p,t)?rehacer:null;
/* Rehacer: las malas (o todas, si el tema está completo y sin malas) vuelven a verse sin responder y con las alternativas en otro orden */
function pfRehacer(p,t){
  const todas=t.qs.map((_,j)=>qidOf(p,t,j));
  let l=todas.filter(id=>answers[id]!==undefined&&!isRight(id));
  if(!l.length&&todas.every(id=>answers[id]!==undefined)) l=todas;
  if(!l.length){rehacer=null;return false}
  const ord={}; l.forEach(id=>{const x=QS[id], o=x.order.slice();
    if(!x.q.keep&&o.length>1) do{for(let j=o.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[o[j],o[k]]=[o[k],o[j]]}}while(o.join()===x.order.join());
    ord[id]=o});
  rehacer={key:ckey(p,t),ids:new Set(l),ord}; curQ[ckey(p,t)]=todas.indexOf(l[0]); return true;
}
/* En qué pregunta se abre la práctica: donde ibas; si esa ya está respondida y queda por hacer, la primera sin responder */
function pfIndice(p,t){
  if(curQ[ckey(p,t)]!==undefined) return curQ[ckey(p,t)];
  const a=typeof aquiGet==="function"?aquiGet():null;
  if(a&&a.pid===p.id&&a.tid===t.id&&a.tab==="p"&&Number.isInteger(a.q)&&t.qs[a.q]){const r=temaProgress(p,t); if(answers[qidOf(p,t,a.q)]===undefined||r.done===r.n) return a.q}
  return firstPending(p,t);
}

function renderPractica(p,t){
  if(rehacer&&rehacer.key!==ckey(p,t)) rehacer=null;
  curQ[ckey(p,t)]=pfIndice(p,t);
  document.getElementById("tabBody").innerHTML=`<div class="prac">
    <div class="prac-top"><div class="prac-row"><p class="prac-count" id="pracCount"></p><span id="pracErrBox"></span></div><div class="dots" id="dots" role="group" aria-label="Preguntas del tema"></div></div>
    <div class="prac-grid">
      <div id="qbox"></div>
    </div>
    <div id="pracSummary"></div>
  </div>`;
  showQ(p,t);
}

function answerQ(id,oi){
  const antes=actividad().hoy, {p,t,correct}=QS[id], ok=oi===correct, k=ckey(p,t);
  answers[id]=oi; store.set("m1v2:answers",answers); stampAnswer(id); syncSoon(); repResQ(id,ok);
  const red=pfRojo(p,t); if(red) red.ids.delete(id);
  pfAviso=null;
  if(ok){pfMal[k]=0; causaSet(id,0)}
  else if((pfMal[k]=(pfMal[k]||0)+1)>=3){pfMal[k]=0; pfAviso=id}
  pfNueva=id; showQ(p,t); pfNueva=null; updateScore(); renderSide(t.id);
  try{navigator.vibrate&&navigator.vibrate(ok?15:[30,40,30])}catch(e){}
  const fb=document.querySelector("#qbox .pf-fb"); if(fb) fb.scrollIntoView({block:"nearest",behavior:pfSuave()});
  checkMetaHoy(antes);
}
function goQ(p,t,i){pfAviso=null; curQ[ckey(p,t)]=i; showQ(p,t); document.getElementById("dots").scrollIntoView({block:"nearest",behavior:pfSuave()})}

/* Arriba de la pregunta: avance del tema y "Rehacer las que fallé", o lo que queda por rehacer */
function pfBarra(p,t){
  const red=pfRojo(p,t), r=temaProgress(p,t), nErr=r.done-r.ok;
  document.getElementById("pracCount").innerHTML=`<span class="pf-cuenta"><b>${r.ok}</b> correctas de <b>${r.n}</b></span><span class="prac-bar" aria-hidden="true"><i style="width:${r.n?(r.done/r.n*100).toFixed(0):0}%"></i></span>`;
  document.getElementById("pracErrBox").innerHTML=red?`<span class="pf-redo" role="status">${red.ids.size?`${pl(red.ids.size,"Te queda","Te quedan")} <b>${red.ids.size}</b> por rehacer`:"Ya rehiciste todas"}</span> · <button class="pf-salir" type="button" id="pfSalir">Salir</button>`
    :nErr?`<button class="btn err-btn" type="button" id="pracErr">${ICON.pencil}Rehacer las que fallé (${nErr})</button>`:"";
  const pe=document.getElementById("pracErr"); if(pe) pe.onclick=()=>{if(pfRehacer(p,t)) showQ(p,t)};
  const sa=document.getElementById("pfSalir"); if(sa) sa.onclick=()=>{rehacer=null; showQ(p,t)};
}
/* "¿Qué pasó?": un toque, se puede ignorar. La línea de abajo dice qué hacer. */
function pfLinea(p,t,v,aviso){
  const ver=`<a class="btn pf-acc" href="${temaHref(p,t,"t")}">Ver lección</a>`;
  if(aviso) return `<p>Van tres seguidas, pasa. Mira un ejemplo resuelto y vuelve.</p><a class="btn pf-acc" href="${temaHref(p,t,"t")}" data-ejemplo>Ver ejemplo</a>`;
  if(v===1) return `<p>Mira cómo se hace en la lección.</p>${ver}`;
  if(v===2) return pfConfusion(p)?`<p>Compara tu alternativa con la correcta antes de seguir.</p>`:`<p>Rehazla en la pizarra, paso a paso.</p><button class="btn pf-acc" type="button" id="pfPizarra">Abrir pizarra</button>`;
  return v===3?`<p>Antes de marcar, fíjate qué te piden.</p>`:v===4?`<p>Date unos segundos más y relee antes de marcar.</p>`:"";
}
function pfCausaHTML(p,t,id){
  const v=causaGet()[id]||0;
  return `<div class="pf-causa"><p class="pf-causa-h"><b>¿Qué pasó?</b><small>Se guarda solo en este dispositivo.</small></p>
    <div class="pf-chips" role="group" aria-label="¿Qué pasó?">${PF_CAUSAS.map((x,i)=>`<button type="button" class="pf-chip" data-causa="${i+1}" aria-pressed="${v===i+1}">${i===1&&pfConfusion(p)?"Me confundí":x}</button>`).join("")}</div>
    <div class="pf-linea" id="pfLinea" aria-live="polite">${pfLinea(p,t,v,pfAviso===id)}</div></div>`;
}

function showQ(p,t){
  const i=curQ[ckey(p,t)], id=qidOf(p,t,i), {q,correct}=QS[id];
  const red=pfRojo(p,t), chosen=red&&red.ids.has(id)?undefined:answers[id], order=(red&&red.ord[id])||QS[id].order;
  if(typeof aquiSet==="function") aquiSet({pid:p.id,tid:t.id,tab:"p",q:i});
  const dots=document.getElementById("dots");
  dots.innerHTML=t.qs.map((_,j)=>{const qid=qidOf(p,t,j);const st=red&&red.ids.has(qid)?" redo":answers[qid]===undefined?"":(isRight(qid)?" ok":" no");
    return `<button class="qdot${st}${j===i?" cur":""}" type="button" data-j="${j}" aria-label="Pregunta ${j+1}${st===" ok"?", correcta":st===" no"?", incorrecta":st===" redo"?", por rehacer":""}">${j+1}</button>`}).join("");
  dots.querySelectorAll("[data-j]").forEach(b=>b.onclick=()=>goQ(p,t,+b.dataset.j));
  const cur=dots.querySelector(".cur"); if(cur) centerInRow(cur);
  pfBarra(p,t);
  let fb="";
  if(chosen!==undefined){
    const ok=chosen===correct, pos=order.indexOf(correct);
    fb=`<div class="pf-fb"><div class="feedback ${ok?"ok":"no"}" role="status"><span class="verdict">${ok?"¡Correcta!":`Casi. La respuesta correcta es la ${LETTERS[pos]}.`}</span><span class="fb-ex">${q.ex}</span></div>${ok?"":pfCausaHTML(p,t,id)}</div>`;
  }
  /* la siguiente: la de al lado o, al rehacer, la próxima que queda */
  let sig=i<t.qs.length-1?i+1:null;
  if(red){const l=t.qs.map((_,j)=>j).filter(j=>j!==i&&red.ids.has(qidOf(p,t,j))); sig=l.length?(l.find(j=>j>i)??l[0]):null}
  const last=sig===null;
  document.getElementById("qbox").innerHTML=`<div class="q${pfNueva===id?" pf-nueva":""}">
    <div class="q-top"><span class="q-num">Pregunta ${i+1} de ${t.qs.length}</span><span class="lvl lvl-${q.lvl}">${LVL[q.lvl]}</span></div>
    ${q.st?`<p class="q-style">${q.st}</p>`:""}
    ${textoBlock(t,q,pfTextoAbierto(p,t,i))}
    <div class="q-prompt">${wrapTables(q.p)}</div>
    <button class="btn board-btn wide" type="button" id="qBoard" data-board="q-${id}">${ICON.board} Abrir pizarra<span class="dot"></span></button>
    <div class="opts" role="group" aria-label="Alternativas">${order.map((oi,pos)=>{
      let c=""; if(chosen!==undefined){c=oi===correct?" right":(oi===chosen?" wrong":" dim")}
      return `<button class="opt${c}" type="button" data-oi="${oi}"${chosen!==undefined?" disabled":""}><span class="L">${LETTERS[pos]}</span><span>${q.o[oi]}</span></button>`}).join("")}</div>
    ${fb}
    ${chosen!==undefined&&validContact()?`<p class="q-report"><a href="${reportHref(p,t,i,id)}">¿Ves un error en esta pregunta? Avísanos</a></p>`:""}
    <div class="q-actions">
      <span></span>
      <button class="btn primary" type="button" id="qNextIn">${last?"Ver resultado":"Siguiente →"}</button>
    </div>
  </div>`;
  syncDrawerToQ(id,`Pregunta ${i+1} · ${t.name}`);
  const openQB=()=>{const b=document.getElementById("qBoard"); openDrawer({title:`Pregunta ${i+1} · ${t.name}`,key:"q-"+id,qid:id,opener:b.offsetParent?b:document.getElementById("abBoard")})};
  document.getElementById("qBoard").onclick=openQB;
  document.querySelectorAll("#qbox .opt").forEach(b=>b.onclick=()=>answerQ(id,+b.dataset.oi));
  const cz=document.querySelector("#qbox .pf-causa");
  if(cz) cz.onclick=e=>{
    const c=e.target.closest("[data-causa]");
    if(c){const v=causaGet()[id]===+c.dataset.causa?0:+c.dataset.causa; causaSet(id,v);
      cz.querySelectorAll("[data-causa]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.causa===v));
      const l=cz.querySelector(".pf-linea"); l.innerHTML=pfLinea(p,t,v,pfAviso===id); if(l.firstChild) l.scrollIntoView({block:"nearest",behavior:pfSuave()})}
    else if(e.target.closest("#pfPizarra")) openQB();
  };
  const next=()=>{if(!last) goQ(p,t,sig); else showSummary(p,t)};
  document.getElementById("qNextIn").onclick=next;
  document.getElementById("pracSummary").innerHTML="";
  inkDots();
  appbar([
    {icon:"list",label:"Temas",id:"abTemas",onclick:()=>openSheet("temas")},
    {icon:"left",label:"Anterior",id:"abPrev",disabled:i===0,onclick:()=>{if(i>0) goQ(p,t,i-1)}},
    {icon:"board",label:"Pizarra",id:"abBoard",chalk:true,onclick:openQB},
    {icon:"right",label:last?"Resultado":"Siguiente",id:"abNext",primary:true,onclick:next}
  ]);
}

/* Mini tramo del sendero: la estación recién hecha y la que viene */
function tramoHTML(p,t){
  const k=p.temas.indexOf(t), r=temaProgress(p,t), sig=p.temas[k+1], ant=p.temas[k-1];
  const punto=(x,cls)=>{if(!x) return ""; const q=temaProgress(p,x), c=cls||(q.ok===q.n?" dom":q.done===q.n?" hecho":""); return `<li class="${c.trim()}"><i>${q.done===q.n?ICON.check:""}</i><span>${x.n}. ${x.name}</span></li>`};
  return `<ol class="tramo" aria-label="Tu avance en el sendero">${punto(ant)}${punto(t,r.ok===r.n?" actual listo":r.done===r.n?" actual hecho":" actual")}${sig?punto(sig," proximo"):""}</ol>`;
}
function showSummary(p,t){
  if(pfRojo(p,t)){rehacer=null; pfBarra(p,t)}
  const r=temaProgress(p,t), ids=t.qs.map((_,j)=>qidOf(p,t,j));
  const wrong=ids.filter(id=>answers[id]!==undefined&&!isRight(id)), pend=ids.findIndex(id=>answers[id]===undefined), faltan=r.n-r.done;
  const next=p.temas[p.temas.indexOf(t)+1];
  const botonR=cls=>wrong.length?`<button class="btn ${cls}" type="button" id="pfRehacer">Rehacer las que fallé (${wrong.length})</button>`:"";
  const sigue=next?`<a class="btn primary" href="${temaHref(p,next,"t")}">Siguiente: ${next.name}</a>`:`<a class="btn primary" href="${homeHref(p)}">Volver al inicio</a>`;
  const chico=next?`<a class="pf-link" href="${temaHref(p,next,"t")}">Siguiente tema</a>`:`<a class="pf-link" href="${homeHref(p)}">Volver al inicio</a>`;
  let msg, acc, link="";
  if(pend>=0){msg=`Te ${faltan===1?"falta":"faltan"} ${faltan} por responder.`; acc=`<button class="btn primary" type="button" id="pfFaltan">Responder las que faltan</button>${botonR("")}`; link=chico}
  else if(r.ok===r.n){msg="Tema dominado."; acc=sigue}
  else if(r.ok>=r.n*0.7){msg="Bien. Rehaz las que fallaste."; acc=sigue+botonR("")}
  else {msg="Te costó, y está bien. Rehazlas sin mirar."; acc=botonR("primary")+`<a class="btn" href="${temaHref(p,t,"t")}">Ver lección</a>`; link=chico}
  /* si marcaste qué pasó, la causa que más se repite */
  const C=causaGet(), cn=[0,0,0,0,0]; wrong.forEach(id=>{if(C[id]) cn[C[id]]++}); const top=cn.indexOf(Math.max(...cn));
  const causa=cn[top]>=2?`<p class="pf-causas">Varias fueron ${["","porque no lo sabías",pfConfusion(p)?"por confusión":"por cálculo","por leer mal","por apuro"][top]}.</p>`:"";
  const el=document.getElementById("pracSummary");
  el.innerHTML=`<div class="summary">
    <p class="eyebrow">Resultado del tema ${t.n}</p>
    <p class="big">${r.ok} / ${r.n}</p>
    ${tramoHTML(p,t)}
    <p class="pf-msg">${msg}</p>
    ${causa}
    <div class="pf-cta">${acc}</div>
    ${link}
    ${desInvita()}
  </div>`;
  const rb=document.getElementById("pfRehacer"); if(rb) rb.onclick=()=>{if(pfRehacer(p,t)) goQ(p,t,curQ[ckey(p,t)])};
  const fa=document.getElementById("pfFaltan"); if(fa) fa.onclick=()=>goQ(p,t,pend);
  el.scrollIntoView({block:"start",behavior:pfSuave()});
  if(r.ok===r.n) celebra(`¡Tema ${t.n} dominado! ${r.ok} de ${r.n} correctas.`,true);
}

/* Teclado en el ensayo: A–E eligen (o quitan) la alternativa, ← → cambian de pregunta, M marca para revisar */
document.addEventListener("keydown",e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||!ensView||!document.querySelector("#ensQ .q")||!sheet.hidden||!drawer.hidden||document.querySelector(".welcome")) return;
  const tg=e.target; if(tg&&/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName)) return;
  const opts=[...document.querySelectorAll("#ensQ .opt")], k=e.key.toLowerCase(), n=LETTERS.map(x=>x.toLowerCase()).indexOf(k);
  if(n>=0&&n<opts.length&&!opts[n].disabled){e.preventDefault();opts[n].click();return}
  if(e.key==="ArrowRight"){const b=document.getElementById("ensNext"); if(b){e.preventDefault();b.click()}}
  else if(e.key==="ArrowLeft"){const b=document.getElementById("ensPrev"); if(b&&!b.disabled){e.preventDefault();b.click()}}
  else if(k==="m"){const b=document.getElementById("ensMark"); if(b){e.preventDefault();b.click()}}
});
/* Teclado en la práctica: A–E (o 1–5) eligen alternativa; Enter o → pasan a la siguiente; ← vuelve */
document.addEventListener("keydown",e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||!document.querySelector("#qbox .q")||!sheet.hidden||!drawer.hidden||document.querySelector(".welcome")) return;
  const tg=e.target; if(tg&&/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName)) return;
  const opts=[...document.querySelectorAll("#qbox .opt")], k=e.key.toLowerCase(), i=LETTERS.map(x=>x.toLowerCase()).indexOf(k), n=/^[1-5]$/.test(k)?+k-1:i;
  if(n>=0&&n<opts.length&&!opts[n].disabled){e.preventDefault();opts[n].click();return}
  if((e.key==="Enter"||e.key==="ArrowRight")&&tg&&tg.closest&&tg.closest(".opt,button,a")&&e.key==="Enter") return;
  if(e.key==="ArrowRight"||(e.key==="Enter"&&opts.length&&opts[0].disabled)){const b=document.getElementById("qNextIn"); if(b){e.preventDefault();b.click()}}
  else if(e.key==="ArrowLeft"){const b=document.getElementById("abPrev"); if(b&&!b.disabled){e.preventDefault();b.click()}}
});
document.getElementById("skipLink").onclick=()=>{const v=document.getElementById("view");v.focus();v.scrollIntoView()};
if(STATS_ON){const sc=document.createElement("script");sc.defer=true;sc.src="https://static.cloudflareinsights.com/beacon.min.js";
  sc.setAttribute("data-cf-beacon",JSON.stringify({token:CFG.estadisticasCloudflare,spa:true}));document.head.appendChild(sc);}
[["tbn-meta","meta"],["tbn-crear","crear"],["tbn-alc","me-alcanza"],["tbn-des","desafio"],["tbn-sem","semanal"],["tbn-repaso","repaso"],["tb-rep","repaso"]].forEach(([c,h])=>{const a=document.querySelector("."+c); if(a) a.href=L(h)});
{const b=document.getElementById("tbStreak"); if(b) b.onclick=()=>{if(actividad().racha>0) openTarjeta(tjDatos("barra")); else nav("desafio")}}
repSembrar(); repLimpiar();
renderFoot();
renderAcctBtn();
setTopbarHeight();
route();
checkSession();
/* Menú y panel quedan fijos al bajar solo si caben enteros en la pantalla; si no, bajan con la página.
   Así nunca hay una barra de desplazamiento interna que "atrape" la rueda del mouse. */
function fitSticky(){
  if(window.innerWidth<1000) return; /* en celular el menú y el panel no van fijos: no hace falta medir (medir obliga a calcular toda la página) */
  const tb=document.getElementById("topbar").offsetHeight, room=window.innerHeight-tb-28;
  ["side","rail"].forEach(id=>{const el=document.getElementById(id); if(!el) return;
    el.classList.remove("stick"); if(el.offsetHeight&&el.offsetHeight<=room) el.classList.add("stick")});
}
window.addEventListener("resize",()=>requestAnimationFrame(fitSticky));

/* ======================= AVISO DE BIENVENIDA (una vez por visita) ======================= */
/* Muestra los días que faltan y, si no hay sesión, invita a crear cuenta para seguir el avance en PC y celular.
   Se recuerda en sessionStorage: vuelve a aparecer solo cuando se abre el sitio de nuevo. */
function showWelcome(){
  let seen=false; try{seen=sessionStorage.getItem("paes:bienvenida")==="1"}catch(e){}
  const h=curH();
  if(seen||session||document.body.classList.contains("gated")||document.body.classList.contains("landing")||DOCS[h]||/^ens-/.test(h)) return;
  try{sessionStorage.setItem("paes:bienvenida","1")}catch(e){}
  const d=daysLeft(), invitar=accountsOn();
  if(d<=0&&!invitar) return;
  const w=document.createElement("div"); w.className="welcome"; w.setAttribute("role","dialog"); w.setAttribute("aria-modal","true"); w.setAttribute("aria-labelledby","wTitle");
  w.innerHTML=`<div class="welcome-box">
    <button class="welcome-x" type="button" aria-label="Cerrar">×</button>
    ${d>0?`<div class="w-count"><b>${d}</b><span id="wTitle">día${d>1?"s":""} para la PAES<small>fines de noviembre (fecha aprox.)</small></span></div>`:`<p id="wTitle" class="w-hi">¡Hola!</p>`}
    ${invitar?`<div class="w-acc"><h4>${ICON.cloud} PC y celular</h4><p>Crea una cuenta gratis y sigue tu avance en cualquier dispositivo.</p>
      <button class="btn primary wide" type="button" id="wAcct">Crear cuenta o entrar</button>
      <button class="btn wide" type="button" id="wGo">Ahora no, a estudiar</button></div>`
    :`<button class="btn primary wide" type="button" id="wGo">A estudiar</button>`}
  </div>`;
  document.body.appendChild(w); document.body.classList.add("locked");
  const close=()=>{w.remove();document.body.classList.remove("locked");document.removeEventListener("keydown",esc)};
  const esc=e=>{if(e.key==="Escape") close()};
  document.addEventListener("keydown",esc);
  w.addEventListener("click",e=>{if(e.target===w) close()});
  w.querySelector(".welcome-x").onclick=close;
  w.querySelector("#wGo").onclick=close;
  const a=w.querySelector("#wAcct"); if(a) a.onclick=()=>{close();acctTab="signup";openSheet("cuenta")};
  (a||w.querySelector("#wGo")).focus();
}
setTimeout(showWelcome,350);
