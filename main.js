const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const liga=(a,t)=>{a.href=`https://wa.me/5533984402796?text=${encodeURIComponent(t)}`;a.target="_blank";a.rel="noopener"},OLA="Olá! Vi o site da Força Natural e quero treinar aí. Como funciona?";
$$("[data-wa]").forEach(a=>liga(a,OLA));$("[data-year]").textContent=new Date().getFullYear();
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("ab",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("ab"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));addEventListener("keydown",e=>e.key=="Escape"&&abre(false));
const rola=()=>{const t=$(".topo").offsetHeight;nav.classList.toggle("on",scrollY>t*.6);$(".wa").classList.toggle("off",scrollY<t*.8)};addEventListener("scroll",rola,{passive:true});rola();
// entradas
const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.2,rootMargin:"0px 0px -6% 0px"});$$("[data-v]").forEach(e=>io.observe(e));
// desculpas: escolheu, ele descruza os braços e ergue a barra; tocar de novo cruza
const D={tempo:["A porta abre às 6h e só fecha às 21h30. Dá para vir antes ou depois do trabalho.","Eu dizia que faltava tempo, mas vi que vocês abrem das 6h às 21h30."],
semana:["Agora tem treino aos sábados, das 10h às 14h.","Trabalho a semana toda e quero treinar no sábado, das 10h às 14h."],
nunca:["Todo mundo teve um primeiro dia. Conte na mensagem que é o seu.","Nunca treinei e quero combinar o meu primeiro dia."],
parei:["Recomece com a carga de hoje, não com a de antigamente.","Parei de treinar faz tempo e quero voltar."],
so:["Marque aquele parceiro e venham juntos.","Quero ir com alguém para treinar junto."]};
const b1=$(".b1"),os=$$("[data-o]"),env=$("[data-envia]"),resp=$("[data-resp]"),INI=resp.textContent;liga(env,OLA);
os.forEach(b=>b.onclick=()=>{const on=b.getAttribute("aria-pressed")!="true",ja=b1.classList.contains("lev");os.forEach(x=>x.setAttribute("aria-pressed",x==b&&on));b1.classList.remove("rep");b1.classList.toggle("lev",on);
if(on&&ja){b1.getBoundingClientRect();b1.classList.add("rep")}resp.textContent=on?D[b.dataset.o][0]:INI;liga(env,on?`Olá! Vi o site da Força Natural e descruzei os braços. ${D[b.dataset.o][1]} Como funciona?`:OLA)});
// horário de Manhuaçu, com o de Natal e Ano-Novo publicado pela academia
const SEM=[[],[[6,21.5]],[[6,21.5]],[[6,21.5]],[[6,21.5]],[[6,21.5]],[[10,14]]],X={"2026-12-24":[[6,12]],"2026-12-25":[],"2026-12-26":[],"2026-12-28":[[6,10],[16,20]],"2026-12-29":[[6,10],[16,20]],"2026-12-30":[[6,10],[16,20]],"2026-12-31":[[9,12]],"2027-01-01":[],"2027-01-02":[]};
const NM=["domingo","segunda","terça","quarta","quinta","sexta","sábado"],hh=v=>`${v|0}h${v%1?"30":""}`,dia=(s,n)=>{const d=new Date(s+"T12:00Z");d.setUTCDate(d.getUTCDate()+n);return[d.toISOString().slice(0,10),d.getUTCDay()]},faixas=([s,w])=>X[s]||SEM[w];
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",year:"numeric",month:"2-digit",day:"2-digit",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value])),hj=`${p.year}-${p.month}-${p.day}`,t=+p.hour+p.minute/60,f=faixas(dia(hj,0)),ab=f.find(([a,z])=>t>=a&&t<z);let s;
if(ab)s=`Até as ${hh(ab[1])} de hoje`;else{const r=f.find(([a])=>t<a);if(r)s=`Abre hoje às ${hh(r[0])}`;else for(let n=1;n<15;n++){const d=dia(hj,n),g=faixas(d);if(g.length){s=`Abre ${n==1?"amanhã":NM[d[1]]+(n>6?`, ${+d[0].slice(8)}/${+d[0].slice(5,7)},`:"")} às ${hh(g[0][0])}`;break}}}
document.body.classList.toggle("aberta",!!ab);$(".b2").classList.toggle("lev",!!ab);$("[data-est]").textContent=ab?"Aberta agora":"Fechada agora";$("[data-status]").textContent=s;$("[data-status2]").textContent=`${ab?"Aberta":"Fechada"} agora. ${s}`;
const w=dia(hj,0)[1],esp=hj in X;$$(".dias li").forEach(l=>l.classList.toggle("hoje",!esp&&l.dataset.d.split(",").includes(""+w)));$$(".fest li").forEach(l=>l.classList.toggle("hoje",hj>=l.dataset.a&&hj<=l.dataset.b));$("[data-fest]").hidden=hj>"2027-01-03"};hora();setInterval(hora,20000);
